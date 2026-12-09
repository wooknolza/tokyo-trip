// Day 2 combined view (2026-12-09): map, timetable and curation cards on one screen.
// Loaded before app.js so it can capture the Day 2 Leaflet map when app.js creates it.
(()=>{
  let routeMap=null;
  if(window.L&&L.map){
    const makeMap=L.map;
    L.map=function(el,options){
      const m=makeMap.call(this,el,options);
      if(el&&el.id==='day2-route-map')routeMap=m;
      return m;
    };
  }

  document.head.insertAdjacentHTML('beforeend','<style>'+
    '.d2c-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:28px;align-items:start;margin-top:22px}'+
    '.d2c-left{position:sticky;top:80px}'+
    '.d2c-left #day2-route-map{height:calc(100vh - 150px);min-height:420px;margin-top:8px}'+
    '.d2c-left .day2-routes{margin:0;gap:6px}.d2c-left .day2-routes a{font-size:13px}'+
    '.d2c-hint{margin:8px 0 0;font-size:13px;color:var(--soft)}'+
    '.d2c-right .day2-phase{margin:0 0 26px}.d2c-right .day2-phase h2{font-size:24px;position:sticky;top:64px;z-index:2;background:var(--bg,#fff);padding:8px 0;margin:0 0 8px}'+
    '.d2c-right .day2-cards{grid-template-columns:minmax(0,1fr);gap:0}'+
    '.d2c-right .day2-card{border-left:4px solid transparent;transition:border-color .2s,box-shadow .2s;scroll-margin-top:130px}'+
    '.d2c-right .day2-card.d2c-on{border-left-color:#a70024;box-shadow:0 4px 18px #a7002422}'+
    '.d2c-no{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#a70024;color:#fff;font-weight:900;font-size:14px;border:0;cursor:pointer;margin-right:8px;flex:none}'+
    '.d2c-hop{margin:0 0 0 18px;padding:10px 0 10px 18px;border-left:2px dashed #a7002466;font-size:14px;color:var(--soft);line-height:1.5}'+
    '.d2c-hop b{color:#82001c}'+
    '.day2-route-pin.d2c-pin-on{background:#111!important;box-shadow:0 0 0 4px #a7002466,0 2px 6px #0006;width:34px!important;height:34px!important;margin-left:-17px!important;margin-top:-17px!important;font-size:16px}'+
    '@media(max-width:900px){.d2c-grid{grid-template-columns:minmax(0,1fr);gap:12px}.d2c-left{top:96px;z-index:5;background:var(--bg,#fff);padding-bottom:6px}'+
    '.d2c-left #day2-route-map{height:34vh;min-height:220px}.d2c-left .day2-routes,.d2c-hint{display:none}.d2c-right .day2-phase h2{position:static}'+
    '.d2c-right .day2-card{scroll-margin-top:calc(96px + 34vh + 30px)}}'+
    '</style>');

  function build(){
    const section=document.getElementById('v-day2');
    if(!section||section.dataset.d2c)return;
    section.dataset.d2c='1';
    const stops=D[1].s;
    const curation=section.querySelector('#day2-curation');
    const mapSection=section.querySelector('#day2-map');
    const timeline=section.querySelector('#day2-timeline');
    const mapEl=section.querySelector('#day2-route-map');
    const routes=mapSection.querySelector('.day2-routes');
    const modeButton=section.querySelector('[data-day2-mode=map]');
    section.querySelector('.day2-switch').hidden=true;

    const grid=document.createElement('div');grid.className='d2c-grid';
    const left=document.createElement('div');left.className='d2c-left';
    const right=document.createElement('div');right.className='d2c-right';
    curation.before(grid);
    left.append(routes,mapEl);
    left.insertAdjacentHTML('beforeend','<p class="d2c-hint">오른쪽 목록을 스크롤하면 지금 보고 있는 장소의 번호가 지도에서 강조됩니다. 번호를 누르면 그 장소로 이동해요.</p>');
    right.append(curation);
    grid.append(left,right);

    // Number badge on every card, and the move to the next stop between cards.
    const cards=[...curation.querySelectorAll('.day2-card')];
    cards.forEach(card=>{
      const i=Number(card.dataset.day2Stop),stop=stops[i];
      const head=card.querySelector('.day2-card-head');
      head.style.display='flex';head.style.alignItems='center';
      head.insertAdjacentHTML('afterbegin','<button type="button" class="d2c-no" data-d2c-pin="'+i+'" aria-label="지도에서 '+stop.k+'번 보기">'+stop.k+'</button>');
      const transfer=DAY2_DETAILS[stop.t].transfer;
      if(transfer&&i<stops.length-1)card.insertAdjacentHTML('afterend','<div class="d2c-hop"><b>↓ 이동</b> · '+String(transfer).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])+'</div>');
    });

    let pins=new Map(),active=-1,ready=false;
    function setActive(i,pan){
      if(i===active&&!pan)return;
      active=i;
      cards.forEach(c=>c.classList.toggle('d2c-on',Number(c.dataset.day2Stop)===i));
      pins.forEach((m,k)=>{const el=m.getElement();if(el)el.classList.toggle('d2c-pin-on',k===i);m.setZIndexOffset(k===i?1000:0);});
      const m=pins.get(i);
      if(m&&routeMap){
        if(pan)routeMap.setView(m.getLatLng(),Math.max(routeMap.getZoom(),16));
        else if(routeMap.getZoom()<15||!routeMap.getBounds().pad(-0.15).contains(m.getLatLng()))routeMap.flyTo(m.getLatLng(),Math.max(routeMap.getZoom(),16),{duration:0.6});
      }
    }
    function startMap(){
      if(ready)return;
      if(!section.classList.contains('on'))return;
      modeButton.click();               // app.js creates the map
      curation.hidden=false;mapSection.hidden=true;timeline.hidden=true;
      if(!routeMap)return;
      ready=true;
      routeMap.eachLayer(layer=>{
        const icon=layer.options&&layer.options.icon;
        if(icon&&icon.options.className==='day2-route-pin'){
          const i=Number(icon.options.html)-1;pins.set(i,layer);
          layer.on('click',()=>{const c=cards.find(x=>Number(x.dataset.day2Stop)===i);setActive(i,false);if(c)c.scrollIntoView({behavior:'smooth',block:'start'});});
        }
      });
      routeMap.invalidateSize();
      setActive(0,false);
    }
    // Clicking a number badge shows that stop on the map.
    section.addEventListener('click',e=>{
      const b=e.target.closest('[data-d2c-pin]');if(!b)return;
      e.stopPropagation();startMap();setActive(Number(b.dataset.d2cPin),true);
      const m=pins.get(Number(b.dataset.d2cPin));if(m)m.openPopup();
    },true);
    // Highlight the card nearest the top of the list as you scroll.
    function track(){
      if(!ready||!section.classList.contains('on'))return;
      const top=(window.innerWidth<=900?left.getBoundingClientRect().bottom:110)+60;
      const seen=cards.find(c=>c.getBoundingClientRect().bottom>top);
      if(seen)setActive(Number(seen.dataset.day2Stop),false);
    }
    window.addEventListener('scroll',track,{passive:true});
    window.addEventListener('hashchange',()=>setTimeout(()=>{startMap();if(routeMap)routeMap.invalidateSize();},50));
    setTimeout(startMap,50);
  }
  document.addEventListener('DOMContentLoaded',build);
})();
