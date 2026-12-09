// Day 2: after arriving at Ginza, walk past the Ginza buildings from the architecture tour.
// Order only, no times. Pins continue the Day 2 numbering on the same map.
(function () {
  const ORDER = ['샤넬 긴자','미키모토 긴자 2','메종 에르메스','긴자 소니 파크','긴자노보 (옛 도큐플라자 긴자)','루이비통 긴자 나미키','니콜라스 G. 하이에크 센터','긴자 식스','가부키자'];
  const DET = {
    '샤넬 긴자':['2004년에 문을 연 샤넬의 일본 대표 매장입니다. 설계는 미국 건축가 피터 마리노입니다.','외벽은 샤넬 트위드 천의 짜임을 유리 패널과 LED 조명으로 옮긴 것입니다. 낮에는 은은한 망사처럼, 밤에는 움직이는 화면처럼 보입니다.','길 건너편에서 외벽 전체를 올려다보세요. 매장에 들어가지 않아도 건축은 충분히 볼 수 있습니다. 10층 레스토랑은 별도 예약이 필요합니다.'],
    '미키모토 긴자 2':['2005년에 완공된 진주 브랜드 미키모토의 건물입니다. 설계한 이토 도요오는 2013년 건축계 최고 상인 프리츠커상을 받았습니다.','철판 두 장 사이에 콘크리트를 채운 벽이 건물을 지탱합니다. 기둥이 없어서 창을 자유로운 모양으로 뚫을 수 있었습니다.','해 질 무렵 창마다 불이 켜질 때 가장 예쁩니다. 사진은 건물 정면 대각선에서 찍으면 창 모양이 잘 보입니다.'],
    '메종 에르메스':['2001년에 문을 연 에르메스 일본 본점입니다. 설계한 렌초 피아노는 파리의 퐁피두 센터를 함께 설계한 건축가로, 1998년 프리츠커상을 받았습니다.','특수 제작한 유리블록 1만 3천여 장을 겹쳐 외벽을 만들었습니다. 낮에는 부드럽게 빛을 받고, 밤에는 안쪽 조명이 번져 큰 등불처럼 보입니다.','8층 갤러리 르 포럼은 무료이고 전시는 시기마다 바뀝니다. 입구는 건물 옆쪽에 따로 있고 수요일은 쉽니다.'],
    '긴자 소니 파크':['소니빌딩이 있던 자리에 지은 건물입니다. 한동안 낮은 공원으로 쓰다가 지금의 모습으로 다시 열었습니다.','일부러 주변 건물보다 낮게 짓고 빈 공간을 남겨, 전시와 팝업 행사를 하는 열린 마당처럼 만들었습니다. 층마다 높이와 모양이 달라 걸어 올라가는 재미가 있습니다.','전시는 시기마다 바뀌므로 가기 전에 공식 사이트에서 확인하세요. 입장은 무료이고, 옥상에서 잠깐 쉬어 가기 좋습니다.'],
    '긴자노보 (옛 도큐플라자 긴자)':['2016년에 도큐플라자 긴자로 문을 열었고, 지금은 긴자노보라는 이름을 씁니다. 설계는 닛켄설계입니다.','일본 전통 유리공예인 에도 기리코의 잘린 면을 본떠 유리 외벽을 만들었습니다. 빛이 닿는 각도에 따라 반짝임이 달라집니다.','면세 카운터와 식당가가 있어서 걷다가 쉬어 가기에 좋습니다. 입점 매장은 바뀔 수 있으니 공식 안내를 확인하세요.'],
    '루이비통 긴자 나미키':['2021년에 새로 연 루이비통 긴자 매장입니다. 아오키 준과 피터 마리노가 함께 설계했습니다.','진주빛 외벽이 물결처럼 겹쳐 있어서 시간과 날씨에 따라 색이 달라 보입니다. 건물 안에는 카페와 초콜릿 가게도 있습니다.','길 건너편에서 보면 물결 모양이 한눈에 들어옵니다. 아침 햇빛과 흐린 날의 색이 다르니 지나가며 한 번 더 올려다보세요.'],
    '니콜라스 G. 하이에크 센터':['2007년에 완공된 스와치 그룹의 긴자 건물입니다. 설계한 반 시게루는 종이로 만든 임시 건물로 유명하고 2014년 프리츠커상을 받았습니다.','1층부터 위층까지 천장이 높게 뚫려 있고, 오메가와 브레게 같은 브랜드마다 전용 유리 엘리베이터가 매장으로 곧장 올라갑니다. 엘리베이터가 움직이는 모습이 건물의 볼거리입니다.','유리 엘리베이터가 오르내리는 모습을 로비에서 올려다보세요. 매장에 가지 않아도 1층은 둘러볼 수 있습니다.'],
    '긴자 식스':['2017년에 문을 연 긴자 최대 규모 쇼핑몰입니다. 설계는 다니구치 요시오로, 뉴욕 현대미술관 신관을 설계한 건축가입니다.','건물 정면을 긴자의 옛 상점들 폭에 맞춰 나눠서, 큰 건물이 거리의 크기를 해치지 않게 했습니다. 안쪽에는 가운데가 크게 뚫린 공간이 있습니다.','6층 츠타야 서점은 책과 문구를 구경하기 좋고, 옥상 정원은 무료입니다. 쇼핑을 하지 않아도 로비와 옥상 정원만 보고 나올 수 있습니다.'],
    '가부키자':['2013년에 새로 지은 가부키 전용 극장입니다. 설계한 구마 겐고는 오전에 보는 아사쿠사 문화관광센터와 같은 건축가입니다.','옛 극장의 기와지붕 정면을 되살리고, 그 뒤로 29층 업무 타워를 세웠습니다. 전통 건물과 현대 건물을 한 부지에 함께 둔 방식입니다.','건물 앞 계단에서 정면 지붕을 올려다보세요. 한 막만 보는 당일권이 있어서 시간이 맞으면 짧게 관람해도 됩니다.']
  };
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
    '.ga-more{margin-top:8px;font-size:14px}.ga-more summary{cursor:pointer;color:#7a5a12;font-weight:700}.ga-more p{margin:6px 0 0;line-height:1.6}'+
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
        '<p>'+esc(p.w)+'</p>'+(p.tp?'<div class="ga-tip">'+esc(p.tp)+'</div>':'')+
        (DET[p.n]?'<details class="ga-more"><summary>자세히 보기</summary><p>'+DET[p.n].map(esc).join('</p><p>')+'</p></details>':'')+'</div></li>';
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
