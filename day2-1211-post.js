// Runs right after app.js: fixes Day 2 display for the 2026-12-11 timetable (data in day2-1211.js).
(function () {
  const sec = document.getElementById('v-day2');
  if (!sec) return;
  const min = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const startOf = p => DAY2_DETAILS[p.t].start || p.t;
  const dur = p => '약 ' + (min(DAY2_DETAILS[p.t].end) - min(startOf(p))) + '분';
  const cur = sec.querySelector('#day2-curation');
  [[9, 10, '오후 · 자유시간'], [10, 13, '해 질 녘 마루노우치'], [13, 16, '니혼바시와 타카시마야 타임세일']].forEach(([a, b, n]) =>
    cur.insertAdjacentHTML('beforeend', '<section class="day2-phase"><h2>' + n + '</h2><div class="day2-cards">' + D[1].s.slice(a, b).map((st, k) => day2Card(st, a + k)).join('') + '</div></section>'));
  sec.querySelector('.ginza-shops')?.remove();
  const swaps = [
    ['아사쿠사에서 긴자의 저녁까지', '아사쿠사에서 마루노우치의 저녁까지'],
    ['스미다강을 건너 아사히 스카이룸에서 쉰 뒤, 오후에 긴자선으로 이동해 무인양품과 유니클로를 중심으로 자유롭게 쇼핑합니다.', '아사쿠사 오전과 마에카와 점심, 스카이룸 뒤 오후는 자유시간. 저녁에 KITTE와 마루노우치 일루미네이션을 보고 타카시마야 식품관 타임세일에 갑니다.'],
    ['아사쿠사·긴자 동선', '아사쿠사·마루노우치 동선'],
    ['아사쿠사·긴자 전체 보기', '전체 보기'],
    ['스카이룸을 나오면 아즈마바시를 건너 아사쿠사역에서 긴자선을 타고 긴자로 갑니다.', '스카이룸 이후는 자유시간이고, 저녁은 도쿄역 KITTE에서 다시 시작합니다.'],
    ['아사히 → 긴자역 · 대중교통 ↗', '저녁 도보 · KITTE → 니혼바시 → 타카시마야 ↗'],
    ['마에카와 점심 · 저녁은 긴자에서 자유', '마에카와 점심 · 저녁 타카시마야 식품관']
  ];
  D[1].s.forEach(p => { const d = DAY2_DETAILS[p.t]; if (startOf(p) !== p.t) swaps.push([p.t + '–' + d.end, startOf(p) + '–' + d.end]); });
  const walk = root => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      let t = n.nodeValue;
      swaps.forEach(([a, b]) => { if (t.includes(a)) t = t.split(a).join(b); });
      if (t !== n.nodeValue) n.nodeValue = t;
    }
  };
  walk(sec);
  document.querySelectorAll('.trip-decisions b').forEach(walk);
  const link = [...sec.querySelectorAll('a')].find(a => a.href.includes('Ginza+Station'));
  if (link) link.href = 'https://www.google.com/maps/dir/?api=1&origin=KITTE+Marunouchi&destination=Nihombashi+Takashimaya&waypoints=Nihonbashi+Bridge&travelmode=walking';
  const summary = sec.querySelector('.day2-summary');
  if (summary) summary.innerHTML = '<div><b>09:00</b><span>숙소 출발 · 푸글렌 커피</span></div><div><b>11:30–12:40</b><span>마에카와 장어덮밥</span></div><div><b>13:40–16:10</b><span>자유시간</span></div><div><b>16:25–18:15</b><span>KITTE · 일루미네이션 · 저녁</span></div><div><b>18:40–19:30</b><span>타카시마야 식품관 타임세일</span></div>';
  sec.querySelectorAll('#day2-timeline tbody tr').forEach((row, i) => { const s = row.cells[0].querySelector('small'); if (s && D[1].s[i]) s.textContent = dur(D[1].s[i]); });
  D[1].s.forEach((p, i) => {
    const card = sec.querySelector('#day2-stop-' + i);
    const dt = card && [...card.querySelectorAll('dt')].find(x => x.textContent === '예상 체류');
    if (dt) dt.nextElementSibling.textContent = dur(p);
  });
})();
