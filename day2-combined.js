// Keep the day's map and timed place cards in view together.
(function () {
  function enhance(section, day) {
    const isDay2 = day === 2;
    const prefix = isDay2 ? 'day2-' : 'it-' + day + '-';
    const curation = document.getElementById(prefix + 'curation');
    const timeline = document.getElementById(prefix + 'timeline');
    const mapSection = document.getElementById(prefix + 'map');
    const switcher = section.querySelector('.day2-switch');
    const mapMode = switcher.querySelector('[aria-controls="' + prefix + 'map"]');
    const cards = new Map();
    const pins = new Map();
    let map, active;

    const grid = document.createElement('div');
    grid.className = 'd2c-grid';
    const left = document.createElement('div');
    left.className = 'd2c-left';
    const right = document.createElement('div');
    right.className = 'd2c-right';
    curation.before(grid);
    grid.append(left, right);
    const mapEl = mapSection.querySelector('.it-map, #day2-route-map');
    const routeLinks = mapSection.querySelector('.day2-routes');
    const select = mapSection.querySelector('select');
    const label = mapSection.querySelector('label');
    const mapDetails = document.createElement('details');
    mapDetails.innerHTML = '<summary>지도 장소와 구간별 이동</summary>';
    left.append(mapEl, mapDetails);
    mapDetails.append(label, select, routeLinks);
    const selection = mapSection.querySelector('[aria-live]');
    if(selection) mapDetails.append(selection);
    mapDetails.append(mapSection.querySelector('.day2-map-stops'));
    const timeDetails = document.createElement('details');
    timeDetails.className = 'd2c-timetable';
    timeDetails.innerHTML = '<summary>시간표 한눈에 보기</summary>';
    right.append(timeDetails, curation);
    timeDetails.append(timeline);
    const shopping = section.querySelector('.ginza-shops');
    if(shopping) right.append(shopping);
    switcher.hidden = true;
    timeline.hidden = false;

    curation.querySelectorAll('.day2-card').forEach(card => {
      const index = Number(card.dataset.day2Stop ?? card.dataset.itStop);
      cards.set(index,card);
      const hop = Array.from(card.querySelectorAll('.day2-facts dt')).find(dt=>dt.textContent==='다음 이동');
      const nextText = hop?.nextElementSibling?.textContent ||
        timeline.querySelectorAll('li')[index]?.querySelector('dl div:last-child dd')?.textContent;
      if(nextText && index < D[day-1].s.length-1) {
        const line = document.createElement('div');
        line.className = 'd2c-hop';
        line.textContent = '다음 이동 · ' + nextText;
        card.after(line);
      }
    });

    function activate(index,pan) {
      if(index===active && !pan)return;
      active=index;
      cards.forEach((card,i)=>card.classList.toggle('d2c-on',i===index));
      pins.forEach((marker,i)=>{
        marker.getElement()?.classList.toggle('d2c-pin-on',i===index);
        marker.setZIndexOffset(i===index?1000:0);
      });
      const marker=pins.get(index);
      if(!marker)return;
      if(pan) {
        map.setView(marker.getLatLng(),Math.max(map.getZoom(),15));
        marker.openPopup();
      } else if(!map.getBounds().contains(marker.getLatLng())) {
        map.panTo(marker.getLatLng(),{animate:false});
      }
    }
    function showCard(index) {
      const card=cards.get(index);
      if(!card)return;
      timeDetails.open=false;
      activate(index,false);
      card.focus({preventScroll:true});
      card.scrollIntoView({block:'start',behavior:'instant'});
    }
    section.addEventListener('itinerary-map-ready',event=>{
      map=event.detail;
      map.eachLayer(marker=>{
        const index=marker.options?.itineraryIndex;
        if(index===undefined)return;
        const card=cards.get(index);
        if(!card)return;
        pins.set(index,marker);
        const badge=document.createElement('button');
        badge.type='button';
        badge.className='d2c-no';
        badge.textContent=String(marker.options.icon.options.html);
        badge.setAttribute('aria-label','지도에서 '+badge.textContent+'번 '+D[day-1].s[index].n+' 보기');
        badge.addEventListener('click',e=>{e.stopPropagation();activate(index,true);});
        card.querySelector('.day2-card-head').prepend(badge);
        marker.on('click',()=>showCard(index));
      });
    });
    timeline.addEventListener('click',event=>{
      const button=event.target.closest('[data-day2-card],[data-it-card]');
      if(!button)return;
      event.stopPropagation();
      showCard(Number(button.dataset.day2Card ?? button.dataset.itCard));
    });
    let frame=0;
    function track(){
      frame=0;
      if(!map || !section.classList.contains('on'))return;
      const top=window.innerWidth<=900?left.getBoundingClientRect().bottom+20:125;
      const visible=Array.from(cards.entries()).find(([,card])=>{
        const box=card.getBoundingClientRect();
        return box.bottom>top && box.top<window.innerHeight;
      });
      if(visible)activate(visible[0],false);
    }
    window.addEventListener('scroll',()=>{
      if(!frame && section.classList.contains('on'))frame=requestAnimationFrame(track);
    },{passive:true});
    function sync(){
      if(!section.classList.contains('on'))return;
      if(!map)mapMode.click();
      curation.hidden=false;
      timeline.hidden=false;
      mapSection.hidden=true;
      map?.invalidateSize();
    }
    window.addEventListener('hashchange',()=>requestAnimationFrame(sync));
    requestAnimationFrame(sync);
  }
  document.addEventListener('DOMContentLoaded',()=>{
    [1,2,3,4].forEach(day=>enhance(document.getElementById('v-day'+day),day));
  });
})();
