// Day 3: place the Omotesando buildings from the architecture tour on the walk they already lie on.
// No extra time: each building sits between two existing stops. Gold letter pins on the Day 3 map.
(function () {
  // [tour name, insert after this Day 3 stop (name starts with), letter]
  const PLAN = [
    ['디올 오모테산도', '키디랜드', 'A'],
    ['오모테산도 힐즈', '키디랜드', 'B'],
    ['토즈 오모테산도 빌딩', '더현대', 'C'],
    ['프라다 아오야마', '꼼데가르송', 'D']
  ];
  const NEZU = ['네즈 미술관', '네즈 미술관 정원'];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  document.head.insertAdjacentHTML('beforeend','<style>'+
    '.oa-card{display:grid;grid-template-columns:110px minmax(0,1fr);gap:12px;align-items:start;margin:0 0 0 18px;padding:10px;border:1px dashed #7a5a12;border-radius:12px;background:#fbf7ee;cursor:pointer;scroll-margin-top:130px}'+
    '.oa-card+.oa-card{margin-top:8px}.oa-wrap{padding:10px 0 10px 0;border-left:2px dashed #7a5a1266;margin-left:18px;padding-left:0}'+
    '.oa-wrap .oa-card{margin-left:14px}'+
    '.oa-card.oa-on{border-style:solid;box-shadow:0 4px 18px #7a5a1222}'+
    '.oa-card img{width:110px;height:82px;object-fit:cover;border-radius:8px;display:block}'+
    '.oa-card h4{margin:0;font-size:17px;display:flex;align-items:center;gap:8px}'+
    '.oa-tag{font-size:12px;color:#7a5a12;font-weight:700;margin-bottom:2px}'+
    '.oa-card .oa-a{font-size:13px;color:var(--soft);margin:2px 0 4px}.oa-card p{margin:0;font-size:14px;line-height:1.5}.oa-card .oa-tip{margin-top:4px;font-size:13px;color:#7a5a12}'+
    '.oa-no{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#7a5a12;color:#fff;font-weight:900;font-size:12px;flex:none}'+
    '.oa-nezu{margin-top:10px;padding:8px 10px;border-radius:8px;background:#fbf7ee;border:1px dashed #7a5a12;font-size:14px;line-height:1.5}.oa-nezu b{color:#7a5a12}'+
    '.oa-pin{display:grid;place-items:center;border:2px solid #fff;border-radius:50%;background:#7a5a12;color:#fff;font-weight:800;font-size:12px;box-shadow:0 1px 4px #0005}'+
    '.oa-pin.oa-pin-on{background:#111;box-shadow:0 0 0 4px #7a5a1266,0 2px 6px #0006}'+
    '@media(max-width:600px){.oa-card{grid-template-columns:84px minmax(0,1fr)}.oa-card img{width:84px;height:66px}}'+
    '</style>');

  document.addEventListener('DOMContentLoaded', () => {
    const section = document.getElementById('v-day3');
    if (!section || typeof WALK === 'undefined') return;
    const stops = D[2].s;
    const cardOf = i => section.querySelector('.day2-card[data-it-stop="'+i+'"]');
    const items = [];

    // Group by the stop they follow, keep the walking order inside each group.
    const groups = new Map();
    PLAN.forEach(([name, after, letter]) => {
      const p = WALK.find(w => w.n === name);
      const i = stops.findIndex(s => s.n.startsWith(after));
      if (!p || i < 0) return;
      if (!groups.has(i)) groups.set(i, []);
      groups.get(i).push({p, letter, i});
    });
    groups.forEach((list, i) => {
      const card = cardOf(i);
      if (!card) return;
      const next = stops[i+1] ? stops[i+1].n : '';
      const wrap = document.createElement('div');
      wrap.className = 'oa-wrap';
      wrap.innerHTML = list.map(({p, letter}) =>
        '<div class="oa-card" data-oa="'+letter+'" tabindex="0">'+
        '<img src="'+esc(p.img)+'" alt="'+esc(p.n)+'" loading="lazy">'+
        '<div><div class="oa-tag">건축 산책 · '+esc(stops[i].n.replace(/ \(.*\)| · .*/,''))+' → '+esc(next.replace(/ \(.*\)| · .*/,''))+' 가는 길</div>'+
        '<h4><span class="oa-no">'+letter+'</span>'+esc(p.n)+'</h4>'+
        '<div class="oa-a">'+esc(p.j)+' · 설계 '+esc(p.a)+'</div>'+
        '<p>'+esc(p.w)+'</p>'+(p.tp?'<div class="oa-tip">'+esc(p.tp)+'</div>':'')+'</div></div>').join('');
      const hop = card.nextElementSibling && card.nextElementSibling.classList.contains('d2c-hop') ? card.nextElementSibling : card;
      hop.after(wrap);
      list.forEach(x => items.push(x));
    });

    // Nezu Museum is already a stop: add the architecture note to its card.
    const nezu = WALK.find(w => w.n === NEZU[0]);
    const ni = stops.findIndex(s => s.n === NEZU[1]);
    const nc = cardOf(ni);
    if (nezu && nc) {
      const body = nc.querySelector('.day2-card-body, .day2-copy') || nc;
      body.insertAdjacentHTML('beforeend','<div class="oa-nezu"><b>건축 산책 · '+esc(nezu.a)+'</b><br>'+esc(nezu.w)+(nezu.tp?' ('+esc(nezu.tp)+')':'')+'</div>');
    }

    const cards = [...section.querySelectorAll('.oa-card')];
    const pins = new Map();
    let map = null;
    function on(letter, pan) {
      cards.forEach(c => c.classList.toggle('oa-on', c.dataset.oa === letter));
      pins.forEach((m, k) => { m.getElement()?.classList.toggle('oa-pin-on', k === letter); m.setZIndexOffset(k === letter ? 1000 : 0); });
      const m = pins.get(letter);
      if (map && m && pan) { map.setView(m.getLatLng(), Math.max(map.getZoom(), 17)); m.openPopup(); }
    }
    section.addEventListener('itinerary-map-ready', e => {
      map = e.detail;
      items.forEach(({p, letter}) => {
        const icon = L.divIcon({className:'oa-pin', html:letter, iconSize:[24,24], iconAnchor:[12,12]});
        const m = L.marker(p.ll, {icon, title:'건축 '+letter+'. '+p.n}).addTo(map)
          .bindPopup('<b>건축 '+letter+'. '+esc(p.n)+'</b><br>'+esc(p.a));
        m.on('click', () => { on(letter, false); section.querySelector('.oa-card[data-oa="'+letter+'"]')?.scrollIntoView({block:'start'}); });
        pins.set(letter, m);
      });
    });
    section.addEventListener('click', e => {
      const c = e.target.closest('.oa-card'); if (!c) return;
      e.stopPropagation();
      on(c.dataset.oa, true);
      const it = items.find(x => x.letter === c.dataset.oa), panel = section.querySelector('.day2-detail-panel');
      if (!it || !panel) return;
      const p = it.p;
      panel.querySelector('h2').textContent = it.letter+'. '+p.n;
      panel.querySelector('.day2-panel-content').innerHTML =
        '<p class="day2-panel-meta">오모테산도 건축 산책 · 시간 미정</p>'+
        '<p class="jp" lang="en">'+esc(p.j)+'</p>'+
        (p.img?'<figure class="day2-panel-photo"><img src="'+esc(p.img)+'" alt="'+esc(p.n)+'"><figcaption>'+esc(p.n)+'</figcaption></figure>':'')+
        '<section><h3>어떤 건물인가요?</h3><p>'+esc(p.w)+'</p></section>'+
        (window.ARCH_HTML_OR_NOTE ? window.ARCH_HTML_OR_NOTE(p.n) : '')+
        '<section><h3>방문 정보</h3><dl class="day2-facts"><div><dt>설계</dt><dd>'+esc(p.a)+'</dd></div>'+(p.tp?'<div><dt>알아두면 좋아요</dt><dd>'+esc(p.tp)+'</dd></div>':'')+'</dl></section>'+
        '<div class="day2-links"><a href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.j)+(p.id?'&query_place_id='+esc(p.id):'')+'" target="_blank" rel="noopener">구글 지도 ↗</a></div>';
      panel.showModal(); panel.querySelector('.day2-panel-content').scrollTop = 0;
    }, true);
  });
})();
