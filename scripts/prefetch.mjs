// Fetches live OpenStreetMap data for every LANDMARKS entry and writes
// normalized world files to public/data/<id>.json.
// Usage: node scripts/prefetch.mjs
import { mkdir, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANDMARKS, OVERPASS_ENDPOINTS } from '../src/config.js';
import { fetchOsmElements, normalizeOsm } from '../src/osm.js';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(scriptDir, '..', 'public', 'data');

const ATTEMPTS = 4;
const REQUEST_TIMEOUT_MS = 60000;
const BASE_RETRY_MS = 2500;
const MAX_RETRY_MS = 30000;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRateLimited(err) {
  return /\b(429|504|502|503)\b|timeout|시간이 초과|rate.?limit/i.test(String(err?.message || ''));
}

async function fetchWithRetry(landmark) {
  let lastError;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      return await fetchOsmElements({
        lat: landmark.lat,
        lon: landmark.lon,
        radius: landmark.radius,
        endpoints: OVERPASS_ENDPOINTS,
        timeoutMs: REQUEST_TIMEOUT_MS,
      });
    } catch (err) {
      lastError = err;
      console.error(`  시도 ${attempt}/${ATTEMPTS} 실패: ${err.message}`);
      if (attempt < ATTEMPTS) {
        const limited = isRateLimited(err);
        const delay = Math.min(
          MAX_RETRY_MS,
          BASE_RETRY_MS * 2 ** (attempt - 1) * (limited ? 2 : 1)
        );
        await sleep(delay);
      }
    }
  }
  throw lastError;
}

async function writeJsonAtomic(file, json) {
  const tmp = `${file}.${process.pid}.tmp`;
  await writeFile(tmp, `${json}\n`, 'utf8');
  await rename(tmp, file);
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const results = [];
  let failed = 0;

  for (const landmark of LANDMARKS) {
    console.log(
      `\n[${landmark.id}] ${landmark.name} (${landmark.lat}, ${landmark.lon}, r=${landmark.radius}m)`
    );
    try {
      const elements = await fetchWithRetry(landmark);
      const world = normalizeOsm(
        elements,
        { lat: landmark.lat, lon: landmark.lon },
        landmark.radius
      );
      world.name = landmark.name;
      world.fetchedAt = new Date().toISOString();

      const json = JSON.stringify(world);
      const file = path.join(outDir, `${landmark.id}.json`);
      await writeJsonAtomic(file, json);

      const counts = {
        id: landmark.id,
        name: landmark.name,
        bytes: Buffer.byteLength(json),
        buildings: world.buildings.length,
        roads: world.roads.length,
        waterways: world.waterways.length,
        parks: world.parks.length,
        water: world.water.length,
        trees: world.trees.length,
        labels: world.labels.length,
      };
      results.push(counts);
      console.log(
        `  완료: 건물 ${counts.buildings}, 도로 ${counts.roads}, 수로 ${counts.waterways}, ` +
          `공원 ${counts.parks}, 수면 ${counts.water}, 나무 ${counts.trees}, 라벨 ${counts.labels} · ` +
          `${formatBytes(counts.bytes)} → public/data/${landmark.id}.json`
      );
    } catch (err) {
      failed++;
      console.error(`  [${landmark.id}] 실패: ${err.message}`);
    }
    await sleep(1200);
  }

  console.log('\n=== 요약 ===');
  for (const r of results) {
    console.log(
      `- ${r.id.padEnd(11)} ${formatBytes(r.bytes).padStart(9)}  건물 ${String(r.buildings).padStart(4)}  ` +
        `도로 ${String(r.roads).padStart(4)}  나무 ${String(r.trees).padStart(4)}  라벨 ${String(r.labels).padStart(3)}`
    );
  }
  console.log(`파일 ${results.length}/${LANDMARKS.length}개 생성, 실패 ${failed}개`);

  if (failed > 0) process.exitCode = 1;
}

main().catch((err) => {
  console.error(`치명적 오류: ${err?.stack || err}`);
  process.exitCode = 1;
});
