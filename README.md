# 한국 거리 산책 (Korea Street Walk)

실제 OpenStreetMap(OSM) 건물과 도로를 3D로 세워 한국의 거리를 1인칭으로 걷는 정적 웹 앱입니다. Three.js와 Vite로 만들었고, 빌드 결과물을 GitHub Pages에서 바로 서빙합니다.

- **데모**: https://quiet-finch-labs.github.io/korea-street-walk/
- **저장소**: https://github.com/quiet-finch-labs/korea-street-walk

## 주요 기능

- **미리 받아 둔 7곳**: 아래 7개 장소의 OSM 데이터를 `public/data/<id>.json`으로 번들해 두어, 네트워크 요청 없이 바로 열립니다. 앱은 명동으로 시작합니다.
- **장소 검색**: Nominatim 검색(대한민국 `countrycodes=kr`, 최대 6건, 한국어)으로 전국의 장소·주소를 찾고, 고른 지점 주변을 Overpass에서 **실시간**으로 받아옵니다.
- **내 위치로**: 브라우저 Geolocation으로 현재 좌표를 얻어 반경 300 m를 실시간으로 불러옵니다.
- **자동 폴백**: 번들 JSON이 없거나 깨져 있으면 같은 좌표로 Overpass 실시간 요청을 시도합니다.
- **1인칭 산책**: WASD·방향키로 걷고, Shift로 빠르게(4 m/s → 8 m/s) 이동합니다. 드래그로 둘러보고, 건물은 충돌 판정으로 피해 가며 이동합니다(눈높이 1.7 m).
- **모바일 조이스틱**: 터치 기기에서 산책 모드일 때 화면 왼쪽 아래에 조이스틱이 나타납니다. 좁은 화면에서는 패널이 접히는 시트로 바뀝니다.
- **조감(orbit) 모드**: 드래그로 회전, 휠로 확대·축소(25–320 m)하며 동네 전체를 내려다봅니다.
- **자동 스폰**: 도로 위에서 건물과 겹치지 않고 시야가 트인 지점을 골라 산책 시점을 잡습니다.
- **3D 표현**: 건물 footprint를 높이만큼 압출(종류별 색, 절차적 창문 텍스처, `min_height`/`building:min_level` 반영), 도로는 종류별 폭·색, 공원·수면·수로, 나무를 인스턴스로 그립니다. 그림자는 성능을 위해 끕니다.
- **UI**: 로딩 오버레이, 오류 안내와 다시 시도, 도착 토스트, 현재 장소·건물/도로 수·데이터 출처(미리 받음/실시간) 카드, 사용 안내 시트.

### 둘러볼 수 있는 번들 장소

포함된 번들 JSON 기준 수치입니다. OSM은 계속 바뀌므로 `npm run prefetch`로 갱신하면 달라집니다.

| 장소 | id | 지역 | 반경 | 건물 | 도로 |
| --- | --- | --- | ---: | ---: | ---: |
| 광화문 | `gwanghwamun` | 서울 종로 | 300 m | 130 | 226 |
| 명동 | `myeongdong` | 서울 중구 | 300 m | 429 | 159 |
| 강남역 | `gangnam` | 서울 강남 | 320 m | 272 | 167 |
| 홍대입구 | `hongdae` | 서울 마포 | 300 m | 634 | 175 |
| 해운대 해변 | `haeundae` | 부산 해운대 | 350 m | 157 | 84 |
| 전주 한옥마을 | `jeonju` | 전북 전주 | 300 m | 604 | 170 |
| 감천문화마을 | `gamcheon` | 부산 사하 | 280 m | 1325 | 165 |

합계: 건물 3,551채, 도로 1,146개.

## 빠른 시작

Vite 7 요구사항에 맞춰 **Node.js 20.19+ 또는 22.12+**가 필요합니다.

```bash
npm install        # 의존성 설치 (three, vite)
npm run dev        # 개발 서버: http://localhost:5173 (0.0.0.0 바인딩)
npm run prefetch   # 7개 장소 데이터를 Overpass에서 다시 받아 public/data/*.json 갱신
npm run build      # docs/에 정적 빌드 출력 (base './', target es2020)
npm run preview    # 빌드 결과를 로컬에서 서빙
npm test           # node --test tests/*.test.mjs (26개 테스트)
```

`npm run prefetch`는 `src/config.js`의 `LANDMARKS`를 순서대로 Overpass에 요청합니다. 요청당 45초 타임아웃, 실패 시 최대 3회 재시도, 장소 사이 1.2초 대기이며, 하나라도 실패하면 종료 코드 1로 끝납니다. 공용 서버를 쓰므로 자주 돌리지 마세요.

## 조작법

| 모드 | 입력 | 동작 |
| --- | --- | --- |
| 산책 | `W` `A` `S` `D` / 방향키 | 앞뒤좌우 이동 |
| 산책 | `Shift` | 빠르게 걷기 (4 → 8 m/s) |
| 산책 | 마우스 왼쪽 드래그 / 터치 드래그 | 둘러보기 (상하 시선 제한) |
| 산책 | 왼쪽 아래 조이스틱 (터치 기기) | 이동 |
| 조감 | 드래그 | 회전 |
| 조감 | 휠 | 확대·축소 (25–320 m) |
| 공통 | 패널의 `산책` / `조감` 버튼 | 시점 모드 전환 |

건물 안에서는 빠져나올 수 있고, 건물 밖에서는 footprint와 0.45 m 여유를 두고 충돌합니다. 건물에 대고 비스듬히 걸으면 벽을 따라 미끄러집니다.

## 프로젝트 구조

```text
index.html            앱 진입 HTML (한국어 메타, 캔버스, #ui)
vite.config.js        base './', outDir 'docs', target 'es2020'
src/
  config.js           LANDMARKS(7곳), Overpass 엔드포인트, Nominatim 엔드포인트, DEFAULT_RADIUS=300
  main.js             부팅, 장소 로드·검색·폴백, 렌더 루프
  spawn.js            건물을 피해 시야가 트인 도로 위 산책 시작점 선택
  osm.js              Overpass 쿼리 생성, 엔드포인트 순차 시도, OSM → world 스키마 정규화, 번들 로드
  geo.js              lat/lon ↔ 미터 평면 투영, point-in-polygon
  scene.js            Three.js 장면: 건물 압출, 도로·수로·공원·수면·나무, 조명·안개
  controls.js         산책(1인칭)·조감 카메라, 키보드/포인터/휠/터치 조이스틱, 건물 충돌
  ui.js               한국어 UI 셸(패널, 검색, 웰컴 시트, 상태·토스트·오류)
  style.css           UI 스타일 (모바일 시트, reduced-motion 대응)
scripts/
  prefetch.mjs        LANDMARKS 전체를 Overpass에서 받아 public/data/<id>.json 생성
public/
  .nojekyll           GitHub Pages에서 Jekyll 처리 비활성화
  favicon.svg
  data/*.json         번들 world 데이터 (version 1: center, radius, fetchedAt, source,
                      buildings, roads, waterways, parks, water, trees, labels)
tests/
  osm.test.mjs        정규화·높이 파싱·쿼리 생성·번들/실시간 로드·중단 처리 테스트 19개
  geo.test.mjs        투영 왕복, point-in-polygon(오목 도형·닫힌 링) 테스트 3개
  spawn.test.mjs      산책 시작점 선택·건물 회피·폴백 테스트 4개
docs/                 vite build 산출물 (index.html, assets/, data/, favicon.svg, .nojekyll)
```

## 데이터 소스와 출처

- 지도 데이터: **© OpenStreetMap contributors**, [ODbL 1.0](https://www.openstreetmap.org/copyright) 라이선스.
- Overpass API: `https://overpass-api.de/api/interpreter` → `https://maps.mail.ru/osm/tools/overpass/api/interpreter` 순서로 시도합니다. 쿼리는 `[out:json][timeout:30]`에 반경 `around` 필터로 건물, 도로(`highway`), 수로·수면, 공원·녹지, 나무, 이름 있는 POI(`place`/`amenity`/`tourism`/`historic`/`shop`)를 요청하고 `out geom`으로 받습니다. 앱의 실시간 요청 타임아웃은 30초입니다.
- Nominatim: `https://nominatim.openstreetmap.org/search`에 `format=jsonv2&countrycodes=kr&limit=6&accept-language=ko`로 검색합니다. [Nominatim 사용 정책](https://operations.osmfoundation.org/policies/nominatim/)을 지켜야 하며(초당 1회 이하, 대량·자동화 호출 금지), 브라우저에서 직접 호출하므로 운영 규모가 커지면 자체 프록시와 캐시를 두세요.
- `scripts/prefetch.mjs`와 실시간 요청은 Overpass에 브라우저 User-Agent를 보냅니다(`overpass-api.de`가 기본 curl User-Agent를 HTTP 406으로 거부하기 때문, `src/osm.js` 참고).
- 실시간 장소는 검색 결과나 현재 위치 기준 **반경 300 m**(`DEFAULT_RADIUS`)를 불러옵니다.

## GitHub Pages 배포

`vite.config.js`가 `base: './'`와 `outDir: 'docs'`로 설정되어 있어, 저장소의 `/docs` 폴더를 그대로 Pages 소스로 쓸 수 있습니다.

1. `npm run build`로 `docs/`를 갱신합니다(`public/.nojekyll`이 `docs/.nojekyll`로 복사됨).
2. `docs/` 변경분을 커밋해 `main` 브랜치에 푸시합니다.
3. GitHub 저장소 **Settings → Pages → Build and deployment**에서 Source를 **Deploy from a branch**, Branch를 **main**, Folder를 **/docs**로 저장합니다.
4. 배포 후 https://quiet-finch-labs.github.io/korea-street-walk/ 에서 확인합니다.

번들 데이터를 갱신할 때는 `npm run prefetch` 후 `npm run build`로 `docs/data/`까지 다시 만들어 함께 커밋하세요.

## 알려진 한계

- **WebGL 필요**: Three.js `WebGLRenderer`를 쓰므로 WebGL이 없는 브라우저에서는 3D 장면이 그려지지 않고 캔버스의 대체 문구만 보입니다.
- **실시간 데이터 의존**: 검색·내 위치·번들 폴백은 공용 Overpass/Nominatim에 의존하므로 응답 지연, 타임아웃, 일시적 과부하(429/5xx)가 있을 수 있습니다. Overpass 엔드포인트를 순차 재시도하지만 해결되지 않으면 오류 상자와 "다시 시도"가 표시됩니다. Nominatim과 Overpass의 사용 정책과 속도 제한을 초과하는 호출은 차단될 수 있습니다.
- **실시간 데이터 정확도**: OSM 원본을 그대로 씁니다. 건물 높이는 `height` → `building:levels × 3.3` → 건물 종류별 기본값 순으로 추정하고 3–180 m로 제한하며, 도로 폭도 `highway` 종류별 고정값(정규화 2–16 m, 렌더 4–28 m로 클램프)입니다. 태그 누락·오류나 도로/건물 위치 부정확이 그대로 반영됩니다.
- **지형·고도 없음**: 지면은 y=0인 평면이고 건물·도로·수면·공원은 각각 정해진 높이 레이어에 놓입니다. 언덕·경사(감천문화마을 등)나 계단 높이 변화는 표현되지 않습니다.
- **단순화된 건물**: footprint를 수직 압출한 형태로, 지붕 모양·처마·실제 창문 위치·지하/고가 구조·실내는 없습니다. 창문은 절차적 타일 텍스처입니다. 라벨 데이터(최대 120개)는 정규화되지만 3D 장면에는 그려지지 않습니다.
- **충돌은 건물만**: 보행자는 건물 footprint만 피하며 도로·공원·수면은 통과할 수 있습니다.
- **렌더링 제약**: 그림자를 끄고, 나무는 최대 1,500그루, 라벨은 최대 120개로 제한합니다.
- **모바일/위치**: 조이스틱은 터치 기기에서만 보입니다. Geolocation은 HTTPS와 사용자 권한이 필요하며, 거부되면 안내 토스트만 표시됩니다.

## 라이선스

- 이 저장소에는 별도의 `LICENSE` 파일이 없어 **코드 라이선스가 명시되어 있지 않습니다**(모든 권리 유보). 공개 배포·재사용 전에 라이선스 추가를 검토하세요.
- 지도 데이터와 그에서 파생된 `public/data/*.json`은 OpenStreetMap 기여자의 데이터이며 **ODbL 1.0**을 따릅니다. 3D 장면·UI·README 등 어디에 표시하더라도 "© OpenStreetMap contributors" 출처 표기와 ODbL 조건을 유지해야 합니다.
- 런타임/개발 의존성: [three](https://github.com/mrdoob/three.js)(MIT), [Vite](https://github.com/vitejs/vite)(MIT). 각 패키지의 라이선스는 `node_modules`에서 확인할 수 있습니다.
