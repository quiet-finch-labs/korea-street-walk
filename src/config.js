// Quick-pick Korean places. Bundled datasets live in public/data/<id>.json
// and are produced by `npm run prefetch`.
export const LANDMARKS = [
  { id: 'gwanghwamun', name: '광화문', region: '서울 종로', lat: 37.5759, lon: 126.9768, radius: 300, blurb: '궁궐과 대로가 맞닿은 서울의 중심' },
  { id: 'myeongdong', name: '명동', region: '서울 중구', lat: 37.5636, lon: 126.9850, radius: 300, blurb: '상점과 골목이 빽빽한 번화가' },
  { id: 'gangnam', name: '강남역', region: '서울 강남', lat: 37.4979, lon: 127.0276, radius: 320, blurb: '높은 빌딩과 넓은 교차로' },
  { id: 'hongdae', name: '홍대입구', region: '서울 마포', lat: 37.5572, lon: 126.9245, radius: 300, blurb: '젊은 가게와 공연장이 모인 거리' },
  { id: 'haeundae', name: '해운대 해변', region: '부산 해운대', lat: 35.1587, lon: 129.1604, radius: 350, blurb: '바다와 고층 아파트가 마주한 해변' },
  { id: 'jeonju', name: '전주 한옥마을', region: '전북 전주', lat: 35.8159, lon: 127.1530, radius: 300, blurb: '낮은 기와지붕이 이어지는 골목' },
  { id: 'gamcheon', name: '감천문화마을', region: '부산 사하', lat: 35.0975, lon: 129.0105, radius: 280, blurb: '계단과 언덕을 따라 붙은 집들' },
];

export const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
];

export const NOMINATIM_ENDPOINT = 'https://nominatim.openstreetmap.org/search';

export const DEFAULT_RADIUS = 300;
