// Day 2 afternoon: Ginza free shopping as one walking route (order only, no times).
// Replaces the old two-column shop list. Teal "S" pins on the Day 2 map.
(function () {
  const START = {n:'긴자역 (긴자선)', ll:[35.67168,139.76497]};
  // h = Friday opening hours from Google Maps (check again on the day).
  const SHOPS = [
    {n:'무인양품 긴자', j:'MUJI Ginza', k:'가기로 한 곳', ll:[35.673214,139.7653677], id:'ChIJfc-uOKqLGGAR-bVyIUWjtQo', h:'11:00–21:00',
     w:'생활용품·식품·가구·옷까지 있는 세계 플래그십입니다. 1층 베이커리와 식품 코너부터 보면 가볍게 시작하기 좋습니다.', tp:'6층 아틀리에 무지에서는 전시도 볼 수 있어요', url:'https://shop.muji.com/jp/ginza/en/'},
    {n:'마로니에게이트 긴자 2 (유니클로 도쿄·GU·다이소)', j:'UNIQLO TOKYO', k:'가기로 한 곳', ll:[35.673763,139.7651281], id:'ChIJ4USUrOWLGGARi1DaZsGw4Ts', h:'11:00–21:00',
     w:'무인양품 바로 옆 건물입니다. 1~4층 유니클로 도쿄, 5층 GU, 6층 다이소가 한 건물에 모여 있어 한 번에 둘러보기 좋습니다.', tp:'6층 다이소는 규모가 큰 편이에요', url:'https://www.marronniergate.com/shop/index/232'},
    {n:'긴자 로프트', j:'Ginza Loft', k:'취향 따라', ll:[35.6741115,139.766261], id:'ChIJqdKZXOSLGGARTJzuDTGhPjI', h:'11:00–21:00',
     w:'문구·화장품·생활잡화·여행용품을 한꺼번에 보는 잡화점입니다. 가볍고 값이 부담 없는 선물 고르기에 좋습니다.'},
    {n:'긴자 이토야', j:'Ginza Itoya', k:'취향 따라', ll:[35.6731273,139.7672138], id:'ChIJKQAKAOSLGGARwGhpOXWgfYo', h:'10:00–20:00',
     w:'12층 규모의 문구 전문점입니다. 일본 종이·편지지·엽서와 만년필을 볼 수 있고 층마다 테마가 다릅니다.', tp:'본관과 별관이 나뉘어 있어요', url:'https://www.ito-ya.co.jp/store/ginza/ginza/index.html'},
    {n:'마쓰야 긴자', j:'Matsuya Ginza', k:'취향 따라', ll:[35.6720816,139.7666576], id:'ChIJ5UsboeaLGGARV2ODxt0ic1I', h:'11:00–20:00',
     w:'긴자의 오래된 백화점입니다. 지하 식품 매장이 볼 만하고, 8층 테라스에서 사 온 음식을 먹으며 쉴 수 있습니다.'},
    {n:'긴자 미쓰코시', j:'Mitsukoshi Ginza', k:'취향 따라', ll:[35.6712864,139.7657382], id:'ChIJX9MhjuaLGGARvoMvduRK-5E', h:'10:00–20:00',
     w:'긴자 4초메 교차로의 대표 백화점입니다. 지하 2~3층 식품 매장에서 과자·도시락·디저트 선물을 고르기 좋습니다.', tp:'9층 식당가도 있어요'},
    {n:'와코 · 기무라야 총본점', j:'Ginza Wako / Kimuraya', k:'구경만', ll:[35.671735,139.7650442], id:'ChIJnZsHf-aLGGARad4SY5hAv2U', h:'와코 11:00–19:00 · 기무라야 10:00–20:00',
     w:'시계탑이 있는 4초메 교차로의 상징입니다. 와코는 시계·보석 매장이라 건물 외관과 쇼윈도를 구경하기만 해도 좋습니다. 옆 기무라야는 팥빵(안빵)이 시작된 빵집입니다.', tp:'기무라야는 오후에 줄이 길어질 수 있어요', url:'https://www.seiko.co.jp/seiko_house_ginza/'},
    {n:'오니츠카타이거 긴자 옐로 콘셉트 스토어', j:'Onitsuka Tiger Yellow Concept Store', k:'취향 따라', ll:[35.6715318,139.7643241], id:'ChIJY66tmGyLGGARs7Gkr0o8518', h:'11:00–20:00',
     w:'노란 외벽의 콘셉트 매장입니다. 일반 매장에 없는 컬렉션과 한정 모델을 위주로 팝니다.', tp:'매장이 좁은 편이에요', url:'https://www.onitsukatiger.com/jp/en-gl/brand/yellow-collection/store'},
    {n:'규쿄도', j:'Kyukyodo', k:'취향 따라', ll:[35.6710891,139.7646112], id:'ChIJ_bJzcOaLGGARRuKxKriDhUs', h:'11:00–19:00',
     w:'1663년에 시작한 향과 일본 종이 전문점입니다. 엽서·편지지·붓·향을 살 수 있어 가볍고 일본다운 선물을 찾기 좋습니다.', tp:'19시에 닫으니 앞쪽 순서에 들르세요'},
    {n:'유니클로 긴자 플래그십', j:'UNIQLO Ginza', k:'취향 따라', ll:[35.6702448,139.7634686], id:'ChIJb9MHbuaLGGAR0xi-noU25UU', h:'11:00–21:00',
     w:'12층 규모의 유니클로 최대급 매장입니다. 아래층은 여성복, 위층은 남성복 중심이고 12층에 카페가 있습니다. 앞에서 본 마로니에게이트와 같은 브랜드라 한 곳만 가도 됩니다.'},
    {n:'도버 스트리트 마켓 긴자', j:'Dover Street Market Ginza', k:'취향 따라', ll:[35.6704316,139.763143], id:'ChIJCyrxGuaLGGARJWVsJlwEERU', h:'11:00–20:00',
     w:'꼼데가르송 계열의 편집 매장입니다. 여러 층에 디자이너 브랜드가 모여 있고 인테리어 자체가 볼거리입니다.', tp:'촬영이 금지된 곳이 있어요'},
    {n:'긴자 나쓰노 (젓가락)', j:'Ginza Natsuno', k:'취향 따라', ll:[35.6707212,139.7630356], id:'ChIJQz-yBuaLGGARmbzImywP0qk', h:'10:30–19:30',
     w:'젓가락 전문점입니다. 가격대가 넓고 이름을 새겨 주는 서비스가 있어 기념품으로 좋습니다.', tp:'각인은 시간이 걸릴 수 있어요'},
    {n:'긴자 식스 · 긴자 츠타야 서점', j:'GINZA SIX / GINZA TSUTAYA BOOKS', k:'구경만', ll:[35.66977,139.76418], id:'ChIJH6YwSOaLGGAR_LGfsNivcXE', h:'츠타야 10:30–21:00 · 층별 영업시간은 다름',
     w:'긴자 최대 쇼핑몰입니다. 6층 츠타야 서점은 책과 전시를 함께 보는 서점이라 구경만 해도 좋고, 옥상 정원은 무료입니다.', tp:'건축 산책 17번과 같은 건물이에요'},
    {n:'시세이도 파라 긴자 (살롱 드 카페)', j:'Shiseido Parlour', k:'쉬어 가기', ll:[35.6685624,139.7618816], id:'ChIJu8gHW7GLGGAR_48neC0uQdg', h:'11:00–21:00',
     w:'1902년에 소다 가게로 시작한 시세이도의 카페입니다. 3층 카페에서 제철 과일 파르페를 먹기 좋고, 1층에서는 쿠키 같은 선물을 팝니다.', tp:'예약이 안 되어 대기할 수 있어요', url:'https://parlour.shiseido.co.jp/shoplist/ginzashop/'},
    {n:'하쿠힌칸 토이파크', j:'Hakuhinkan Toy Park', k:'구경만', ll:[35.6677914,139.7611249], id:'ChIJ3YrfXuiLGGARBY7VHh2WK9g', h:'11:00–20:00',
     w:'긴자 중앙대로의 장난감 가게입니다. 4층 규모로 캐릭터·완구·기념품이 많아 어른이 구경해도 재미있습니다.'},
    {n:'돈키호테 긴자 본관', j:'Don Quijote Ginza Honkan', k:'마지막에', ll:[35.667122,139.7618936], id:'ChIJE1wGD-iLGGARyisyYKXJcV8', h:'24시간',
     w:'과자·화장품·잡화·가방까지 파는 잡화 할인점입니다. 24시간 열려 있어서 다른 매장이 닫은 뒤 마지막에 선물을 채우기 좋습니다.'}
  ];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const meters = (a,b) => {
    const r=6371000, p=Math.PI/180, dl=(b[0]-a[0])*p, dg=(b[1]-a[1])*p;
    const h=Math.sin(dl/2)**2+Math.cos(a[0]*p)*Math.cos(b[0]*p)*Math.sin(dg/2)**2;
    return 2*r*Math.asin(Math.sqrt(h));
  };
  const walk = (a,b) => { const m=meters(a,b)*1.3; return {m:Math.round(m/10)*10, min:Math.max(1,Math.round(m/75))}; };
  const gmap = s => 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.j)+'&query_place_id='+s.id;
  const tagColor = {'가기로 한 곳':'#a70024','취향 따라':'#0f6b66','구경만':'#6b5b2a','쉬어 가기':'#8a4b13','마지막에':'#334155'};

  document.head.insertAdjacentHTML('beforeend','<style>'+
    '.gs-list{list-style:none;margin:14px 0 0;padding:0}'+
    '.gs-item{display:grid;grid-template-columns:34px minmax(0,1fr);gap:12px;padding:12px 14px;border:1px solid var(--rule,#e4e7ea);border-left:4px solid transparent;border-radius:12px;background:var(--card,#fff);cursor:pointer;scroll-margin-top:130px}'+
    '.gs-item.gs-on{border-left-color:#0f6b66;box-shadow:0 4px 18px #0f6b6622}'+
    '.gs-no{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#0f6b66;color:#fff;font-weight:800;font-size:12px}'+
    '.gs-item h3{margin:0;font-size:17px;line-height:1.35}.gs-item .gs-j{margin:2px 0 4px;font-size:13px;color:var(--soft)}'+
    '.gs-tag{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:99px;color:#fff;font-size:11px;font-weight:700;vertical-align:2px}'+
    '.gs-item p{margin:0;font-size:14px;line-height:1.55}.gs-item .gs-h{margin-top:4px;font-size:13px;font-weight:700;color:#0f6b66}'+
    '.gs-item .gs-tip{margin-top:4px;font-size:13px;color:#7a5a12}.gs-links{margin-top:6px;display:flex;gap:12px;flex-wrap:wrap;font-size:13px}'+
    '.gs-hop{margin:0 0 0 18px;padding:7px 0 7px 18px;border-left:2px dashed #0f6b6666;font-size:13px;color:var(--soft)}'+
    '.gs-pin{display:grid;place-items:center;border:2px solid #fff;border-radius:50%;background:#0f6b66;color:#fff;font-weight:800;font-size:11px;box-shadow:0 1px 4px #0005}'+
    '.gs-pin.gs-pin-on{background:#111;box-shadow:0 0 0 4px #0f6b6666,0 2px 6px #0006}'+
    '</style>');

  document.addEventListener('DOMContentLoaded', () => {
    const section = document.getElementById('v-day2');
    const old = section && section.querySelector('.ginza-shops');
    if (!old) return;
    let prev = START.ll, total = 0;
    const items = SHOPS.map((s, i) => {
      const leg = walk(prev, s.ll); prev = s.ll; total += leg.m;
      const from = i === 0 ? START.n : SHOPS[i-1].n.replace(/ [·(].*$/,'');
      return '<li class="gs-hop">'+esc(from)+' → 도보 약 '+leg.min+'분 (약 '+leg.m+'m)</li>'+
        '<li class="gs-item" data-gs="'+i+'" tabindex="0"><span class="gs-no">S'+(i+1)+'</span><div>'+
        '<h3>'+esc(s.n)+'<span class="gs-tag" style="background:'+tagColor[s.k]+'">'+esc(s.k)+'</span></h3>'+
        '<div class="gs-j">'+esc(s.j)+'</div><p>'+esc(s.w)+'</p>'+
        '<div class="gs-h">금요일 '+esc(s.h)+'</div>'+(s.tp?'<div class="gs-tip">'+esc(s.tp)+'</div>':'')+
        '<div class="gs-links">'+(s.url?'<a href="'+esc(s.url)+'" target="_blank" rel="noopener">공식 안내 ↗</a>':'')+
        '<a href="'+esc(gmap(s))+'" target="_blank" rel="noopener">구글 지도 ↗</a></div></div></li>';
    }).join('');
    const route = 'https://www.google.com/maps/dir/?api=1&travelmode=walking&origin='+START.ll.join(',')+
      '&destination='+SHOPS[SHOPS.length-1].ll.join(',')+'&waypoints='+SHOPS.slice(0,-1).map(s=>s.ll.join(',')).join('%7C');
    old.innerHTML = '<h2>오후 · 긴자 자유 쇼핑 · 걷는 순서</h2>'+
      '<p>아사쿠사에서 긴자선을 타면 약 17분 만에 긴자역입니다. 들를 만한 곳을 걷는 순서대로 모두 넣었으니 당일에 가고 싶은 곳만 고르세요. 시간은 정하지 않았고, 건너뛰어도 길이 이어집니다. 전체 약 '+(Math.round(total/100)/10)+'km이고 도보 시간은 직선거리 기준 대략치입니다.</p>'+
      '<p><b>시간 주의:</b> 대부분 19~21시에 닫습니다. 와코·규쿄도는 19시, 나쓰노는 19시 30분에 닫으니 가려면 앞쪽에서 들르세요. 돈키호테만 24시간입니다. 영업시간은 구글 지도 기준이라 당일에 한 번 더 확인하세요.</p>'+
      '<div class="day2-links"><a href="'+route+'" target="_blank" rel="noopener">구글 지도로 쇼핑 순서 보기 ↗</a></div>'+
      '<ol class="gs-list">'+items+'</ol>';

    const cards = [...old.querySelectorAll('.gs-item')];
    const pins = []; let map = null;
    function on(i, pan) {
      cards.forEach((c,k)=>c.classList.toggle('gs-on', k===i));
      pins.forEach((m,k)=>m.getElement()?.classList.toggle('gs-pin-on', k===i));
      if (map && pins[i]) { pins[i].setZIndexOffset(1000); if (pan) { map.setView(pins[i].getLatLng(), Math.max(map.getZoom(), 17)); pins[i].openPopup(); } }
    }
    section.addEventListener('itinerary-map-ready', e => {
      map = e.detail;
      L.polyline([START.ll, ...SHOPS.map(s=>s.ll)], {color:'#0f6b66', weight:3, opacity:.6, dashArray:'2 7'}).addTo(map);
      SHOPS.forEach((s, i) => {
        const icon = L.divIcon({className:'gs-pin', html:'S'+(i+1), iconSize:[28,28]});
        const m = L.marker(s.ll, {icon, title:'S'+(i+1)+'. '+s.n}).addTo(map).bindPopup('<b>S'+(i+1)+'. '+esc(s.n)+'</b><br>'+esc(s.k));
        m.on('click', () => { on(i, false); cards[i].scrollIntoView({block:'start'}); });
        pins.push(m);
      });
    });
    old.addEventListener('click', e => {
      const c = e.target.closest('.gs-item'); if (!c || e.target.closest('a')) return;
      on(Number(c.dataset.gs), true);
    });
    window.addEventListener('scroll', () => {
      if (!map || !section.classList.contains('on')) return;
      const r = old.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight * 0.6) { cards.forEach(c=>c.classList.remove('gs-on')); return; }
      const top = window.innerWidth <= 900 ? (section.querySelector('#day2-route-map')?.getBoundingClientRect().bottom || 0) + 20 : 125;
      const i = cards.findIndex(c => c.getBoundingClientRect().bottom > top);
      if (i >= 0 && !cards[i].classList.contains('gs-on')) {
        on(i, false);
        const ll = pins[i]?.getLatLng();
        if (ll && (map.getZoom() < 15 || !map.getBounds().pad(-0.15).contains(ll))) map.flyTo(ll, 16, {duration:.5});
      }
    }, {passive:true});
  });
})();
