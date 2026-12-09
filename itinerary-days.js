// Shared itinerary views for the arrival, city walk and departure days.
function createItineraryViews({days, escape, themeIntro, storyHTML, external, renderTimetable}) {
  const e = escape;
  const plans = {
    1: {hero:'나리타공항 도착', groups:[
      ['나리타에서 시바코엔으로', p=>!p.optional && p.t<'14:40'],
      ['긴자식스 점심과 키치조지 예약', p=>!p.optional],
      ['여유가 있을 때 들를 곳', ()=>true]
    ], anchors:['나리타공항 도착','긴자식스 · 점심과 실내 쇼핑','클리닉 방문']},
    3: {hero:'하라주쿠 · 오모카도와 하라카도', groups:[
      ['오전 · 시바 공원 산책과 아오야마', p=>p.t<'11:05'],
      ['오모테산도 돈카츠 점심과 큰길 쇼핑', p=>p.t<'13:41'],
      ['다케시타도리·메이지 신궁에서 시부야로', p=>p.t<'17:00'],
      ['아자부다이와 롯폰기의 밤', ()=>true]
    ], anchors:['시바 공원 · 조조지와 도쿄타워','tonkatsu.jp · 점심','다케시타도리','메이지 신궁','5 CROSSTIES COFFEE · 스크램블 촬영','아자부다이 힐즈','롯폰기 힐즈 · 게야키자카']},
    4: {hero:'츠키지 장외시장', groups:[
      ['츠키지에서 아침, 숙소에서 짐 찾기', p=>p.t<'10:30'],
      ['나리타로 이동해 인천으로', ()=>true]
    ], anchors:['츠키지 장외시장','나리타공항 도착 · 출국 준비','파라타항공 WE0504 출발']}
  };
  const endTimes = {
    1: {
      '11:20':'12:30', '12:30':'14:00', '14:00':'14:20', '14:20':'14:40', '14:40':'16:45',
      '16:45':'17:45', '18:00':'진료 종료'
    },
    3: {},
    4: {'07:30':'08:30', '10:00':'10:30', '10:30':'12:05', '12:05':'15:05', '15:05':'18:00'}
  };

  function scheduleRange(stop, dayNumber) {
    const end = stop.end || endTimes[dayNumber][stop.t];
    if (end) return stop.t + '–' + end;
    if (stop.n === '인천국제공항 도착') return stop.t + ' 도착';
    if (stop.n === '진료 후 시바코엔 숙소 복귀') return '진료 후–숙소 도착';
    if (stop.n === '컨디션에 맞춰 저녁') return '진료 후–식사 종료';
    return stop.t === '선택' ? '시간 미정' : stop.t;
  }

  const modes = [['curation','큐레이션'],['timeline','시간표'],['map','지도']];
  const directions = (from,to,mode='transit',via=[])=>'https://www.google.com/maps/dir/?'+new URLSearchParams({api:'1',origin:from,destination:to,travelmode:mode,...(via.length?{waypoints:via.join('|')}:{})});
  const transfers = {
    1:[['나리타 → 시바코엔역','Narita International Airport','Shibakoen Station'],['시바코엔역 → 긴자식스','Shibakoen Station','GINZA SIX'],['긴자식스 → 키치조지','GINZA SIX','Kichijoji Station']],
    3:[
      ['시바코엔역 → 조조지','Shibakoen Station','Zojoji Temple','walking'],
      ['조조지 → 프라다 아오야마 (택시)','Zojoji Temple','Prada Aoyama','driving'],
      ['프라다 → 원 오모테산도','Prada Aoyama','One Omotesando Tokyo','walking'],
      ['원 오모테산도 → tonkatsu.jp','One Omotesando Tokyo','tonkatsu.jp 表参道 北青山3-9-9','walking'],
      ['예비 · tonkatsu.jp → 멘 긴자 오노데라','tonkatsu.jp 表参道 北青山3-9-9','麺 銀座おのでら 本店 北青山3-5-40','walking'],
      ['tonkatsu.jp → 오모테산도 힐즈','tonkatsu.jp 表参道 北青山3-9-9','Omotesando Hills','walking',['BOSS Store Omotesando']],
      ['오모테산도 힐즈 → 하라주쿠 사거리','Omotesando Hills','Tokyu Plaza Omotesando Omokado','walking',['Louis Vuitton Omotesando','Dior Omotesando','GYRE Omotesando']],
      ['오모카도 → 다케시타도리 → 메이지 신궁','Tokyu Plaza Omotesando Omokado','Meiji Jingu','walking',['Takeshita Street Harajuku','Meiji Jingu Harajuku Entrance']],
      ['메이지 신궁 → 캣스트리트 → 미야시타 파크','Meiji Jingu Harajuku Entrance','Miyashita Park Shibuya','walking',['Cat Street Harajuku']],
      ['미야시타 파크 → 하치코 → 이치방쿠지 숍 → 17층 카페','Miyashita Park Shibuya','5 CROSSTIES COFFEE Shibuya Scramble Square','walking',['JR Shibuya Station Hachiko Exit','MAGNET by SHIBUYA109']],
      ['시부야 → 아자부다이 힐즈 (택시)','Shibuya Scramble Square','Azabudai Hills','driving'],
      ['아자부다이 → 롯폰기 힐즈 (택시)','Azabudai Hills Central Green','Roppongi Hills 66 Plaza','driving'],
      ['롯폰기 → 시바코엔 숙소 (택시)','Roppongi Hills','Shibakoen Station','driving']
    ],
    4:[['시바코엔역 → 츠키지','Shibakoen Station','Tsukiji Outer Market'],['시바코엔역 → 나리타','Shibakoen Station','Narita International Airport']]
  };
  const station = {ll:[35.6549,139.7498],q:'Shibakoen Station',label:'시바코엔역 · 숙소 인근 기준점'};
  const extraPlaces = {
    '시바코엔 에어비앤비 체크인 · 휴식':station,'시바코엔 에어비앤비 체크아웃':station,
    '클리닉 방문':{q:'吉祥寺まいにちクリニック'},
    '키치조지로 이동':{ll:[35.7031,139.5798],q:'Kichijoji Station',label:'키치조지역 · 도착역'},
    '도쿄타워 야경':{q:'Tokyo Tower',ll:[35.6586,139.7454]},
    '인천국제공항 도착':{q:'Incheon International Airport'}
  };
  const locations=p=>extraPlaces[p.n] || p;
  const pinNumber=new Map();
  days.forEach(day=>day.s.filter(p=>locations(p).ll).forEach((p,i)=>pinNumber.set(p,i+1)));
  const mapLabel=p=>(pinNumber.has(p)?pinNumber.get(p)+' · ':'')+(locations(p).label||name(p));
  const mapLink=p=>{const loc=locations(p);return loc.q ? external(loc.label||'구글 지도','https://www.google.com/maps/search/?'+new URLSearchParams({api:'1',query:loc.q,...(p.id?{query_place_id:p.id}:{})})) : '';};
  const name=p=>p.n==='호텔 복귀'?'시바코엔 숙소 복귀':p.n;
  const status=p=>p.optional||p.n==='츠키지 장외시장'?'선택 방문':p.tags?.includes('예약 완료')?'예약 완료':p.tags?.includes('예약 미완료')?'예약 미완료':p.air||p.n.includes('WE0504')?'항공 일정':'예정';
  const overrides={
    '키치조지로 이동':'16:45 긴자식스 출발. 긴자역에서 마루노우치선을 타고 요쓰야역에서 JR 주오선 쾌속으로 환승하세요. 키치조지역 북쪽 출구로 나와 17:45까지 클리닉 도착을 목표로 합니다.',
    '클리닉 방문':'키치조지 마이니치 클리닉 18:00 예약. 접수할 시간을 두고 도착합니다.',
    '호텔 복귀':'야경 산책을 마치고 시바코엔 숙소로 돌아갑니다.',
    '나리타공항으로 이동':'시바코엔에서 12:05 나리타 도착을 목표로 출발합니다. 실제 열차편과 터미널을 확인하고 출발 시각을 조정하세요.'
  };
  const description=p=>overrides[p.n] || p.story?.hook || p.w || p.note || '';
  // These are planning allowances, including flexibility within each shopping block.
  const visitPlans={
    '무인양품 긴자':['20–30분','입실 전 여유가 있을 때만 긴자로 이동'],
    '츠키지 장외시장':['30–60분','시바코엔 숙소로 돌아가 짐 찾기 · 대기 길면 생략'],
    '나리타공항 도착 · 출국 준비':['출발 3시간 전 도착 목표','출발 터미널과 탑승구 확인']
  };
  const minutesAt=time=>Number(time.slice(0,2))*60+Number(time.slice(3,5));
  const stayMinutes=p=>p.end ? '약 '+(minutesAt(p.end)-minutesAt(p.t))+'분' : '현장에서 조정';
  function facts(p) {
    const plan=p.transfer ? [stayMinutes(p),p.transfer] : visitPlans[p.n];
    return plan?'<dl class="day2-facts"><div><dt>계획상 체류</dt><dd>'+e(plan[0])+'</dd></div><div><dt>다음 이동</dt><dd>'+e(plan[1])+'</dd></div></dl>':'';
  }
  const picture=p=>ITINERARY_PHOTOS[p.n] || (p.photoPath ? {src:p.photoPath,caption:p.n} : null);
  function gallery(photos,compact) {
    const images=photos.map(p=>'<figure><img loading="lazy" src="'+e(p.src)+'" alt="'+e(p.caption)+' 외관"><figcaption>'+
      e(p.caption)+(compact?'':' · '+external(p.credit,p.source)+' · '+external(p.license[0],p.license[1]))+'</figcaption></figure>');
    return '<div class="day3-gallery'+(compact?' day3-gallery-compact':'')+'">'+images.join('')+'</div>';
  }
  function figure(photo,compact=false) {
    if(!photo)return '';
    if(Array.isArray(photo))return gallery(photo,compact);
    return '<div class="day2-photos"><figure><img loading="lazy" src="'+e(photo.src)+'" alt="'+e(photo.caption)+'"><figcaption>'+e(photo.caption)+(photo.credit?' · '+(photo.source?external(photo.credit,photo.source):e(photo.credit)):'')+(photo.license?' · '+external(photo.license[0],photo.license[1]):'')+'</figcaption></figure></div>';
  }
  function timelineFacts(p,n,i) {
    const range=scheduleRange(p,n).match(/^(\d\d):(\d\d)–(\d\d):(\d\d)$/);
    const minutes=range && (Number(range[3])-Number(range[1]))*60+Number(range[4])-Number(range[2]);
    const next=days[n-1].s[i+1];
    const nextText=p.transfer || visitPlans[p.n]?.[1] || (next?'다음 일정 · '+name(next):'이날 일정 마무리');
    return {time:scheduleRange(p,n), duration:minutes>0?'약 '+minutes+'분':visitPlans[p.n]?.[0]||'현장에서 조정', place:name(p), status:status(p), transfer:nextText};
  }
  function mapView(day,n) {
    const stops=day.s;
    const options=stops.map((p,i)=>locations(p).q||locations(p).ll
      ? '<option value="'+i+'">'+e(mapLabel(p))+'</option>' : '').join('');
    const rows=stops.map((p,i)=>{
      const loc=locations(p);
      if(!loc.ll&&!loc.q)return '';
      const title=loc.ll?'<button data-it-pin="'+i+'">'+e(mapLabel(p))+'</button>':mapLink(p);
      return '<li>'+title+(loc.ll?'':' · '+e(name(p)))+'<p>'+e(scheduleRange(p,n))+(p.transfer||visitPlans[p.n]?' · '+e(p.transfer||visitPlans[p.n][1]):'')+'</p></li>';
    }).join('');
    return '<h2>'+e(day.area)+' 동선</h2><div class="day2-links day2-routes">'+
      transfers[n].map(([label,from,to,mode,via])=>external(label,directions(from,to,mode,via))).join('')+
      '</div><label class="day2-map-label" for="it-location-'+n+'">지도에 표시할 장소</label><select id="it-location-'+n+'" data-it-location><option value="">전체 보기</option>'+options+
      '</select><div class="it-map" aria-label="'+n+'일차 방문 장소 지도"></div><p class="day2-map-caption">번호를 누르면 해당 장소가 열립니다. 이동 구간의 길찾기는 위 링크에서 확인하세요.</p><p data-it-selection aria-live="polite"></p>'+
      '<h3>구간별 이동 안내</h3><ol class="day2-map-stops">'+rows+'</ol>';
  }
  function card(p,i,n) {
    if(n===3) return '<article class="dc2 day2-card day3-stop'+(Array.isArray(picture(p))?' day3-photo-set':(picture(p)?'':' day3-no-photo'))+'" id="it-stop-'+n+'-'+i+'" data-it-stop="'+i+'" tabindex="-1">'+figure(picture(p),true)+'<div class="day2-copy"><div class="day2-card-head"><h3>'+e(name(p))+'</h3></div><p class="day3-sub" lang="ja">'+e(p.j)+'</p><p class="day3-time"><time>'+e(scheduleRange(p,n))+'</time> · '+status(p)+'</p><p>'+e(description(p))+'</p><button type="button" class="day2-open-detail" data-it-detail="'+i+'" aria-haspopup="dialog" aria-label="'+e(name(p))+' 상세 보기">상세 보기 →</button></div></article>';
    return '<article class="dc2 day2-card" id="it-stop-'+n+'-'+i+'" data-it-stop="'+i+'" tabindex="-1">'+figure(picture(p))+'<div class="day2-copy"><div class="day2-card-head"><time>'+e(scheduleRange(p,n))+'</time><span class="tag">'+status(p)+'</span></div><h3>'+e(name(p))+'</h3>'+(p.j?'<p class="jp" lang="ja">'+e(p.j)+'</p>':'')+'<p>'+e(description(p))+'</p>'+'<button type="button" class="day2-open-detail" data-it-detail="'+i+'" aria-haspopup="dialog" aria-label="'+e(name(p))+' 상세 보기">상세 보기 →</button>'+facts(p)+'<footer class="day2-links">'+mapLink(p)+'</footer></div></article>';
  }
  function render(day,n) {
    const plan=plans[n], stops=day.s, base='it-'+n+'-', hero=picture({n:plan.hero});
    const buckets=plan.groups.map(()=>[]);
    stops.forEach((p,i)=>buckets[plan.groups.findIndex(([,matches])=>matches(p))].push(card(p,i,n)));
    const prev=n===1?'#home':'#day'+(n-1), next=n===4?'#home':'#day'+(n+1);
    return '<section class="view itinerary-view" id="v-day'+n+'" data-it-day="'+n+'" style="--c:var('+day.c+')"><div class="hero sub photo day2-hero"><img class="ph" src="'+e(hero.src)+'" alt="'+e(hero.caption)+'"><div class="hcopy"><div class="wrap"><p class="en">'+e(day.en)+'</p><h1>'+e(day.title)+'</h1><p class="d">'+e(day.sum)+'</p></div></div></div>'+themeIntro(day,n-1)+'<div class="wrap day2-main"><div class="day2-summary">'+plan.anchors.map(k=>stops.find(p=>p.n===k)).filter(Boolean).map(p=>'<div><b>'+e(scheduleRange(p,n))+'</b><span>'+e(name(p))+'</span></div>').join('')+'</div><div class="day2-switch" role="group" aria-label="'+n+'일차 보기">'+modes.map(([id,title],i)=>'<button type="button" data-it-mode="'+id+'" aria-controls="'+base+id+'" aria-pressed="'+(i===0)+'">'+title+'</button>').join('')+'</div>'+
      '<div id="'+base+'curation">'+plan.groups.map(([title],i)=>!buckets[i].length?'':'<section class="day2-phase"><h2>'+title+'</h2><div class="day2-cards">'+buckets[i].join('')+'</div></section>').join('')+'</div>'+
      renderTimetable(n,stops.map((p,i)=>timelineFacts(p,n,i)))+
      '<section id="'+base+'map" class="asakusa-map" hidden>'+mapView(day,n)+'</section>'+
      '<dialog class="day2-detail-panel" aria-labelledby="'+base+'title"><div class="day2-panel-shell"><header class="day2-panel-header"><h2 id="'+base+'title"></h2><button class="day2-panel-close" aria-label="상세 닫기">×</button></header><div class="day2-panel-content"></div></div></dialog><div class="pn"><a href="'+prev+'">← '+(n===1?'홈':(n-1)+'일차')+'</a><a class="nx" href="'+next+'">'+(n===4?'홈':(n+1)+'일차')+' →</a></div></div></section>';
  }
  function details(p,n) {
    const list=(label,items)=>items?.length?'<section><h3>'+label+'</h3><ul>'+items.map(t=>'<li>'+e(t)+'</li>').join('')+'</ul></section>':'';
    const body=overrides[p.n]||p.w||p.note;
    const activities=p.n==='나리타공항 도착'?['입국 심사 및 수하물 수령','열차편 확인 후 시바코엔으로 이동']:p.d;
    const tips=p.tp?.filter(t=>!t.includes('긴자까지')&&!t.includes('긴자 숙소'));
    return '<p class="day2-panel-meta">'+e(scheduleRange(p,n))+' · '+status(p)+'</p>'+figure(picture(p))+(body?'<p>'+e(body)+'</p>':'')+(p.story?storyHTML(p.story):'')+
      (p.y&&!p.y.includes('숙소에서 걸어서 15분')?'<p>'+e(p.y)+'</p>':'')+facts(p)+list('가서 할 일',activities)+list('방문 전 확인',tips)+
      '<div class="day2-links">'+mapLink(p)+(p.sources||[]).map(([label,url])=>external(label,url)).join('')+(p.n==='클리닉 방문'?external('클리닉 공식 안내','https://kichijojiclinic.com/'):'')+'</div>';
  }
  function init(section) {
    const n=Number(section.dataset.itDay),stops=days[n-1].s;
    const dialog=section.querySelector('dialog'),content=dialog.querySelector('.day2-panel-content');
    let map;
    const pins=new Map(),bounds=[];
    const select=section.querySelector('[data-it-location]'),selection=section.querySelector('[data-it-selection]');
    function choosePlace(value) {
      select.value=value;
      selection.innerHTML=value===''?'':mapLink(stops[Number(value)]);
      if(!map)return;
      if(value===''){map.closePopup();if(bounds.length)map.fitBounds(bounds,{padding:[24,24],maxZoom:16});return;}
      const marker=pins.get(Number(value));
      if(marker){map.setView(marker.getLatLng(),16);marker.openPopup();}else map.closePopup();
    }
    select.addEventListener('change',()=>choosePlace(select.value));
    function displayMap() {
      const el=section.querySelector('.it-map');
      if(!window.L){el.textContent='구글 지도 링크에서 이동 경로를 확인하세요.';return;}
      if(map){map.invalidateSize();return;}
      map=window.L.map(el,{scrollWheelZoom:true});
      window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);

      stops.forEach((p,i)=>{const loc=locations(p);if(!loc.ll)return;
        const icon=window.L.divIcon({className:'day2-route-pin',html:String(pinNumber.get(p)),iconSize:[26,26],iconAnchor:[13,13]});
        const marker=window.L.marker(loc.ll,{icon,title:mapLabel(p),alt:mapLabel(p),itineraryIndex:i}).addTo(map).bindPopup('<strong>'+e(mapLabel(p))+'</strong><br>'+e(scheduleRange(p,n))+'<br>'+mapLink(p));
        marker.on('click',()=>{select.value=String(i);selection.innerHTML=mapLink(p);});
        pins.set(i,marker);bounds.push(loc.ll);
      });
      if(bounds.length)map.fitBounds(bounds,{padding:[24,24],maxZoom:16});
      section.dispatchEvent(new CustomEvent('itinerary-map-ready',{detail:map}));
    }
    section.addEventListener('click',event=>{
      const b=event.target.closest('button');
      if(event.target===dialog||b?.matches('.day2-panel-close')){dialog.close();return;}
      const tile=event.target.closest('.day2-card');
      if(tile&&!event.target.closest('a,button')&&!window.getSelection()?.toString()){
        tile.querySelector('[data-it-detail]').click();return;
      }
      if(!b)return;
      if(b.dataset.itMode){const mode=b.dataset.itMode;
        section.querySelectorAll('[data-it-mode]').forEach(btn=>{const active=btn.dataset.itMode===mode;btn.setAttribute('aria-pressed',String(active));document.getElementById(btn.getAttribute('aria-controls')).hidden=!active;});
        if(mode==='map')displayMap();
      }else if(b.dataset.itCard!==undefined){
        section.querySelector('[data-it-mode="curation"]').click();
        document.getElementById('it-stop-'+n+'-'+b.dataset.itCard).focus();
      }else if(b.dataset.itDetail!==undefined){const p=stops[Number(b.dataset.itDetail)];dialog.querySelector('h2').textContent=name(p);content.innerHTML=details(p,n);dialog.showModal();content.scrollTop=0;
      }else if(b.dataset.itPin!==undefined){choosePlace(b.dataset.itPin);select.focus({preventScroll:true});}
    });
  }
  return {render,init};
}

