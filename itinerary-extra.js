// Days 1, 3, 4: stops without a photo get one in the detail panel; the "상세 보기" button is hidden (the whole card opens the panel).
(function () {
  const CM = f => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f) + '?width=800';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const TOWER = {img: CM('Tokyo Tower at night 2.JPG'), cap: '도쿄타워 · 시바코엔 일대 참고 사진', credit: 'kakidai · CC BY-SA 3.0 · Wikimedia Commons'};
  const TRAIN = {img: CM('Keisei Electric Railway Type-AE.jpg'), cap: '게이세이 전철 · 스카이라이너 차량 참고 사진', credit: 'Sui-setz · 퍼블릭 도메인 · Wikimedia Commons'};
  const KICHI = {img: CM('Gate of the Kichijoji Sunroad at Night.jpg'), cap: '키치조지 선로드 입구 · 동네 참고 사진', credit: 'ITA-ATU · CC BY-SA 4.0 · Wikimedia Commons'};
  const SIX = {img: 'img/g/ginzasix1.jpg', cap: '긴자 식스'};
  const MITSU = {img: 'img/g/mitsukoshi1.jpg', cap: '긴자 미쓰코시'};
  const NARITA = {img: CM('Narita Airport Terminal 2 exterior.jpg'), cap: '나리타공항 제2터미널 · 참고 사진', credit: 'Banbam1029 · CC BY-SA 4.0 · Wikimedia Commons'};
  const ICN = {img: CM('Incheon Airport3.JPG'), cap: '인천국제공항 · 참고 사진', credit: 'Jnpet · CC BY-SA 3.0 · Wikimedia Commons'};
  const MAP = [
    ['나리타공항 → 시바코엔역', TRAIN], ['에어비앤비 1층 짐 보관', TOWER], ['숙소 → 긴자식스 이동', SIX],
    ['긴자식스 · 점심', SIX], ['키치조지로 이동', KICHI], ['클리닉 방문', KICHI], ['진료 후 키치조지 → 긴자', SIX],
    ['긴자 미츠코시', MITSU], ['시바코엔 숙소 복귀', TOWER], ['시바코엔 저녁 산책', TOWER],
    ['시바코엔 에어비앤비 체크아웃', TOWER], ['나리타공항으로 이동', TRAIN], ['파라타항공 WE0504', NARITA], ['인천국제공항 도착', ICN]
  ];
  const style = document.createElement('style');
  style.textContent = '.itinerary-view .day2-open-detail{display:none}.itinerary-view .day2-card{cursor:pointer}.it-xp img{max-height:380px;width:100%;object-fit:cover;border-radius:8px}';
  document.head.appendChild(style);

  document.addEventListener('click', ev => {
    const card = ev.target.closest('.itinerary-view .day2-card');
    if (!card) return;
    const section = card.closest('.itinerary-view');
    const dlg = section.querySelector('dialog');
    const content = dlg && dlg.querySelector('.day2-panel-content');
    if (!content || !dlg.open || content.querySelector('figure')) return;
    const title = (card.querySelector('h3') || {}).textContent || '';
    const hit = MAP.find(([k]) => title.indexOf(k) === 0);
    if (!hit) return;
    const p = hit[1];
    const fig = '<div class="day2-photos it-xp"><figure><img src="' + esc(p.img) + '" alt="' + esc(p.cap) + '" referrerpolicy="no-referrer"><figcaption>' + esc(p.cap) + (p.credit ? ' · ' + esc(p.credit) : '') + '</figcaption></figure></div>';
    const meta = content.querySelector('.day2-panel-meta');
    if (meta) meta.insertAdjacentHTML('afterend', fig); else content.insertAdjacentHTML('afterbegin', fig);
  });
})();
