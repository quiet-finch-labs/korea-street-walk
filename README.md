# 한국 거리 산책 (Korea Street Walk)

실제 OpenStreetMap(OSM) 건물과 도로를 3D로 세워 한국의 거리를 1인칭으로 걷는 정적 웹 앱입니다. Three.js와 Vite로 만들었고, 빌드 결과물을 GitHub Pages에서 바로 서빙합니다.

- **데모**: https://quiet-finch-labs.github.io/korea-street-walk/
- **저장소**: https://github.com/quiet-finch-labs/korea-street-walk

## 주요 기능

- **미리 받아 둔 7곳**: 광화문, 명동, 강남역, 홍대입구, 해운대 해변, 전주 한옥마을, 감천문화마을의 OSM 데이터를 `public/data/<id>.json`으로 번들해 두어 외부 데이터 요청 없이 바로 열립니다. 앱은 명동으로 시작합니다.
- **장소 검색**: Nominatim 검색(대한민국 `countrycodes=kr`, 최대 6건, 한국어, 9초 타임아웃)으로 전국의 장소를 찾고, 고른 지점 주변을 Overpass에서 실시간으로 받아옵니다.
- **내 위치로**: 브라우저 Geolocation으로 현재 좌표를 얻어 반경 300 m를 실시간으로 불러옵니다.
- **자동 폴백**: 번들 JSON이 없거나 깨져 있으면 같은 좌표로 Overpass 실시간 요청을 시도합니다.
- **1인칭 산책**: WASD·방향키 이동, Shift 달리기(4 m/s에서 8 m/s), 드래그로 둘러보기, 건물 footprint 충돌과 미끄러짐, 눈높이 1.7 m.
- **모바일 조이스틱**: 터치 기기에서 조이스틱이 나타나고, 좁은 화면에서는 패널이 접히는 시트로 바뀝니다.
- **조감(orbit) 모드**: 드래그 회전, 휠 확대·축소(25–320 m)로 동네 전체를 내려다봅니다.
- **자동 스폰**: 건물과 겹치지 않고 전방 시야가 트인 도로 위를 골라 시작합니다.
- **도착지 정보**: 현재 장소, 건물·도로 수, 실제 데이터 출처(미리 받은 데이터/실시간), 오류 안내와 다시 시도.

## 렌더링 파이프라인

- **HDRI 이미지 기반 라이팅**: Poly Haven의 CC0 1k HDR 하늘(`public/hdri/sky.hdr`)을 `HDRLoader`로 읽어 `PMREMGenerator`로 환경 맵을 만들고 `scene.environment`와 배경에 사용합니다. 태양 방향 직사광도 그림자와 함께 배치합니다.
- **물리 기반 머티리얼**: 모든 건물·도로·보도·공원·수면·나무·지붕·옥탑 설비에 `MeshStandardMaterial` 또는 `MeshPhysicalMaterial`을 쓰고, 알베도 맵, 높이 데이터에서 만든 노멀 맵, ORM 맵(R=AO, G=러프니스, B=메탈니스)을 적용합니다.
- **건물 파사드**: 사무실(커튼월), 상업·상가, 아파트, 주택, 한옥, 교회, 학교·병원, 산업용 창고용 절차적 타일을 만들고, 벽마다 베이(bay)와 층 수를 정수로 반올림한 UV를 직접 생성해 창문이 벽 모서리나 지붕에서 잘리지 않습니다. 상가 건물은 1층 상점 파사드(간판·쇼윈도·문)를 따로 두고, 파라펫 띠와 지붕, 대형 건물의 옥탑 설비 박스를 추가합니다.
- **데이터 보정**: OSM에 높이나 건물 유형 태그가 없는 건물은 footprint 면적과 결정적 해시로 유형과 높이를 추정합니다. 감천문화마을은 파스텔 외벽 톤, 전주 한옥마을은 한옥 격자 파사드와 기와 지붕 톤을 사용합니다.
- **도로와 보도**: 아스팔트 타일 머티리얼, 도로 양옆으로 확장된 보도 리본, 노란 점선 중앙선과 흰색 가장자리선, 보행로 포장 타일, 공원 잔디, 물결 노멀이 흐르는 수면과 수로.
- **그림자와 접지**: 방향광 그림자(PCF 소프트, 카메라 시선 아래 지점을 따라 이동하며 8 m 스냅, 변경될 때만 섀도 맵 갱신)와 반해상도 화면 공간 AO(깊이 기반 법선·12탭 샘플·블러)를 합칩니다.
- **반사**: 선택적 화면 공간 반사(SSR, 24비트 깊이, 유리 사무실 벽·상점 파사드·수면·수로 대상)와 HDRI 환경 맵 스페큘러 반사를 함께 사용합니다.
- **후처리 순서**: SSR 렌더 → AO → TAA(할튼 지터 + 깊이 재투영 + 이웃 분산 클램프 히스토리) → 깊이 재투영 기반 속도 모션 블러 → 은은한 블룸(`UnrealBloomPass`, 문턱 1.0·강도 0.085) → 대기 원근감·AO·색 보정·비네트·필름 그레인 → ACES 필름 톤 매핑과 sRGB 출력(`OutputPass`).
- **성능**: 내부 해상도 스케일(모바일 0.8, 최대 폭 1920), SSR 해상도 스케일, 모바일 그림자 맵 1024와 나무 상한 1000, 섀도 맵 캐싱, 평균 프레임 시간이 34 ms를 넘으면 120프레임 단위로 내부 해상도를 낮추는 적응형 스케일을 적용합니다.

## 개발과 빌드

```bash
npm install
npm run dev         # Vite 개발 서버 (http://localhost:5173)
npm run prefetch    # LANDMARKS 7곳을 Overpass에서 다시 받아 public/data/*.json 갱신
npm run build       # docs/에 정적 빌드
npm run preview     # 빌드 결과 미리보기
npm test            # node --test tests/*.test.mjs (26개 테스트)
```

## 프로젝트 구조

```text
index.html            한국어 앱 셸, canvas#scene, 모듈 스크립트
vite.config.js        base './', outDir 'docs', target 'es2020'
src/
  config.js           LANDMARKS(7곳), Overpass·Nominatim 엔드포인트, DEFAULT_RADIUS
  main.js             부팅, 장소 로드·검색(취소·타임아웃)·폴백, 렌더 루프
  spawn.js            건물을 피해 시야가 트인 도로 위 시작점 선택
  osm.js              Overpass 쿼리, 엔드포인트 폴백, OSM 정규화, 번들 로드
  geo.js              경위도 ↔ 미터 투영, point-in-polygon
  textures.js         절차적 파사드·상점·지붕·도로·보도·잔디·나무·물 노멀 텍스처
  scene.js            HDRI 환경, PBR 월드 빌더, 그림자, 적응형 해상도, 렌더 API
  postfx.js           SSR·AO·TAA·모션 블러·블룸·대기 원근·ACES 출력 파이프라인
  controls.js         산책(1인칭)·조감 카메라, 키보드·포인터·휠·터치 조이스틱, 충돌
  ui.js               한국어 UI 셸(패널, 검색, 웰컴 시트, 상태·토스트·오류)
  style.css           UI 스타일 (모바일 시트, reduced-motion)
scripts/
  prefetch.mjs        LANDMARKS 전체를 Overpass에서 받아 public/data/<id>.json 생성
public/
  .nojekyll           GitHub Pages Jekyll 처리 비활성화
  favicon.svg
  hdri/sky.hdr        Poly Haven CC0 하늘 HDRI (1k)
  hdri/CREDITS.txt
  data/*.json         번들 world 데이터 (7곳)
tests/
  osm.test.mjs        정규화·높이·쿼리·번들/실시간 로드·중단 처리 19개
  geo.test.mjs        투영 왕복, point-in-polygon 3개
  spawn.test.mjs      산책 시작점 선택·건물 회피·폴백 4개
docs/                 Vite 빌드 산출물 (Pages 소스)
CONTRACT.md           모듈 간 데이터/API 계약
```

## 데이터와 크레딧

- 지도 데이터: **© OpenStreetMap contributors**, [ODbL 1.0](https://www.openstreetmap.org/copyright). Overpass API 쿼리는 반경 300 m의 건물, 도로, 수로·수면, 공원·녹지, 나무, 이름 있는 POI를 `out geom`으로 요청합니다. Overpass 엔드포인트는 `overpass-api.de` 다음 `maps.mail.ru` 폴백이고, 브라우저 User-Agent를 보냅니다.
- 검색: Nominatim `format=jsonv2&countrycodes=kr&limit=6&accept-language=ko`, [Nominatim 사용 정책](https://operations.osmfoundation.org/policies/nominatim/)을 따릅니다. 브라우저에서 직접 호출하므로 대규모 운영에는 자체 프록시와 캐시가 필요합니다.
- 하늘 HDRI: **Sunflowers (Pure Sky)** by Poly Haven, CC0 1.0. `public/hdri/CREDITS.txt`에 출처를 적어 두었습니다.
- 런타임/개발 의존성: [three](https://github.com/mrdoob/three.js)(MIT), [Vite](https://github.com/vitejs/vite)(MIT).

## GitHub Pages 배포

`vite.config.js`가 `base: './'`와 `outDir: 'docs'`라서 저장소의 `/docs`를 그대로 Pages 소스로 씁니다.

1. `npm run build`와 `npm test`를 돌립니다.
2. `docs/` 변경분을 `main`에 커밋·푸시합니다.
3. 저장소 Settings → Pages에서 Source를 Deploy from a branch, Branch `main`, Folder `/docs`로 두면 https://quiet-finch-labs.github.io/korea-street-walk/ 에 반영됩니다.

번들 데이터를 바꾸려면 `npm run prefetch` 뒤 `npm run build`로 `docs/data/`까지 다시 커밋합니다.

## 알려진 한계

- **WebGL2 필요**: HDRI 렌더 타깃과 후처리 패스는 WebGL2 가속 장치를 전제로 합니다. 소프트웨어 렌더러에서는 매우 느립니다.
- **실시간 데이터 의존**: 검색·내 위치·폴백은 공용 Overpass/Nominatim 응답에 달려 있어 지연, 시간 초과, 일시 과부하가 있을 수 있습니다.
- **데이터 정확도**: OSM 원본을 쓰고 높이·유형 태그가 없는 건물은 면적 기반 추정값을 씁니다. 도로 폭은 종류별 고정값입니다. 실제와 다른 높이·파사드가 나올 수 있습니다.
- **지형·고도 없음**: 지면은 y=0 평면이라 언덕·경사·계단 높이 변화는 표현되지 않습니다.
- **단순화된 건물**: footprint를 수직 압출한 형태이고 창문은 타일 텍스처입니다. 지붕 모양·처마·실제 창문 배치·지하·실내는 없습니다. 라벨 데이터는 정규화되지만 장면에 글자로 그리지 않습니다.
- **충돌은 건물만**: 보행자는 건물만 피하며 도로·공원·수면은 통과합니다.
- **모바일 성능**: 고해상도 후처리 패스 때문에 저사양 기기에서는 내부 해상도가 자동으로 낮아집니다. 그림자는 카메라 주변 약 140 m 범위에만 적용됩니다.
