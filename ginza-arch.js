// Day 2: after arriving at Ginza, walk past the Ginza buildings from the architecture tour.
// Order only, no times. Pins continue the Day 2 numbering on the same map.
(function () {
  const ORDER = ['샤넬 긴자','미키모토 긴자 2','메종 에르메스','긴자 소니 파크','긴자노보 (옛 도큐플라자 긴자)','루이비통 긴자 나미키','니콜라스 G. 하이에크 센터','긴자 식스','가부키자'];
  const START = {n:'긴자역 (긴자선)', ll:[35.67168,139.76497]};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const meters = (a,b) => {
    const r=6371000, p=Math.PI/180, dl=(b[0]-a[0])*p, dg=(b[1]-a[1])*p;
    const h=Math.sin(dl/2)**2+Math.cos(a[0]*p)*Math.cos(b[0]*p)*Math.sin(dg/2)**2;
    return 2*r*Math.asin(Math.sqrt(h));
  };
  // Straight-line distance x1.3 for streets, 75 m per minute for an easy pace.
  const walk = (a,b) => { const m=meters(a,b)*1.3; return {m:Math.round(m/10)*10, min:Math.max(1,Math.round(m/75))}; };

  document.head.insertAdjacentHTML('beforeend','<style>'+
    '.ga-sec{margin:34px 0 10px}.ga-sec h2{font-size:24px;margin:0 0 6px}.ga-sec>p{margin:0 0 14px;color:var(--soft);font-size:15px;line-height:1.6}'+
    '.ga-list{list-style:none;margin:0;padding:0}'+
    '.ga-item{display:grid;grid-template-columns:120px minmax(0,1fr);gap:14px;align-items:start;padding:12px;border:1px solid var(--rule,#e4e7ea);border-left:4px solid transparent;border-radius:12px;background:var(--card,#fff);cursor:pointer;scroll-margin-top:130px}'+
    '.ga-item.ga-on{border-left-color:#7a5a12;box-shadow:0 4px 18px #7a5a1222}'+
    '.ga-item img{width:120px;height:90px;object-fit:cover;border-radius:8px;display:block}'+
    '.ga-item h3{margin:0;font-size:18px;display:flex;align-items:center;gap:8px}.ga-item .ga-a{font-size:13px;color:var(--soft);margin:2px 0 6px}'+
    '.ga-item p{margin:0;font-size:14px;line-height:1.55}.ga-item .ga-tip{margin-top:6px;font-size:13px;color:#7a5a12}'+
    '.ga-no{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#7a5a12;color:#fff;font-weight:900;font-size:13px;flex:none}'+
    '.ga-hop{margin:0 0 0 18px;padding:8px 0 8px 18px;border-left:2px dashed #7a5a1266;font-size:13px;color:var(--soft)}'+
    '.ga-pin{display:grid;place-items:center;border:2px solid #fff;border-radius:50%;background:#7a5a12;color:#fff;font-weight:800;font-size:12px;box-shadow:0 1px 4px #0005}'+
    '.ga-pin.ga-pin-on{background:#111;box-shadow:0 0 0 4px #7a5a1266,0 2px 6px #0006}'+
    '@media(max-width:600px){.ga-item{grid-template-columns:88px minmax(0,1fr)}.ga-item img{width:88px;height:70px}}'+
    '</style>');

  document.addEventListener('DOMContentLoaded', () => {
    const section = document.getElementById('v-day2');
    if (!section || typeof WALK === 'undefined') return;
    const places = ORDER.map(n => WALK.find(w => w.n === n)).filter(Boolean);
    const first = D[1].s.length + 1;
    const no = i => first + i;

    let prev = START.ll;
    const items = places.map((p, i) => {
      const leg = walk(prev, p.ll); prev = p.ll;
      const from = i === 0 ? START.n : places[i-1].n.replace(/ \(.*\)/,'');
      return '<li class="ga-hop">'+esc(from)+' → 도보 약 '+leg.min+'분 (약 '+leg.m+'m)</li>'+
        '<li class="ga-item" data-ga="'+i+'" tabindex="0">'+
        '<img src="'+esc(p.img)+'" alt="'+esc(p.n)+'" loading="lazy">'+
        '<div><h3><span class="ga-no">'+no(i)+'</span>'+esc(p.n)+'</h3>'+
        '<div class="ga-a">'+esc(p.j)+' · 설계 '+esc(p.a)+'</div>'+
        '<p>'+esc(p.w)+'</p>'+(p.tp?'<div class="ga-tip">'+esc(p.tp)+'</div>':'')+'</div></li>';
    }).join('');
    const total = places.reduce((sum, p, i) => sum + walk(i ? places[i-1].ll : START.ll, p.ll).m, 0);
    const route = 'https://www.google.com/maps/dir/?api=1&travelmode=walking&origin='+START.ll.join(',')+
      '&destination='+places[places.length-1].ll.join(',')+
      '&waypoints='+places.slice(0,-1).map(p=>p.ll.join(',')).join('%7C');

    const sec = document.createElement('section');
    sec.className = 'ga-sec day2-phase';
    sec.id = 'ga-ginza';
    sec.innerHTML = '<h2>긴자 건축 산책 · 걷는 순서</h2>'+
      '<p>긴자역에 내려 북쪽 3·2초메에서 시작해 남쪽으로 내려오다 가부키자에서 끝나는 순서입니다. 시간은 정하지 않았으니 쇼핑하면서 지나가는 길에 보세요. 전체 약 '+(Math.round(total/100)/10)+'km. 도보 시간은 직선거리로 계산한 대략치입니다.</p>'+
      '<div class="day2-links"><a href="'+route+'" target="_blank" rel="noopener">구글 지도로 걷는 순서 보기 ↗</a></div>'+
      '<ol class="ga-list">'+items+'</ol>';
    const shopping = section.querySelector('.ginza-shops');
    if (shopping) shopping.after(sec); else section.querySelector('.d2c-right, .day2-main')?.append(sec);

    const cards = [...sec.querySelectorAll('.ga-item')];
    const pins = [];
    let map = null;
    function on(i, pan) {
      cards.forEach((c,k)=>c.classList.toggle('ga-on', k===i));
      pins.forEach((m,k)=>m.getElement()?.classList.toggle('ga-pin-on', k===i));
      if (map && pins[i]) {
        pins[i].setZIndexOffset(1000);
        if (pan) { map.setView(pins[i].getLatLng(), Math.max(map.getZoom(), 17)); pins[i].openPopup(); }
      }
    }
    section.addEventListener('itinerary-map-ready', e => {
      map = e.detail;
      L.polyline([START.ll, ...places.map(p=>p.ll)], {color:'#7a5a12', weight:3, opacity:.7, dashArray:'4 7'}).addTo(map);
      places.forEach((p, i) => {
        const icon = L.divIcon({className:'ga-pin', html:String(no(i)), iconSize:[26,26]});
        const m = L.marker(p.ll, {icon, title:no(i)+'. '+p.n}).addTo(map)
          .bindPopup('<b>'+no(i)+'. '+esc(p.n)+'</b><br>'+esc(p.a));
        m.on('click', () => { on(i, false); cards[i].scrollIntoView({block:'start'}); });
        pins.push(m);
      });
    });
    sec.addEventListener('click', e => {
      const c = e.target.closest('.ga-item'); if (!c || e.target.closest('a')) return;
      on(Number(c.dataset.ga), true);
    });
    // While scrolling through this section, follow the item at the top on the map.
    window.addEventListener('scroll', () => {
      if (!map || !section.classList.contains('on')) return;
      const r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight * 0.6) { cards.forEach(c=>c.classList.remove('ga-on')); return; }
      const top = window.innerWidth <= 900 ? (section.querySelector('#day2-route-map')?.getBoundingClientRect().bottom || 0) + 20 : 125;
      const i = cards.findIndex(c => c.getBoundingClientRect().bottom > top);
      if (i >= 0 && !cards[i].classList.contains('ga-on')) {
        on(i, false);
        const ll = pins[i]?.getLatLng();
        if (ll && (map.getZoom() < 15 || !map.getBounds().pad(-0.15).contains(ll))) map.flyTo(ll, 16, {duration:.5});
      }
    }, {passive:true});
  });
})();
