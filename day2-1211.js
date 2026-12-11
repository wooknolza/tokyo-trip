// Day 2 schedule as of 2026-12-11 morning: 09:00 departure, free afternoon, Marunouchi and Takashimaya in the evening.
(function () {
  const start = {
    '08:30': ['09:30', '09:50'], '09:20': ['09:50', '10:05'], '09:40': ['10:05', '10:12'],
    '09:50': ['10:12', '10:40'], '10:20': ['10:40', '11:05'], '11:00': ['11:05', '11:25'],
    '13:00': ['12:40', '13:00'], '13:20': ['13:00', '13:40']
  };
  Object.entries(start).forEach(([key, [s, e]]) => Object.assign(DAY2_DETAILS[key], {start: s, end: e}));
  Object.assign(D[1].s.find(p => p.t === '08:30'), {n: '푸글렌 아사쿠사 · 커피', w: '09:00 숙소 출발 → 다이몬역에서 아사쿠사선 직통 약 20분. 커피만 마시고 나옵니다.'});
  DAY2_DETAILS['13:20'].transfer = '자유시간 · 16:25까지 도쿄역 KITTE로 오기';

  const add = (t, s, e, n, w, transfer, extra = {}) => {
    DAY2_DETAILS[t] = {start: s, end: e, why: '', about: w, visit: w, transfer, status: extra.status || '방문 예정', query: extra.q, ...extra.d};
    D[1].s.push({t, n, w, ...(extra.q ? {q: extra.q} : {}), ...(extra.ll ? {ll: extra.ll} : {}), ...(extra.j ? {j: extra.j} : {})});
  };
  add('13:40', '13:40', '16:10', '자유시간', '그날 컨디션에 맞춰 자유롭게. 16:25 KITTE 도착 기준으로 움직이세요.', '도쿄역 마루노우치 남쪽 출구 앞 KITTE로 이동', {status: '자유'});
  add('16:25', '16:25', '16:50', 'KITTE 6층 옥상정원', '해 질 무렵 도쿄역을 내려다봅니다. 무료.', '마루노우치 나카도리까지 도보 약 3분', {q: 'KITTE Garden', j: 'KITTEガーデン', ll: [35.6797, 139.7648], d: {hours: '11:00–22:00', fee: '무료'}});
  add('16:50', '16:50', '17:30', '마루노우치 일루미네이션', '나카도리 샴페인 골드 일루미네이션과 크리스마스 마켓.', '마루빌딩·KITTE 식당가까지 도보 약 5분', {q: 'Marunouchi Naka-dori', j: '丸の内イルミネーション', ll: [35.6800, 139.7632], d: {fee: '무료', site: 'https://www.marunouchi.com/lp/brightholiday2026/'}});
  add('17:30', '17:30', '18:15', '저녁 · 마루노우치', '마루빌딩이나 KITTE 식당가에서 편한 곳.', '도쿄역 야에스 쪽 → 니혼바시 다리까지 도보 약 15분', {q: 'Marunouchi Building', ll: [35.6813, 139.7640], status: '자유'});
  add('18:15', '18:30', '18:40', '니혼바시 다리 야경', '다리 위 기린상.', '주오도리를 따라 타카시마야까지 도보 약 5분', {q: 'Nihonbashi Bridge', j: '日本橋', ll: [35.6840, 139.7740], d: {fee: '무료'}});
  add('18:40', '18:40', '19:30', '타카시마야 니혼바시점 · 식품관 타임세일', '폐점 1시간 전쯤부터 반찬·도시락 할인.', '택시로 숙소 약 15분, 또는 니혼바시역 → 아사쿠사선 다이몬역 약 10분', {q: 'Nihombashi Takashimaya', j: '日本橋高島屋', ll: [35.6809, 139.7739], d: {hours: '본관 10:30–19:30', site: 'https://www.takashimaya.co.jp/nihombashi/departmentstore/businesshours/'}});
  add('19:30', '19:30', '19:50', '시바코엔 숙소 복귀', '', '-');

  D[1].area = '아사쿠사·마루노우치';
  D[1].title = '아사쿠사에서 마루노우치의 저녁까지';
  D[1].sum = '09:00 출발 · 아사쿠사 오전 · 마에카와 점심 · 아사히 스카이룸 · 오후 자유시간 · KITTE와 마루노우치 일루미네이션 · 타카시마야 식품관 타임세일';
  if (typeof DAY_THEMES !== 'undefined') Object.assign(DAY_THEMES[1], {
    label: 'ASAKUSA & MARUNOUCHI', title: '아사쿠사에서 마루노우치의 저녁까지.',
    phases: [['오전', '아사쿠사', '09:30 푸글렌 커피 → 센소지 → 11:30 마에카와'], ['오후', '자유시간', '13:40 스카이룸 이후 16:10까지 자유'], ['저녁', '마루노우치·니혼바시', 'KITTE 옥상 → 일루미네이션 → 저녁 → 니혼바시 다리 → 18:40 타카시마야']],
    anchor: '11:30 마에카와 · 16:25 KITTE · 18:40 타카시마야', rest: '아사히 스카이룸 · 오후 자유시간', skip: '피곤하면 자유시간에 숙소에서 쉬세요.'
  });
})();
