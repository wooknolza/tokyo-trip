// Day 3: one walking route that mixes the Day 3 stops with the Omotesando/Aoyama buildings from the architecture tour.
// Day 3 stops keep their own numbers (same as the timetable and map); buildings get gold letter pins A-D.
(function () {
  // ['s', start of the Day 3 stop name] = existing stop, ['a', WALK name, letter] = architecture stop
  const ORDER = [
    ['s', '메이지 신궁'],
    ['a', '디올 오모테산도', 'A'],
    ['a', '오모테산도 힐즈', 'B'],
    ['a', '토즈 오모테산도 빌딩', 'C'],
    ['s', '포터 오모테산도'],
    ['s', '더현대 오모테산도'],
    ['a', '프라다 아오야마', 'D'],
    ['s', '캡틴 선샤인'],
    ['s', '크롬하츠'],
    ['s', '오라리'],
    ['s', '네즈 미술관']
  ];
  const GOLD = '#7a5a12', RED = '#a70024';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const meters = (a, b) => {
    const R = 6371000, r = x => x * Math.PI / 180, dLa = r(b[0]-a[0]), dLo = r(b[1]-a[1]);
    const h = Math.sin(dLa/2)**2 + Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dLo/2)**2;
    return 2 * R * Math.asin(Math.sqrt(h));
  };
  const walk = (a, b) => { const m = meters(a, b) * 1.3; return {m: Math.round(m/10)*10, min: Math.max(1, Math.round(m/75))}; };
  const short = n => n.replace(/ [·(].*$/, '');

  document.head.insertAdjacentHTML('beforeend', '<style>'+
    '.omo-route{margin:0 0 28px}.omo-route h2{margin:0 0 8px}.omo-route>p{margin:0 0 10px;font-size:15px;line-height:1.6}'+
    '.omo-legend{display:flex;gap:14px;flex-wrap:wrap;margin:8px 0 12px;font-size:13px}.omo-legend i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:5px;vertical-align:-1px}'+
    '.omo-list{list-style:none;margin:12px 0 0;padding:0}'+
    '.omo-hop{margin:0 0 0 14px;padding:6px 0 6px 14px;border-left:2px dashed #94a3b8;font-size:13px;color:var(--soft,#64748b)}'+
    '.omo-item{display:grid;grid-template-columns:132px minmax(0,1fr);gap:14px;align-items:start;padding:14px;border:1px solid #e2e8f0;border-left:5px solid var(--oc);border-radius:14px;background:#fff;cursor:pointer;scroll-margin-top:130px}'+
    '.omo-item.omo-on{box-shadow:0 4px 18px #0002;border-color:var(--oc)}'+
    '.omo-item.omo-nophoto{grid-template-columns:minmax(0,1fr)}'+
    '.omo-item img{width:132px;height:100px;object-fit:cover;border-radius:8px;display:block}'+
    '.omo-item h3{margin:0;font-size:18px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}'+
    '.omo-no{display:inline-grid;place-items:center;min-width:26px;height:26px;border-radius:50%;background:var(--oc);color:#fff;font-weight:900;font-size:13px;flex:none}'+
    '.omo-tag{font-size:11px;font-weight:700;color:#fff;background:var(--oc);border-radius:99px;padding:2px 8px}'+
    '.omo-j{margin:2px 0 4px;font-size:13px;color:var(--soft,#64748b)}.omo-item p{margin:0;font-size:14px;line-height:1.55}'+
    '.omo-time{margin:0 0 4px;font-size:13px;font-weight:700;color:var(--oc)}.omo-tip{margin-top:6px;font-size:13px;color:#7a5a12}'+
    '.oa-pin{display:grid;place-items:center;border:2px solid #fff;border-radius:50%;background:#7a5a12;color:#fff;font-weight:800;font-size:12px;box-shadow:0 1px 4px #0005}'+
    '.oa-pin.oa-pin-on{background:#111;box-shadow:0 0 0 4px #7a5a1266,0 2px 6px #0006}'+
    '.omo-pp img{max-height:380px;object-fit:cover}'+
    '@media(max-width:600px){.omo-item{grid-template-columns:96px minmax(0,1fr)}.omo-item img{width:96px;height:76px}}'+
    '</style>');

  document.addEventListener('DOMContentLoaded', () => {
    const section = document.getElementById('v-day3');
    if (!section || typeof WALK === 'undefined' || typeof D === 'undefined') return;
    const real = D[2].s;
    const cardOf = i => section.querySelector('.day2-card[data-it-stop="'+i+'"]');

    const stops = ORDER.map(([k, key, letter]) => {
      if (k === 'a') { const w = WALK.find(x => x.n === key); return w && Object.assign({}, w, {kind:'a', letter}); }
      const i = real.findIndex(s => s.n.indexOf(key) === 0);
      if (i < 0) return null;
      const p = real[i], card = cardOf(i);
      const img = card && card.querySelector('.day2-photos img');
      const desc = card && [...card.querySelectorAll('.day2-copy > p')].find(el => !el.classList.contains('jp'));
      return {kind:'s', i, n: p.n, j: p.j, ll: p.ll, t: p.t, w: desc ? desc.textContent : (p.note || ''), img: img ? img.getAttribute('src') : '', label: String(i + 1)};
    }).filter(Boolean);
    if (!stops.length) return;
    const firstCard = cardOf(stops.find(s => s.kind === 's').i);
    const firstPhase = firstCard && firstCard.closest('.day2-phase');
    if (!firstPhase) return;
    stops.forEach(s => s.c = s.kind === 'a' ? GOLD : RED);

    let prev = null, total = 0;
    const items = stops.map((p, i) => {
      const leg = prev ? walk(prev, p.ll) : null; if (leg) total += leg.m; prev = p.ll;
      const from = i ? short(stops[i-1].n) : '';
      const time = p.kind === 's' ? '<div class="omo-time">'+esc(p.t)+'</div>' : '<div class="omo-time">시간 미정 · 걷다가 들르는 건물</div>';
      const sub = p.kind === 'a' ? '<div class="omo-j">'+esc(p.j)+' · 설계 '+esc(p.a)+'</div>' : (p.j ? '<div class="omo-j">'+esc(p.j)+'</div>' : '');
      const badge = p.kind === 'a' ? p.letter : p.label;
      return (leg ? '<li class="omo-hop">'+esc(from)+' → 도보 약 '+leg.min+'분 (약 '+leg.m+'m)</li>' : '')+
        '<li class="omo-item'+(p.img?'':' omo-nophoto')+'" data-omo="'+i+'" tabindex="0" style="--oc:'+p.c+'">'+
        (p.img ? '<img src="'+esc(p.img)+'" alt="'+esc(p.n)+'" loading="lazy">' : '')+
        '<div>'+time+'<h3><span class="omo-no">'+esc(badge)+'</span>'+esc(p.n)+(p.kind==='a'?'<span class="omo-tag">건축</span>':'')+
        (p.kind==='s' && /네즈/.test(p.n) ? '<span class="omo-tag" style="background:'+GOLD+'">건축</span>' : '')+'</h3>'+sub+
        '<p>'+esc(p.w)+'</p>'+(p.kind==='a' && p.tp ? '<div class="omo-tip">'+esc(p.tp)+'</div>' : '')+'</div></li>';
    }).join('');

    const seg = [];
    for (let a = 0; a < stops.length; a += 8) {
      const part = stops.slice(a, a + 8), org = a ? stops[a-1].ll : part[0].ll;
      const dest = part[part.length-1].ll, via = (a ? part : part.slice(1)).slice(0, -1);
      seg.push('<a href="https://www.google.com/maps/dir/?api=1&travelmode=walking&origin='+org.join(',')+'&destination='+dest.join(',')+
        (via.length ? '&waypoints='+via.map(p=>p.ll.join(',')).join('%7C') : '')+'" target="_blank" rel="noopener">구글 지도 길찾기'+(stops.length>8?' '+(a/8+1):'')+' ↗</a>');
    }

    const wrap = document.createElement('section');
    wrap.className = 'wrap day2-phase omo-route';
    wrap.innerHTML = '<h2>오전~오후 · 오모테산도·아오야마 걷는 순서 (일정 + 건축)</h2>'+
      '<p>메이지 신궁에서 오모테산도를 따라 아오야마로 내려가는 길에 건축 투어에 나오는 건물을 끼워 넣어, 걷는 순서대로 한 줄로 이었습니다. 번호는 일정(시간표·지도와 같은 번호), 금색 알파벳은 건축물입니다. 건축물은 시간이 정해지지 않았고, 건너뛰어도 길은 이어집니다. 카드를 누르면 상세 설명이 열립니다. 전체 약 '+(Math.round(total/100)/10)+'km이고 도보 시간은 직선거리로 계산한 대략치입니다.</p>'+
      '<p><b>시간 주의:</b> 포터 오모테산도는 12시에 열고, 네즈 미술관은 17시에 닫습니다. 영업시간은 당일에 한 번 더 확인하세요.</p>'+
      '<div class="omo-legend"><span><i style="background:'+RED+'"></i>일정 (번호)</span><span><i style="background:'+GOLD+'"></i>건축물 (A~D)</span></div>'+
      '<div class="day2-links">'+seg.join('')+'</div>'+
      '<ol class="omo-list">'+items+'</ol>';
    firstPhase.before(wrap);
    section.querySelectorAll('.day2-phase:not(.omo-route)').forEach(ph => {
      if (ph.querySelector('.day2-card') && [...ph.querySelectorAll('.day2-card')].every(c => stops.some(s => s.kind === 's' && String(s.i) === c.dataset.itStop))) ph.style.display = 'none';
    });

    const cards = [...wrap.querySelectorAll('.omo-item')];
    const pins = new Map();
    let map = null;
    const archIdx = stops.map((s, i) => s.kind === 'a' ? i : -1).filter(i => i >= 0);
    function on(i, pan) {
      cards.forEach((c, k) => c.classList.toggle('omo-on', k === i));
      const letter = stops[i] && stops[i].letter;
      pins.forEach((m, k) => { m.getElement()?.classList.toggle('oa-pin-on', k === letter); m.setZIndexOffset(k === letter ? 1000 : 0); });
      const m = letter && pins.get(letter);
      if (map && m && pan) { map.setView(m.getLatLng(), Math.max(map.getZoom(), 17)); m.openPopup(); }
    }
    section.addEventListener('itinerary-map-ready', e => {
      map = e.detail;
      archIdx.forEach(i => {
        const p = stops[i];
        const icon = L.divIcon({className:'oa-pin', html:p.letter, iconSize:[24,24], iconAnchor:[12,12]});
        const m = L.marker(p.ll, {icon, title:'건축 '+p.letter+'. '+p.n}).addTo(map)
          .bindPopup('<b>건축 '+p.letter+'. '+esc(p.n)+'</b><br>'+esc(p.a));
        m.on('click', () => { on(i, false); cards[i].scrollIntoView({block:'start'}); });
        pins.set(p.letter, m);
      });
    });

    const panel = section.querySelector('.day2-detail-panel');
    function openArch(i) {
      const p = stops[i]; if (!panel) return;
      const next = stops[i+1], leg = next && walk(p.ll, next.ll);
      panel.querySelector('h2').textContent = p.letter+'. '+p.n;
      panel.querySelector('.day2-panel-content').innerHTML =
        '<p class="day2-panel-meta">오모테산도 걷는 순서 · 건축 · 시간 미정</p>'+
        '<p class="jp" lang="en">'+esc(p.j)+'</p>'+
        (p.img ? '<figure class="day2-panel-photo omo-pp"><img src="'+esc(p.img)+'" alt="'+esc(p.n)+'"><figcaption>'+esc(p.n)+'</figcaption></figure>' : '')+
        '<section><h3>어떤 건물인가요?</h3><p>'+esc(p.w)+'</p></section>'+
        (window.ARCH_HTML_OR_NOTE ? window.ARCH_HTML_OR_NOTE(p.n) : '')+
        '<section><h3>방문 정보</h3><dl class="day2-facts"><div><dt>설계</dt><dd>'+esc(p.a)+'</dd></div>'+(p.tp?'<div><dt>알아두면 좋아요</dt><dd>'+esc(p.tp)+'</dd></div>':'')+
        (next ? '<div><dt>다음 이동</dt><dd>'+esc(short(p.n)+' → '+short(next.n)+' · 도보 약 '+leg.min+'분(약 '+leg.m+'m)')+'</dd></div>' : '')+'</dl></section>'+
        '<div class="day2-links"><a href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.j)+(p.id?'&query_place_id='+esc(p.id):'')+'" target="_blank" rel="noopener">구글 지도 ↗</a></div>';
      panel.showModal(); panel.querySelector('.day2-panel-content').scrollTop = 0;
    }
    function openReal(i) {
      const p = stops[i], card = cardOf(p.i);
      const h3 = card && card.querySelector('h3');
      if (h3) h3.click();
      if (/네즈/.test(p.n) && panel && window.ARCH_HTML) {
        const html = window.ARCH_HTML('네즈 미술관');
        const content = panel.querySelector('.day2-panel-content');
        if (html && content && !content.querySelector('.arch-note, .arch-block')) content.insertAdjacentHTML('beforeend', html);
      }
    }
    wrap.addEventListener('click', e => {
      const c = e.target.closest('.omo-item'); if (!c || e.target.closest('a')) return;
      e.stopPropagation();
      const i = Number(c.dataset.omo);
      on(i, true);
      if (stops[i].kind === 'a') openArch(i); else openReal(i);
    });
    wrap.addEventListener('keydown', e => {
      const c = e.target.closest && e.target.closest('.omo-item');
      if (c && e.target === c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); c.click(); }
    });
  });
})();
