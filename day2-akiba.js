// Day 2 update (2026-12-09): stop at Akihabara on the Ginza line between Asakusa and Ginza.
// Loaded last; runs after the other Day 2 scripts have built the page.
(function () {
  const PLACES = [
    ['마치 에큐트 간다 만세이바시', 'マーチエキュート神田万世橋', '1912년에 지은 옛 만세이바시역의 붉은 벽돌 고가를 고쳐 만든 상업시설입니다. 아치 아래에 카페와 생활 잡화점이 이어지고, 2층 옛 플랫폼 양옆으로 중앙선 열차가 가까이 지나갑니다.', '숍 11:00–21:00', 'https://www.ecute.jp/maach/shop', 'マーチエキュート神田万世橋'],
    ['2k540 아키오카 아르티장', '2k540 AKI-OKA ARTISAN', '아키하바라역과 오카치마치역 사이 JR 고가 아래에 가죽·목공·도자기·주얼리 공방과 숍, 카페 약 50곳이 모여 있습니다. 일본 각지의 공예품을 고를 수 있습니다.', '11:00–19:00 · 수요일 휴무 (금요일 영업)', 'https://www.gotokyo.org/kr/spot/240/index.html', '2k540 AKI-OKA ARTISAN'],
    ['요도바시 아키바', 'ヨドバシAkiba', '아키하바라역 동쪽의 대형 전자제품점입니다. 카메라·가전·생활용품을 한 건물에서 볼 수 있고, 시간이 남을 때 들르는 선택 코스입니다.', '영업시간은 구글 지도에서 확인', '', 'ヨドバシAkiba']
  ];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const link = (label, url) => '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + ' ↗</a>';
  const gmap = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  const route = 'https://www.google.com/maps/dir/?api=1&travelmode=transit&origin=' + encodeURIComponent('Asakusa Station Ginza Line') + '&destination=' + encodeURIComponent('Suehirocho Station');
  const back = 'https://www.google.com/maps/dir/?api=1&travelmode=transit&origin=' + encodeURIComponent('Suehirocho Station') + '&destination=' + encodeURIComponent('Ginza Station');

  const PAIRS = [
    ['스카이룸에서 나와 아즈마바시를 건너 아사쿠사역까지 도보 약 7분 → 긴자선 시부야 방면 약 17분 → 긴자역 → 자유 쇼핑', '스카이룸에서 나와 아즈마바시를 건너 아사쿠사역까지 도보 약 7분 → 긴자선 시부야 방면 약 10분 → 스에히로초역(아키하바라)'],
    ['오후에 긴자선으로 이동해 무인양품과 유니클로를 중심으로', '오후에 긴자선으로 아키하바라에 들른 뒤 긴자로 가서 무인양품과 유니클로를 중심으로'],
    ['아사쿠사역에서 긴자선을 타고 긴자로 갑니다.', '아사쿠사역에서 긴자선을 타고 아키하바라(스에히로초역)에 들른 뒤 긴자로 갑니다.'],
    ['아사쿠사역에서 긴자선을 타면 약 17분 만에 긴자역에 도착합니다.', '아키하바라 구경을 마치고 스에히로초역에서 긴자선을 타면 약 10분 만에 긴자역에 도착합니다.'],
    ['아사쿠사에서 긴자선을 타면 약 17분 만에 긴자역입니다.', '아키하바라 스에히로초역에서 긴자선을 타면 약 10분 만에 긴자역입니다. 16시 전후 도착 기준입니다.'],
    ['아사쿠사역에서 긴자선으로 약 17분.', '긴자선으로 아키하바라에 들러 1시간 반 정도 구경하고, 다시 긴자선으로 약 10분.'],
    ['14:00 긴자선 이동 · 긴자 자유 쇼핑', '14:15 아키하바라 · 16:00 긴자 자유 쇼핑']
  ];

  function replaceText(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      let t = n.nodeValue, c = t;
      for (const [a, b] of PAIRS) if (c.includes(a)) c = c.split(a).join(b);
      if (c !== t) n.nodeValue = c;
    }
  }

  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '.akiba-stop ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:10px}' +
    '.akiba-stop li{border:1px solid #e2e8f0;border-left:5px solid var(--c,#e60012);border-radius:12px;padding:12px 14px;background:#fff}' +
    '.akiba-stop li strong{font-size:17px}.akiba-stop li small{display:block;color:#64748b;margin:2px 0 4px}' +
    '.akiba-stop li p{margin:0 0 6px;font-size:14px;line-height:1.55}.akiba-stop .akiba-time{font-weight:700;color:var(--c,#e60012)}' +
    '</style>');

  document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');
    if (!app) return;
    replaceText(app);
    const section = document.getElementById('v-day2');
    if (!section) return;

    const summary = section.querySelector('.day2-summary');
    if (summary) {
      const last = [...summary.children].find(d => (d.textContent || '').includes('14:00'));
      if (last) last.outerHTML = '<div><b>14:15–15:45</b><span>아키하바라</span></div><div><b>16:00–</b><span>긴자 자유 쇼핑</span></div>';
    }

    const table = section.querySelector('#day2-timeline tbody');
    if (table) table.insertAdjacentHTML('beforeend',
      '<tr><td><b>14:15–15:45</b><small>약 90분</small></td><td><span>아키하바라</span><small>방문 예정</small></td><td>스에히로초역 → 긴자선 시부야 방면 약 10분 → 긴자역 → 자유 쇼핑</td></tr>');

    const items = PLACES.map(([n, j, w, h, official, q]) =>
      '<li><strong>' + esc(n) + '</strong><small lang="ja">' + esc(j) + '</small><p>' + esc(w) + '</p><p class="akiba-time">' + esc(h) + '</p>' +
      '<div class="day2-links">' + (official ? link('공식 안내', official) : '') + link('구글 지도', gmap(q)) + '</div></li>').join('');
    const html = '<section class="day2-phase akiba-stop"><h2>오후 · 아키하바라 (14:15–15:45)</h2>' +
      '<p>아사쿠사역에서 긴자선 시부야 방면을 타고 약 10분, <b>스에히로초역</b>에서 내립니다. 긴자로 가는 같은 노선 중간이라 갈아타거나 되돌아갈 필요가 없습니다. 중앙로를 걸으며 전자상가 분위기를 보고, 어머니와는 아래 두 곳을 중심으로 둘러보세요. 15:45쯤 다시 스에히로초역에서 긴자선을 타면 16시 전후 긴자역에 도착합니다.</p>' +
      '<ul>' + items + '</ul>' +
      '<div class="day2-links">' + link('아사쿠사역 → 스에히로초역 길찾기', route) + link('스에히로초역 → 긴자역 길찾기', back) + '</div></section>';
    const ginza = section.querySelector('.ginza-shops');
    if (ginza) ginza.insertAdjacentHTML('beforebegin', html);
    else (section.querySelector('#day2-curation') || section).insertAdjacentHTML('beforeend', html);
  });
})();
