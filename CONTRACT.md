# Korea Street Walk — module contract

Static Vite + three.js site. All visuals/dialogues are Korean.

## World data (from src/osm.js)
`normalizeOsm(elements, center, radius)` -> world object:
```
{
  version: 1,
  center: { lat, lon }, radius,
  fetchedAt, source: "OpenStreetMap",
  buildings: [{ id, outline: [[east,north],...], height, minHeight, kind }],
  roads: [{ id, name, type, width, points: [[east,north],...] }],
  waterways: [{ id, points: [[east,north],...], width }],
  parks: [{ id, outline: [[east,north],...] }],
  water: [{ id, outline: [[east,north],...] }],
  trees: [{ x, y }],   // east, north meters
  labels: [{ name, kind, x, y }],
  live: boolean,        // true when fetched live from Overpass
}
```
`loadWorld({ lat, lon, radius, signal, file, fetchImpl })` returns world.
- If `file` is passed (bundled dataset id, e.g. "gwanghwamun"), fetch `data/<file>.json` relative to document.baseURI first, fallback live.
- Live: Overpass query buildings/highways/waterways/leisure=park/landuse/natural=water/trees, try OVERPASS_ENDPOINTS in order, timeout 30s.
`parseBuildingHeight(tags, kind)` exported for tests.

## Scene (src/scene.js)
`createStreetScene({ canvas })` -> {
  renderer, scene, camera, resize(w,h), setWorld(world), clearWorld(),
  update(dt, elapsedMs), render(dt, elapsedMs), dispose(), ready,
  isMobile, renderSize, postfx
}
- World XY `[east, north]` maps to three `(x = east, y = up, z = -north)`.
- Ground at y=0. Buildings are custom extruded walls with bay/floor UVs and merged by material; roads, sidewalks, lane lines, parks, water, trees and rooftop props use PBR materials from src/textures.js.
- HDRI sky (public/hdri/sky.hdr) drives PMREM image-based lighting and background; `ready` resolves after the HDRI load or fallback.
- Rendering goes through src/postfx.js: selective SSR -> half-res AO -> TAA -> subtle bloom -> aerial perspective/grade/vignette/grain -> velocity motion blur -> ACES OutputPass.
- `resize` sets renderer DPR and internal render scale; adaptive scaling lowers renderScale when average frame time exceeds 34 ms.
- camera starts at origin eye level (1.7m); controls do movement. `render()` owns jittered projection and composer rendering.

## Controls (src/controls.js)
`createControls({ camera, domElement })` -> {
  update(dt), setMode('walk' | 'orbit'), getMode(),
  setColliders(buildings), resetPose({ x, z, yaw }),
  dispose()
}
- walk: first-person. WASD/arrow move, Shift run, drag look, collision vs building outlines, y = 1.7m, touch joystick.
- orbit: drag rotate around area center, wheel zoom.
- camera uses three X east, Z south; north = -Z. Collider test uses world [east,north] = (x, -z).

## Spawn (src/spawn.js)
`findSpawn(world)` -> { x, z, yaw } picking a clear road point near the center with an open view down the street.

## UI (src/ui.js + index.html + src/style.css)
`initUI({ landmarks, onSelectLandmark, onSearch, onPickResult, onCoord, onModeChange, onRetry })` -> {
  setStatus(text, kind), setLoading(bool, message), setReady(info),
  showSearchResults(results, onPick), clearSearchResults(), setMode(mode),
  setActiveLandmark(id), showError(message), toast(text), showWelcome(), hideWelcome(),
  setCurrentPlace(text)
}
- `onSearch(query)` is async and returns Nominatim result list `[{ name, lat, lon, displayName }]`.
- Result click calls `onPickResult(result)`.
- All text Korean; mobile responsive.

## Main (src/main.js)
Wires the above.
