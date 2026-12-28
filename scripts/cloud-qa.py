#!/usr/bin/env python3
"""Cloud QA helper for GitHub Actions workers.

Modes:
  desktop : before/after screenshots at 1440x900 + pixel diff metrics
  phone   : before/after screenshots at 390x844 + pixel diff metrics
  smoke   : live UI/gameplay smoke test against the current build

Outputs go to cloud-artifacts/ (screenshots + qa-<mode>.json).
"""
from __future__ import annotations

import json
import os
import pathlib
import shutil
import subprocess
import sys
import tempfile
import time
from typing import Any
import http.client

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "cloud-artifacts"
SHOTS = OUT / "screenshots"
OUT.mkdir(exist_ok=True)
SHOTS.mkdir(exist_ok=True)

MODE = sys.argv[1] if len(sys.argv) > 1 else "desktop"
BEFORE_COMMIT = os.environ.get("QA_BEFORE_COMMIT", "15d8b2d")


def start_server(directory: pathlib.Path, port: int) -> subprocess.Popen:
    proc = subprocess.Popen(
        [sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1"],
        cwd=str(directory),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    for _ in range(60):
        try:
            conn = http.client.HTTPConnection("127.0.0.1", port, timeout=1)
            conn.request("GET", "/")
            resp = conn.getresponse()
            resp.read()
            conn.close()
            if resp.status == 200:
                return proc
        except Exception:
            pass
        time.sleep(0.25)
    proc.kill()
    raise RuntimeError(f"server did not start for {directory} on {port}")


def extract_before_docs() -> pathlib.Path | None:
    tmp = pathlib.Path(tempfile.mkdtemp(prefix="kstw-before-"))
    archive = subprocess.run(
        ["git", "archive", BEFORE_COMMIT, "docs"],
        cwd=str(ROOT),
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
        check=False,
    )
    if archive.returncode != 0:
        try:
            shutil.rmtree(tmp, ignore_errors=True)
        except OSError:
            pass
        return None
    subprocess.run(["tar", "-x", "-C", str(tmp)], input=archive.stdout, check=True)
    docs = tmp / "docs"
    return docs if docs.is_dir() else None


def wait_ready(page, timeout=240_000):
    page.wait_for_function(
        """() => {
          const s = document.querySelector('#status-line');
          const o = document.querySelector('#loading-overlay');
          return !!s && (s.textContent || '').includes('세웠') &&
                 !!o && o.classList.contains('is-hidden');
        }""",
        timeout=timeout,
    )
    page.wait_for_timeout(2500)


def wait_place(page, name, timeout=240_000):
    page.wait_for_function(
        """(name) => {
          const p = document.querySelector('#place-chip-name');
          const o = document.querySelector('#loading-overlay');
          return !!p && p.textContent.trim() === name &&
                 !!o && o.classList.contains('is-hidden');
        }""",
        arg=name,
        timeout=timeout,
    )
    page.wait_for_timeout(2200)


def launch_browser(p):
    return p.chromium.launch(
        args=[
            "--use-gl=angle",
            "--use-angle=swiftshader",
            "--enable-unsafe-swiftshader",
            "--ignore-gpu-blocklist",
        ]
    )


def capture_desktop(browser, url, tag):
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)[:300]))
    page.goto(url, wait_until="domcontentloaded", timeout=60_000)
    wait_ready(page)
    page.screenshot(path=str(SHOTS / f"{tag}-myeongdong-walk.png"), timeout=120_000)
    page.locator('.mode-btn[data-mode="orbit"]').click()
    page.wait_for_timeout(1200)
    page.screenshot(path=str(SHOTS / f"{tag}-myeongdong-orbit.png"), timeout=120_000)
    page.locator('.landmark-card', has_text="광화문").click()
    wait_place(page, "광화문")
    page.screenshot(path=str(SHOTS / f"{tag}-gwanghwamun-walk.png"), timeout=120_000)
    # Hongdae before/after capture (realism pass).
    page.locator('.landmark-card', has_text="홍대입구").click()
    wait_place(page, "홍대입구")
    page.screenshot(path=str(SHOTS / f"{tag}-hongdae-walk.png"), timeout=120_000)
    page.close()
    return errors


def ensure_sheet_open(page):
    panel = page.locator("#panel")
    if "is-collapsed" in (panel.get_attribute("class") or ""):
        page.locator("#sheet-toggle").click()
        page.wait_for_timeout(350)
    page.locator("#landmark-list").scroll_into_view_if_needed()


def capture_phone(browser, url, tag):
    ctx = browser.new_context(
        viewport={"width": 390, "height": 844},
        device_scale_factor=1,
        is_mobile=True,
        has_touch=True,
    )
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)[:300]))
    page.goto(url, wait_until="domcontentloaded", timeout=60_000)
    wait_ready(page)
    page.screenshot(path=str(SHOTS / f"{tag}-phone-myeongdong.png"), timeout=120_000)
    try:
        ensure_sheet_open(page)
        page.locator('.landmark-card', has_text="홍대입구").click()
        wait_place(page, "홍대입구")
        page.screenshot(path=str(SHOTS / f"{tag}-phone-hongdae.png"), timeout=120_000)
    except Exception as exc:
        errors.append(f"phone-hongdae: {str(exc)[:240]}")
    ctx.close()
    return errors


def compare_images(before_name, after_name):
    before = Image.open(SHOTS / before_name).convert("RGB")
    after = Image.open(SHOTS / after_name).convert("RGB")
    if before.size != after.size:
        after = after.resize(before.size)
    b = before.tobytes()
    a = after.tobytes()
    if len(b) != len(a):
        raise ValueError("image byte size mismatch")
    total = len(b) // 3
    changed = 0
    total_diff = 0
    max_diff = 0
    for i in range(0, len(b), 3):
        br, bg, bb = b[i], b[i + 1], b[i + 2]
        ar, ag, ab = a[i], a[i + 1], a[i + 2]
        d = abs(br - ar) + abs(bg - ag) + abs(bb - ab)
        total_diff += d
        if d / 3 > 10:
            changed += 1
        md = max(abs(br - ar), abs(bg - ag), abs(bb - ab))
        if md > max_diff:
            max_diff = md
    return {
        "width": before.size[0],
        "height": before.size[1],
        "mean_abs_diff": round(total_diff / (total * 3), 3),
        "max_abs_diff": max_diff,
        "changed_pixels_pct": round(changed * 100.0 / total, 2),
    }


def run_visual(mode):
    servers = []
    before_docs = extract_before_docs()
    servers.append(start_server(ROOT / "docs", 8088))
    before_url = None
    if before_docs:
        servers.append(start_server(before_docs, 8089))
        before_url = "http://127.0.0.1:8089/"
    after_url = "http://127.0.0.1:8088/"

    result: dict[str, Any] = {"mode": mode, "before_url": before_url, "after_url": after_url}
    try:
        with sync_playwright() as p:
            browser = launch_browser(p)
            if mode == "desktop":
                fn = capture_desktop
                pages = ["myeongdong-walk", "myeongdong-orbit", "gwanghwamun-walk", "hongdae-walk"]
            else:
                fn = capture_phone
                pages = ["phone-myeongdong", "phone-hongdae"]

            if before_url:
                result["before_errors"] = fn(browser, before_url, "before")
            else:
                result["before_errors"] = "before commit not available"
            result["after_errors"] = fn(browser, after_url, "after")
            browser.close()

        diffs = {}
        if before_url:
            for name in pages:
                b_name = f"before-{name}.png"
                a_name = f"after-{name}.png"
                if (SHOTS / b_name).exists() and (SHOTS / a_name).exists():
                    diffs[name] = compare_images(b_name, a_name)
        result["diff"] = diffs
    finally:
        for proc in servers:
            proc.kill()
    (OUT / f"qa-{mode}.json").write_text(json.dumps(result, ensure_ascii=False, indent=2))
    print(json.dumps(result, ensure_ascii=False, indent=2))


def run_smoke():
    proc = start_server(ROOT / "docs", 8088)
    url = "http://127.0.0.1:8088/"
    result: dict[str, Any] = {"mode": "smoke", "url": url}
    try:
        with sync_playwright() as p:
            browser = launch_browser(p)
            page = browser.new_page(viewport={"width": 1280, "height": 800})
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)[:300]))
            page.goto(url, wait_until="domcontentloaded", timeout=60_000)
            wait_ready(page)
            result["title"] = page.title()
            result["canvas"] = page.evaluate(
                "() => { const c = document.querySelector('canvas'); return c ? [c.width, c.height, c.clientWidth, c.clientHeight] : null; }"
            )
            result["status"] = page.locator("#status-line").inner_text()
            result["place"] = page.locator("#place-chip-name").inner_text()

            # Quick pick -> Haeundae
            page.locator(".landmark-card", has_text="해운대").click()
            wait_place(page, "해운대 해변")
            result["haeundae"] = page.locator("#status-line").inner_text()

            # Orbit toggle
            page.locator('.mode-btn[data-mode="orbit"]').click()
            page.wait_for_timeout(600)
            result["orbit_pressed"] = page.locator('.mode-btn[data-mode="orbit"]').get_attribute("aria-pressed")
            page.locator('.mode-btn[data-mode="walk"]').click()
            page.wait_for_timeout(400)
            result["walk_pressed"] = page.locator('.mode-btn[data-mode="walk"]').get_attribute("aria-pressed")

            # Keyboard movement smoke (canvas should keep rendering without errors)
            page.keyboard.down("KeyW")
            page.wait_for_timeout(900)
            page.keyboard.up("KeyW")
            page.wait_for_timeout(300)
            result["after_walk_place"] = page.locator("#place-chip-name").inner_text()

            # Search (network dependent; recorded but not fatal)
            search_ok = False
            try:
                page.fill("#search-input", "부산역")
                page.locator("#search-submit").click()
                page.wait_for_function(
                    "() => document.querySelectorAll('.result-item').length > 0 || document.querySelector('#status-line').textContent.includes('없')",
                    timeout=20_000,
                )
                count = page.locator(".result-item").count()
                search_ok = count > 0
                result["search_results"] = count
            except Exception as exc:
                result["search_note"] = str(exc)[:200]
            result["search_ok"] = search_ok

            page.screenshot(path=str(SHOTS / "smoke-desktop.png"), timeout=120_000)
            result["page_errors"] = errors
            browser.close()
    finally:
        proc.kill()
    (OUT / "qa-smoke.json").write_text(json.dumps(result, ensure_ascii=False, indent=2))
    print(json.dumps(result, ensure_ascii=False, indent=2))
    if result.get("page_errors"):
        sys.exit(1)


if __name__ == "__main__":
    if MODE == "smoke":
        run_smoke()
    elif MODE in ("desktop", "phone"):
        run_visual(MODE)
    else:
        raise SystemExit(f"unknown mode: {MODE}")
