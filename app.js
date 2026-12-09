
const EMBEDDED_IMAGES={};
const imgURL=p=>EMBEDDED_IMAGES[p]||p;

{
const WARDS=[];
const KO={'千代田区':'지요다','中央区':'주오','港区':'미나토','新宿区':'신주쿠','文京区':'분쿄','台東区':'다이토','墨田区':'스미다','江東区':'고토','品川区':'시나가와','目黒区':'메구로','大田区':'오타','世田谷区':'세타가야','渋谷区':'시부야','中野区':'나카노','杉並区':'스기나미','豊島区':'도시마','北区':'기타','荒川区':'아라카와','板橋区':'이타바시','練馬区':'네리마','足立区':'아다치','葛飾区':'가쓰시카','江戸川区':'에도가와'};
const JR=[[35.6812,139.7671],[35.6918,139.7709],[35.6984,139.7731],[35.7075,139.7748],[35.7138,139.7773],[35.7215,139.7781],[35.7281,139.771],[35.7321,139.7669],[35.7381,139.7608],[35.7365,139.747],[35.7334,139.7393],[35.7318,139.7286],[35.7295,139.7109],[35.7212,139.7066],[35.7128,139.7038],[35.7012,139.7],[35.6896,139.7006],[35.683,139.702],[35.6702,139.7027],[35.658,139.7016],[35.6467,139.7101],[35.6339,139.7157],[35.6262,139.7236],[35.6197,139.7286],[35.6285,139.7388],[35.6355,139.7407],[35.6457,139.7476],[35.6555,139.757],[35.6663,139.7583],[35.675,139.763],[35.6812,139.7671]];
const HOTEL={n:'시바코엔 숙소 · 역 기준',ll:[35.6549,139.7498]};


D.forEach(d=>d.s.forEach(p=>{const x=EX[p.n];if(x&&!d.walkingRoute&&d!==D[2]){Object.assign(p,x);p.more=null;}}));



// V1.3: complete missing itinerary detail sections

D.forEach(day=>day.s.forEach(p=>{const extra=DETAIL_FILL[p.n];if(extra&&!day.walkingRoute&&day!==D[2])Object.assign(p,extra);}));
const IMGS=["azabudai", "d1", "d2", "d3", "d4", "daikanyama", "home", "itoya", "meiji", "mitsukoshi", "muji", "nakamise", "nezu", "nintendo", "omokado", "otani", "pokemon", "shibuyasky", "sunshine", "tsukiji", "uniqlo"];
const GAL={"azabudai": ["azabudai0"], "bandai": ["bandai0", "bandai1", "bandai2"], "charst": ["charst1", "charst2"], "daikanyama": ["daikanyama0"], "gashapon": ["gashapon0"], "ginzasix": ["ginzasix1"], "haneda": ["haneda0", "haneda2"], "hyatt": ["hyatt0", "hyatt1", "hyatt2"], "kh": ["kh0", "kh1"], "meiji": ["meiji0", "meiji1", "meiji2"], "mitsukoshi": ["mitsukoshi1"], "muji": ["muji0", "muji2"], "nakamise": ["nakamise0", "nakamise1", "nakamise2"], "nezu": ["nezu0", "nezu1", "nezu2"], "nintendo": ["nintendo1", "nintendo2"], "omokado": ["omokado2"], "otani": ["otani0", "otani2"], "pokemon": ["pokemon0", "pokemon2"], "roppongi": ["roppongi1"], "sensoji": ["sensoji0"], "shibuyasky": ["shibuyasky1", "shibuyasky2"], "tp": ["tp0"], "tsukiji": ["tsukiji0", "tsukiji2"], "un": ["un0", "un1"], "uniqlo": ["uniqlo0", "uniqlo1", "uniqlo2"]};
const CRED={uniqlo:'ITA-ATU, CC BY-SA 4.0',mitsukoshi:'江戸村のとくぞう, CC BY-SA 4.0',nezu:'Wpcpey, CC BY-SA 4.0',nintendo:'IagoQnsi, CC BY 4.0',pokemon:'Maplestrip, CC BY 3.0',azabudai:'Syced, CC0',shibuyasky:'Syced, CC0',omokado:'Basile Morin, CC BY-SA 4.0',muji:'사용자 제공 사진',itoya:'사용자 제공 사진',home:'Basile Morin, CC BY-SA 4.0',d1:'ITA-ATU, CC BY-SA 4.0',d2:'KimonBerlin, CC BY-SA 2.0',d3:'gog.creator, CC BY 4.0',d4:'Alexandr3126, CC BY-SA 4.0',nakamise:'Maarten Heerlien, CC BY 2.0',meiji:'Zairon, CC BY-SA 4.0',tsukiji:'Aw1805, CC BY-SA 3.0',otani:'Guilhem Vellut, CC BY 2.0',daikanyama:'Syced, CC0',sunshine:'Asanagi, CC0'};
const has=k=>k&&IMGS.includes(k);





const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
const PLANE='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8.5l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5z"/></svg>';
const gm=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.q)+(p.id?'&query_place_id='+p.id:'');
const route=d=>{if(d===D[2])return '#day3';if(d===D[0])return 'https://www.google.com/maps/dir/?api=1&origin=Narita+International+Airport&destination=Kichijoji+Station&waypoints=Shibakoen+Station+Tokyo';if(d.walkingRoute)return 'https://www.google.com/maps/dir/?api=1&origin=Asahi+Beer+Tower+Tokyo&destination=Ginza+Station+Tokyo&travelmode=transit';const pts=d.s.flatMap(p=>p.ll?[p.ll.join(',')]:p.routeQuery?[p.routeQuery]:[]);const w=pts.slice(1,-1).join('|');return 'https://www.google.com/maps/dir/?api=1&origin='+pts[0]+'&destination='+pts[pts.length-1]+(w?'&waypoints='+encodeURIComponent(w):'');};
D.forEach(d=>{let k=0;d.s.forEach(p=>{if(p.ll&&!p.air&&!p.optional)p.k=++k;});});
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
function city(lm){
 seed=lm.length*977+13;
 const W=1600,H=900,base=760;let o='';
 o+='<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fbcf0"/><stop offset=".45" stop-color="#bfe0fb"/><stop offset=".78" stop-color="#eef6fd"/><stop offset=".9" stop-color="#fdf0dc"/></linearGradient><linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc0e6"/><stop offset="1" stop-color="#5f98c8"/></linearGradient><radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6e0" stop-opacity=".9"/><stop offset="1" stop-color="#fff6e0" stop-opacity="0"/></radialGradient></defs>';
 o+='<rect width="'+W+'" height="'+H+'" fill="url(#sky)"/>';
 for(let i=0;i<6;i++){const x=rnd()*W,y=60+rnd()*260,w=120+rnd()*220;o+='<g fill="#fff" opacity="'+(rnd()*.35+.55).toFixed(2)+'"><ellipse cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" rx="'+(w/2).toFixed(0)+'" ry="'+(w/7).toFixed(0)+'"/><ellipse cx="'+(x-w/6).toFixed(0)+'" cy="'+(y-w/10).toFixed(0)+'" rx="'+(w/4).toFixed(0)+'" ry="'+(w/7).toFixed(0)+'"/></g>';}
 o+='<ellipse cx="1100" cy="'+base+'" rx="700" ry="160" fill="url(#glow)"/>';
 o+='<path d="M0 '+(base-40)+' C300 '+(base-90)+' 500 '+(base-60)+' 700 '+(base-80)+' S1200 '+(base-50)+' 1600 '+(base-95)+' V'+base+' H0Z" fill="#a9c3dc" opacity=".8"/>';
 const layer=(n,minH,maxH,fill,win)=>{let s='',x=-20;while(x<W){const w=30+rnd()*70,h=minH+rnd()*(maxH-minH);s+='<rect x="'+x.toFixed(0)+'" y="'+(base-h).toFixed(0)+'" width="'+w.toFixed(0)+'" height="'+h.toFixed(0)+'" fill="'+fill+'"/>';if(win){for(let yy=base-h+10;yy<base-8;yy+=14)for(let xx=x+6;xx<x+w-8;xx+=11)if(rnd()<.32)s+='<rect x="'+xx.toFixed(0)+'" y="'+yy.toFixed(0)+'" width="5" height="7" fill="'+(rnd()<.8?'#e8f2fc':'#ffffff')+'" opacity="'+(rnd()*.4+.35).toFixed(2)+'"/>';}x+=w+rnd()*6;}return s;};
 o+=layer(0,70,210,'#c3d3e4',0);
 o+=LM[lm]();
 o+=layer(0,40,170,'#93a7bf',1);
 o+='<rect x="0" y="'+base+'" width="'+W+'" height="'+(H-base)+'" fill="url(#riv)"/>';
 for(let i=0;i<70;i++){const x=rnd()*W,y=base+8+rnd()*(H-base-10),w=8+rnd()*40;o+='<rect x="'+x.toFixed(0)+'" y="'+y.toFixed(0)+'" width="'+w.toFixed(0)+'" height="2" fill="#ffffff" opacity="'+(rnd()*.45+.2).toFixed(2)+'"/>';}
 return '<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+o+'</svg>';
}
const LM={
 tower(){const x=1180,b=760,h=560;let s='<g>';s+='<path d="M'+(x-110)+' '+b+' L'+(x-14)+' '+(b-h+70)+' L'+(x-4)+' '+(b-h)+' L'+(x+4)+' '+(b-h)+' L'+(x+14)+' '+(b-h+70)+' L'+(x+110)+' '+b+' L'+(x+70)+' '+b+' Q'+x+' '+(b-120)+' '+(x-70)+' '+b+'Z" fill="#ff5b2e"/>';s+='<path d="M'+(x-4)+' '+(b-h)+' L'+(x+4)+' '+(b-h)+' L'+(x+14)+' '+(b-h+70)+' L'+(x+110)+' '+b+' L'+(x+70)+' '+b+' Q'+(x+20)+' '+(b-150)+' '+x+' '+(b-h+90)+'Z" fill="#ffd2b8" opacity=".25"/>';[[b-190,90,16],[b-330,52,12]].forEach(([y,w,hh])=>{s+='<rect x="'+(x-w/2)+'" y="'+y+'" width="'+w+'" height="'+hh+'" fill="#fff2e0"/>';});for(let y=b-60;y>b-h+80;y-=46){const w=(y-(b-h))/h*190+10;s+='<rect x="'+(x-w/2)+'" y="'+y+'" width="'+w+'" height="3" fill="#fff" opacity=".55"/>';}s+='<circle cx="'+x+'" cy="'+(b-h-4)+'" r="4" fill="#ff3b3b"/></g>';s+=LM.skytreeAt(420,.62,.55);return s;},
 skytreeAt(x,k,op){const b=760,h=700*k;let s='<g opacity="'+op+'">';s+='<path d="M'+(x-40*k)+' '+b+' L'+(x-9*k)+' '+(b-h)+' L'+(x+9*k)+' '+(b-h)+' L'+(x+40*k)+' '+b+'Z" fill="#e9eef6" stroke="#9fb0c6" stroke-width="2"/>';s+='<rect x="'+(x-30*k)+'" y="'+(b-h*.55)+'" width="'+60*k+'" height="'+18*k+'" fill="#ffffff" stroke="#9fb0c6" stroke-width="2"/><rect x="'+(x-22*k)+'" y="'+(b-h*.74)+'" width="'+44*k+'" height="'+12*k+'" fill="#ffffff" stroke="#9fb0c6" stroke-width="2"/><rect x="'+(x-2*k)+'" y="'+(b-h-90*k)+'" width="'+4*k+'" height="'+90*k+'" fill="#e9eeff"/></g>';return s;},
 skytree(){let s=LM.skytreeAt(1200,1,1);const x=560,b=760;s+='<g fill="#5c4a44">';for(let i=0;i<5;i++){const y=b-40-i*58,w=210-i*30;s+='<path d="M'+(x-w/2-26)+' '+y+' Q'+x+' '+(y-26)+' '+(x+w/2+26)+' '+y+' L'+(x+w/2)+' '+(y-14)+' L'+(x-w/2)+' '+(y-14)+'Z"/><rect x="'+(x-w/2+14)+'" y="'+(y-58+14)+'" width="'+(w-28)+'" height="46"/>';}s+='<rect x="'+(x-3)+'" y="'+(b-40-5*58-70)+'" width="6" height="90"/></g>';s+='<g fill="#c8323a" opacity=".95">';for(let i=0;i<5;i++){const y=b-40-i*58,w=210-i*30;s+='<rect x="'+(x-w/2+14)+'" y="'+(y-30)+'" width="'+(w-28)+'" height="6"/>';}s+='</g>';return s;},
 wako(){const x=1160,b=760;let s='<g>';s+='<rect x="'+(x-170)+'" y="'+(b-260)+'" width="340" height="260" fill="#d9d0bf"/><path d="M'+(x-170)+' '+(b-260)+' Q'+x+' '+(b-300)+' '+(x+170)+' '+(b-260)+'Z" fill="#c4b9a4"/>';for(let r=0;r<6;r++)for(let c=0;c<9;c++)s+='<rect x="'+(x-150+c*34)+'" y="'+(b-240+r*38)+'" width="18" height="24" fill="#5f6f86" opacity="'+(.55+((r+c)%3)*.12)+'"/>';s+='<rect x="'+(x-70)+'" y="'+(b-420)+'" width="140" height="150" fill="#d2c8b4"/><path d="M'+(x-80)+' '+(b-420)+' Q'+x+' '+(b-500)+' '+(x+80)+' '+(b-420)+'Z" fill="#6f7f72"/><circle cx="'+x+'" cy="'+(b-360)+'" r="42" fill="#fff4d6"/><circle cx="'+x+'" cy="'+(b-360)+'" r="42" fill="none" stroke="#c9a25a" stroke-width="5"/><path d="M'+x+' '+(b-360)+' V'+(b-388)+' M'+x+' '+(b-360)+' H'+(x+20)+'" stroke="#2a2a2a" stroke-width="5" stroke-linecap="round"/><rect x="'+(x-3)+'" y="'+(b-530)+'" width="6" height="50" fill="#6f7f72"/></g>';s+=LM.skytreeAt(380,.55,.45);return s;},
 shibuya(){const x=1150,b=760;let s='<g>';s+='<path d="M'+(x-90)+' '+b+' V'+(b-560)+' L'+(x+60)+' '+(b-600)+' L'+(x+90)+' '+(b-560)+' V'+b+'Z" fill="#6d8db4"/><path d="M'+(x+10)+' '+b+' V'+(b-575)+' L'+(x+60)+' '+(b-600)+' L'+(x+90)+' '+(b-560)+' V'+b+'Z" fill="#89a8cc"/>';for(let y=b-540;y<b-20;y+=22)s+='<rect x="'+(x-80)+'" y="'+y+'" width="160" height="3" fill="#ffffff" opacity=".35"/>';s+='<rect x="'+(x-90)+'" y="'+(b-610)+'" width="180" height="8" fill="#3fbf9f" opacity=".8"/>';s+='</g>';s+='<g opacity=".9">';for(let i=0;i<9;i++)s+='<rect x="'+(300+i*70)+'" y="'+(b+40)+'" width="40" height="110" fill="#ffffff" opacity=".45" transform="skewX(-20)"/>';s+='</g>';s+=LM.skytreeAt(420,.5,.4);return s;},
 station(){const x=800,b=760;let s='<g>';s+='<rect x="'+(x-420)+'" y="'+(b-130)+'" width="840" height="130" fill="#b8533f"/><rect x="'+(x-420)+'" y="'+(b-130)+'" width="840" height="10" fill="#e8d9c0" opacity=".8"/>';[x-330,x+330].forEach(cx=>{s+='<rect x="'+(cx-60)+'" y="'+(b-200)+'" width="120" height="80" fill="#c25e48"/><path d="M'+(cx-70)+' '+(b-200)+' Q'+cx+' '+(b-300)+' '+(cx+70)+' '+(b-200)+'Z" fill="#55616e"/>';});for(let i=0;i<26;i++)s+='<rect x="'+(x-400+i*31)+'" y="'+(b-100)+'" width="12" height="40" fill="#fff4e2" opacity=".85"/>';s+='</g>';s+='<g transform="translate(1240 230) rotate(-12)"><path d="M-90 0 H70 Q100 0 100 10 Q100 20 70 20 H-90Z" fill="#ffffff" stroke="#9fb0c6" stroke-width="2"/><path d="M-10 4 L-50 -50 H-30 L20 4Z M-10 16 L-40 60 H-22 L20 16Z M-80 2 L-95 -25 H-85 L-65 2Z" fill="#b8c4ea"/><circle cx="-30" cy="-50" r="4" fill="#ff4d4d"/><circle cx="-24" cy="60" r="4" fill="#4dff88"/></g>';s+=LM.skytreeAt(1350,.5,.4);return s;}
};
const proj=(ll,k)=>[ll[1]*k,-ll[0]];
function drawMap(svg,routes,opt){
 const W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;
 const k=Math.cos(35.69*Math.PI/180);
 const pts=routes.flatMap(r=>r.pts.map(p=>proj(p.ll,k)));if(opt.hotel&&!opt.labels)pts.push(proj(HOTEL.ll,k));
 let x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1]));
 const minSpan=.022;if(x1-x0<minSpan){const c=(x0+x1)/2;x0=c-minSpan/2;x1=c+minSpan/2;}if(y1-y0<minSpan){const c=(y0+y1)/2;y0=c-minSpan/2;y1=c+minSpan/2;}
 const pad=W<520?34:56,sc=Math.min((W-2*pad)/(x1-x0),(H-2*pad-(opt.air?40:0))/(y1-y0));
 const cx=(x0+x1)/2,cy=(y0+y1)/2;
 const P=ll=>{const p=proj(ll,k);return [W/2+(p[0]-cx)*sc,H/2-(opt.air?20:0)+(p[1]-cy)*sc];};
 let o='';
 const wp=WARDS.map(w=>'<path d="'+w.r.map(r=>r.map((c,i)=>{const q=P([c[1],c[0]]);return (i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1);}).join('')+'Z').join('')+'" fill="var(--land)" stroke="var(--landl)" stroke-width="1.5"/>').join('');
 o+=wp;
 const fs=W<520?12:13;
 WARDS.forEach(w=>{const q=P([w.c[1],w.c[0]]);if(q[0]>20&&q[0]<W-20&&q[1]>20&&q[1]<H-20)o+='<text x="'+q[0].toFixed(0)+'" y="'+q[1].toFixed(0)+'" text-anchor="middle" font-size="'+fs+'" fill="var(--soft)" font-weight="500">'+esc(KO[w.n]||w.n)+'</text>';});
 o+='<path d="'+JR.map((c,i)=>{const q=P(c);return (i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1);}).join('')+'" fill="none" stroke="#9acd32" stroke-width="3" stroke-dasharray="7 5" opacity=".8"/>';
 routes.forEach(r=>{o+='<path d="'+r.pts.map((p,i)=>{const q=P(p.ll);return (i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1);}).join('')+'" fill="none" stroke="'+r.col+'" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>';});
 if(opt.hotel){const q=P(HOTEL.ll);if(q[0]>10&&q[0]<W-10&&q[1]>10&&q[1]<H-10)o+='<g><rect x="'+(q[0]-9)+'" y="'+(q[1]-9)+'" width="18" height="18" rx="4" fill="var(--ink)"/><path d="M'+(q[0]-5)+' '+(q[1]+4)+' V'+(q[1]-1)+' L'+q[0]+' '+(q[1]-5)+' L'+(q[0]+5)+' '+(q[1]-1)+' V'+(q[1]+4)+'Z" fill="var(--bg)"/>'+(opt.labels?'':'<text x="'+(q[0]+14)+'" y="'+(q[1]+5)+'" font-size="'+fs+'" font-weight="700" fill="var(--ink)">숙소</text>')+'</g>';}
 const placed=[];
 routes.forEach(r=>r.pts.forEach(p=>{let q=P(p.ll),tries=0;while(tries<12&&placed.some(z=>Math.hypot(z[0]-q[0],z[1]-q[1])<28)){const a=tries*2.1;q=[q[0]+Math.cos(a)*16,q[1]+Math.sin(a)*16];tries++;}placed.push(q);p._q=q;}));
 routes.forEach(r=>r.pts.forEach(p=>{const q=p._q,R=opt.small?10:14;o+='<g class="pin" data-k="'+(r.day)+'-'+p.k+'"><circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="'+R+'" fill="'+r.col+'" stroke="#fff" stroke-width="3"/><text x="'+q[0].toFixed(1)+'" y="'+(q[1]+(opt.small?4:5)).toFixed(1)+'" text-anchor="middle" font-size="'+(opt.small?11:14)+'" font-weight="900" fill="#fff" style="stroke:none">'+p.k+'</text>'+(opt.labels&&W>=520&&placed.filter(z=>Math.hypot(z[0]-q[0],z[1]-q[1])<75).length<2?'<text x="'+(q[0]+R+6).toFixed(1)+'" y="'+(q[1]+5).toFixed(1)+'" font-size="14" font-weight="700" fill="var(--ink)">'+esc(p.n.split(' (')[0])+'</text>':'')+'</g>';}));
 svg.innerHTML=o;
}
const VIEWS=['home','day1','day2','day3','day4','food','shopping','stay','walk'];
document.getElementById('tabs').innerHTML='<a href="#home" data-v="home">홈</a>'+D.map((d,i)=>'<a href="#day'+(i+1)+'" data-v="day'+(i+1)+'" style="--c:var('+d.c+')"><i></i>'+(i+1)+'일차</a>').join('')+'<a href="#food" data-v="food">식당 후보</a><a href="#shopping" data-v="shopping">쇼핑</a><a href="#stay" data-v="stay">숙소 후보</a><a href="#walk" data-v="walk">건축 투어</a><a href="#guide" id="embedded-guide-link">가이드북</a>';
const hl=d=>d.s.filter(p=>!p.m&&!p.air).slice(0,4);
function storyHTML(story){return '<div class="place-story"><p class="story-hook">'+esc(story.hook)+'</p>'+story.sections.map(([title,text])=>'<h5>'+esc(title)+'</h5><p>'+esc(text)+'</p>').join('')+'<h5>현장에서 눈여겨볼 것</h5><p>'+esc(story.watch)+'</p><div class="story-sources">'+story.links.map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+' ↗</a>').join('')+'</div><small>공식 자료 확인 '+CONTEXT_DATE+' · 관람 제안은 여행 동선에 맞춘 편집입니다.</small></div>';}
const tripRainForecast = [
  {date:'12월 10일(목)', tokyo:80, chiba:80, summary:'흐리고 가끔 비. 나리타 도착과 시바코엔 이동 때 우산을 준비하세요.'},
  {date:'12월 11일(금)', tokyo:50, summary:'비가 온 뒤 흐림. 아사쿠사에서 비가 그치는 시각은 가까운 단기예보에서 확인하세요.'},
  {date:'12월 12일(토)', tokyo:20, summary:'맑고 가끔 흐림. 여행 중 강수확률이 가장 낮습니다.'},
  {date:'12월 13일(일)', tokyo:30, chiba:40, summary:'흐리고 가끔 맑음. 도쿄 아침 일정과 나리타 이동은 지역별 예보를 확인하세요.'}
];

function tripRainHTML(dayIndex) {
  const forecast = tripRainForecast[dayIndex];
  const chiba = forecast.chiba === undefined ? '' : ' · 지바현(나리타 포함) ' + forecast.chiba + '%';
  const chibaLink = forecast.chiba === undefined ? '' : ' · ' + day2External('기상청 지바 최신 예보','https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=120000');
  return '<section class="wrap day2-phase" aria-label="강수확률">' +
    '<h2>' + esc(forecast.date) + ' 강수확률</h2>' +
    '<p><strong>도쿄 ' + forecast.tokyo + '%' + chiba + '</strong> · 일일 예보</p>' +
    '<p>' + esc(forecast.summary) + '</p>' +
    '<p>일본 기상청 12월 8일 17:00 발표(일본 현지 시각). 이 발표에서 여행 날짜의 6시간대별 강수확률은 아직 제공되지 않았습니다. 해당 날짜가 단기예보에 들어오면 아래에서 확인할 수 있습니다.</p>' +
    '<p>' + day2External('기상청 도쿄 최신 예보','https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=130000') + chibaLink + '</p></section>';
}

function themeIntro(d,i){const c=DAY_THEMES[i];return tripRainHTML(i)+'<section class="band editorial-theme"><div class="wrap"><p class="editorial-label">DAY 0'+(i+1)+' · '+c.label+'</p><div class="theme-intent"><h2>이 날을 이렇게 기획한 이유</h2><p>'+esc(c.why)+'</p></div><div class="theme-phases">'+c.phases.map(([time,title,text])=>'<article><small>'+esc(time)+'</small><h3>'+esc(title)+'</h3><p>'+esc(text)+'</p></article>').join('')+'</div><div class="theme-decisions"><p><b>하루의 기준점</b>'+esc(c.anchor)+'</p><p><b>앉아서 쉬기</b>'+esc(c.rest)+'</p><p><b>무리하지 않는 기준</b>'+esc(c.skip)+'</p></div></div></section>';}
function tripEditorial(){return '<section class="band trip-editorial"><div class="wrap"><p class="editorial-label">FOUR DAYS, WITH A POINT OF VIEW</p><div class="theme-intent"><h2>장소마다 이야기가 있고,<br>하루마다 이유가 있는 여행.</h2><p>어머니와 함께 시바코엔을 거점으로. 장소의 배경을 알고, 현장에서 볼 것을 고르고, 식사와 휴식을 사이에 넣습니다. 확정된 예약과 앞으로 확인할 계획을 구분했습니다.</p></div><div class="trip-decisions"><span><small>숙소 예약 확정</small><b>시바코엔 에어비앤비</b></span><span><small>귀국편 변경 반영</small><b>12/13 WE0504 · 15:05 → 18:00</b></span><span><small>식당</small><b>마에카와 점심 · 저녁은 긴자에서 자유</b></span></div><div class="theme-chapters">'+DAY_THEMES.map((c,i)=>'<a href="#day'+(i+1)+'" style="--c:var('+D[i].c+')"><div class="theme-photo"><img loading="lazy" src="'+esc(i===1?DAY2_PHOTO.src:ITINERARY_PHOTOS[['나리타공항 도착','','메이지 신궁','츠키지 장외시장'][i]].src)+'" alt="'+esc(D[i].area)+'"><strong>0'+(i+1)+'</strong></div><div class="theme-chapter-copy"><small>'+c.label+'</small><h3>'+esc(c.title)+'</h3><p>'+esc(c.why)+'</p><span>이 날의 이야기와 동선 →</span></div></a>').join('')+'</div></div></section>';}
function researchEvidence(f){if(!f.checked)return '';return '<section class="sec food-research"><h4>메뉴·가격 · 공개 메뉴 기준</h4><p>확인 '+esc(f.checked)+' · 세금 포함 · 1엔=8.2원 · 방문일 가격 변동 가능</p><table><thead><tr><th>메뉴</th><th>엔</th><th>원화</th></tr></thead><tbody>'+f.menu.map(([label,yen])=>'<tr><td>'+esc(label)+'</td><td>¥'+yen.toLocaleString('ko-KR')+'</td><td>'+Math.round(yen*8.2).toLocaleString('ko-KR')+'원</td></tr>').join('')+'</tbody></table><h4>방문 후기에서 확인한 점</h4>'+f.reviews.map(r=>'<article class="review-note"><a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.label)+' ↗</a><p>'+esc(r.text)+'</p></article>').join('')+'<h4>확인한 자료</h4><div class="story-sources">'+f.sources.map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+' ↗</a>').join('')+'</div><p class="research-note">사진: <a href="'+esc(f.photoSource)+'" target="_blank" rel="noopener">'+esc(f.photoCredit)+'</a>. 평점은 구글 지도·타베로그의 조회일 누적값이며 이전 매장 후기가 섞일 수 있습니다.</p></section>';}

const homeHTML='<section class="view" id="v-home"><div class="hero home'+(has('home')?' photo':'')+'">'+(has('home')?'<img class="ph" src="'+imgURL('img/home.jpg')+'" alt="도쿄역 마루노우치 광장과 빌딩들">':city('tower'))+'<div class="hcopy"><p class="en">FOUR DAYS IN TOKYO</p><h1>도쿄, 3박 4일</h1><p class="d">어머니와 함께 시바코엔에서 시작하는 나흘. 장소의 배경을 알고, 좋아하는 공간을 고르고, 식사와 야경을 여유 있게 즐깁니다.</p><div class="chips"><span>시바코엔 에어비앤비 예약 확정</span><span>12/10 목 → 12/13 일 · 3박 4일</span><span>나리타 도착 OZ102</span><span>지하철 + 택시</span></div></div></div>'
 +tripEditorial()
 +FLIGHT_HTML
 +'<section class="band" style="padding-top:0"><div class="wrap"><h2>구글 지도로 동선 보기</h2><p class="lead">날짜별 이동을 구글 지도에서 봅니다. 1일차는 숙소 정확 주소 미확인으로 시바코엔역 기준의 지역 동선 참고입니다. 실제 대중교통편은 출발 전 확인하세요.</p><div class="gbtns">'+D.map((d,i)=>'<a class="btn" style="--c:var('+d.c+')" href="'+route(d)+'"'+(i===2?'':' target="_blank" rel="noopener"')+'>'+PIN+' '+(i+1)+'일차 '+esc(d.area)+(d.walkingRoute?' · 저녁 대중교통':'')+'</a>').join('')+'</div></div></section>'
 +'<section class="band prep"><div class="wrap g2"><div><h2>출발 전 준비</h2><ul class="check" id="check"></ul></div><div class="tips"><h2>여행 팁</h2>'+TIPS.map(t=>'<p><b>'+esc(t[0])+'</b> '+esc(t[1])+'</p>').join('')+'</div></div></section></section>';
function walkingURL(stops) {
  const names = stops.map(p => p.q);
  const params = new URLSearchParams({api:'1', origin:names[0], destination:names.at(-1), travelmode:'walking'});
  if (names.length > 2) params.set('waypoints', names.slice(1,-1).join('|'));
  return 'https://www.google.com/maps/dir/?'+params;
}

const DAY2_PHASES = [
  [0, 6, '아사쿠사의 아침'],
  [6, 9, '장어 점심과 스미다강']
];

function day2External(label, url) {
  return '<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+' ↗</a>';
}

function day2MapQuery(stop) {
  return DAY2_DETAILS[stop.t].query || stop.q;
}

function day2Range(stop) {
  return stop.t+'–'+DAY2_DETAILS[stop.t].end;
}

function day2Duration(stop) {
  const minutes = time => {
    const [hours, mins] = time.split(':').map(Number);
    return hours*60+mins;
  };
  return '약 '+(minutes(DAY2_DETAILS[stop.t].end)-minutes(stop.t))+'분';
}

function day2Status(stop) {
  return DAY2_DETAILS[stop.t].status || (stop.optional ? '선택 방문' : '방문 예정');
}

function day2Photos(stop, detail) {
  const photos = detail.photos || [...new Set(gal(stop))].map(path => [path, stop.n]);
  if (!photos.length) return '<p class="day2-photo-note">사진 미확인</p>';
  return '<div class="day2-photos">'+photos.map(([src,caption]) =>
    '<figure><img src="'+esc(src)+'" alt="'+esc(caption)+'" loading="lazy"><figcaption>'+esc(caption)+'</figcaption></figure>'
  ).join('')+'</div>';
}

function day2Card(stop, index) {
  const detail = DAY2_DETAILS[stop.t];
  const fields = [['영업시간',detail.hours],['입장료',detail.fee],['예상 체류',day2Duration(stop)],['다음 이동',detail.transfer]];
  const query = day2MapQuery(stop);
  const links = [
    ...(detail.site ? [['공식 안내',detail.site]] : []),
    ...(query ? [['구글 지도',gm({...stop,q:query})]] : []),
    ...(stop.sources || []),
    ...(detail.links || [])
  ];
  return '<article class="dc2 day2-card'+(stop.featured?' day2-featured':'')+'" id="day2-stop-'+index+'" data-day2-stop="'+index+'" tabindex="-1">'+
    day2Photos(stop,detail)+
    '<div class="day2-copy"><div class="day2-card-head"><time>'+esc(day2Range(stop))+'</time><span class="tag">'+esc(day2Status(stop))+'</span></div>'+
    '<h3>'+esc(stop.n)+'</h3><p class="jp" lang="'+(stop.j?'ja':'ko')+'">'+esc(stop.j || '일본어 장소명 미확인')+'</p>'+
    '<p class="day2-why">'+esc(detail.why)+'</p><p>'+esc(stop.w)+'</p>'+
    (detail.hook?'<p class="story-hook">'+esc(detail.hook)+'</p>':'')+
    '<button type="button" class="day2-open-detail" data-day2-detail="'+index+'" aria-haspopup="dialog" aria-label="'+esc(stop.n)+' 상세 보기">상세 보기 <span aria-hidden="true">→</span></button>'+
    '<dl class="day2-facts">'+fields.map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+esc(value||'미확인')+'</dd></div>').join('')+'</dl>'+
    (detail.food ? '<div class="day2-food"><p>'+(detail.google?'Google '+detail.google[0].toFixed(1)+' ('+esc(detail.google[1])+'개, '+esc(detail.ratingDate)+' 조회)':'구글맵 평점 미확인')+' · '+(detail.tabelog?day2External('타베로그 '+detail.tabelog[0].toFixed(2),detail.tabelog[1]):'타베로그 평점 미확인')+'</p>'+
      (detail.menu?'<ul>'+detail.menu.map(([label,yen])=>'<li><span>'+esc(label)+'</span><b>¥'+yen.toLocaleString('ko-KR')+' / '+Math.round(yen*8.2).toLocaleString('ko-KR')+'원</b></li>').join('')+'</ul>':'<p>메뉴 및 가격 미확인</p>')+'</div>' : '')+
    (detail.notes?'<p>'+esc(detail.notes)+'</p>':'')+
    '<footer class="day2-links">'+links.map(([label,url])=>day2External(label,url)).join('')+
    (!detail.site?'<span>공식 홈페이지 미확인</span>':'')+(!query?'<span>구글 지도 위치 미확인</span>':'')+
    '</footer></div></article>';
}

function renderTimetable(day, rows) {
  return '<section id="'+(day===2?'day2':'it-'+day)+'-timeline" class="trip-timetable" hidden>'+
    '<h2 id="timetable-title-'+day+'">'+day+'일차 시간표</h2><div class="timetable-scroll" role="region" tabindex="0" aria-labelledby="timetable-title-'+day+'">'+
    '<table aria-labelledby="timetable-title-'+day+'"><colgroup><col class="time-col"><col class="place-col"><col></colgroup><thead><tr><th scope="col">시간</th><th scope="col">장소·일정</th><th scope="col">다음 이동</th></tr></thead><tbody>'+
    rows.map(({time, duration, place, status, transfer},i)=>'<tr><td><b>'+esc(time)+'</b><small>'+esc(duration)+'</small></td>'+
      '<td><button type="button" '+(day===2?'data-day2-card':'data-it-card')+'="'+i+'">'+esc(place)+'</button><small>'+esc(status)+'</small></td>'+
      '<td>'+esc(transfer)+'</td></tr>').join('')+'</tbody></table></div></section>';
}

function day2Map(day) {
  const stops=day.s;
  const legs=[
    ['오전 산책',['09:20','09:40','09:50','10:20','11:00']],
    ['점심 후 강 건너기',['11:00','11:30','13:00','13:20']]
  ];
  return '<div class="asakusa-map"><h2>아사쿠사·긴자 동선</h2><p>빨간 선 옆에 구간별 예상 도보 시간을 표시했습니다. 번호를 누르면 장소와 방문 시간이 열립니다.</p>'+
    '<div class="day2-links day2-routes">'+legs.map(([label,times])=>{
      const points=times.map(time=>stops.find(stop=>stop.t===time));
      return day2External(label,walkingURL(points));
    }).join('')+day2External('아사히 → 긴자역 · 대중교통','https://www.google.com/maps/dir/?api=1&origin=Asahi+Beer+Tower+Tokyo&destination=Ginza+Station+Tokyo&travelmode=transit')+'</div>'+
    '<label class="day2-map-label" for="day2-location">지도에 표시할 장소</label><select id="day2-location"><option value="">아사쿠사·긴자 전체 보기</option>'+
    stops.filter(day2MapQuery).map(stop=>'<option value="'+esc(day2MapQuery(stop))+'">'+esc(stop.k+' · '+day2Range(stop)+' '+stop.n)+'</option>').join('')+'</select>'+
    '<div id="day2-route-map" aria-label="방문 순서와 도보 경로 지도"></div>'+
    '<p class="day2-map-caption">빨간 선은 아사쿠사 문화관광센터에서 아사히 본사까지의 도보 구간입니다. 스카이룸을 나오면 아즈마바시를 건너 아사쿠사역에서 긴자선을 타고 긴자로 갑니다. 세부 일정의 예상 시간은 아래 목록에서 확인할 수 있습니다. <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">지도 수정</a></p>'+
    '<p id="day2-map-selection" aria-live="polite"></p>'+
    '<h3>구간별 이동수단과 소요시간</h3><ol class="day2-map-stops">'+stops.map(stop=>{
      const query=day2MapQuery(stop);
      const label=esc((stop.k?stop.k+' · ':'')+day2Range(stop)+' '+stop.n);
      const place=query?'<button type="button" data-day2-location="'+esc(query)+'">'+label+'</button>':'<b>'+label+'</b>';
      return '<li>'+place+'<p>'+esc(DAY2_DETAILS[stop.t].transfer)+'</p></li>';
    }).join('')+'</ol></div>';
}

function ginzaShoppingHTML() {
  const groups = GINZA_SHOP_GROUPS.map(({title,shops}) => {
    const rows = shops.map(([name,description,query,official]) =>
      '<li><strong>'+esc(name)+'</strong><p>'+esc(description)+'</p><div class="day2-links">'+
      day2External('매장 안내',official)+day2External('구글 지도',gm({q:query}))+'</div></li>'
    ).join('');
    return '<div><h3>'+esc(title)+'</h3><ul>'+rows+'</ul></div>';
  }).join('');
  return '<section class="day2-phase ginza-shops"><h2>오후 · 긴자 자유 쇼핑</h2>'+
    '<p>아사쿠사역에서 긴자선을 타면 약 17분 만에 긴자역에 도착합니다. 저녁은 쇼핑하다가 긴자에서 편한 곳을 고르세요. 두 매장은 가까우니 걷다가 마음 가는 곳부터 들르세요.</p>'+
    '<div class="ginza-shop-groups">'+groups+'</div></section>';
}

function day2HTML(day) {
  return '<section class="view" id="v-day2" style="--c:var(--d2)">'+
    '<div class="hero sub photo day2-hero"><img class="ph" src="'+esc(DAY2_PHOTO.src)+'" alt="스미다강 너머 아사히 본사와 도쿄 스카이트리">'+
    '<div class="hcopy"><div class="wrap"><p class="en">DAY 02 / 2026.12.11 FRI</p><h1>아사쿠사에서 긴자의 저녁까지</h1>'+
    '<p class="d">스미다강을 건너 아사히 스카이룸에서 쉰 뒤, 오후에 긴자선으로 이동해 무인양품과 유니클로를 중심으로 자유롭게 쇼핑합니다.</p></div></div></div>'+
    themeIntro(day,1)+'<div class="wrap day2-main"><p class="day2-credit">'+day2External('히어로 사진 · Kakidai (CC BY-SA 3.0)',DAY2_PHOTO.credit)+'</p>'+
    '<div class="day2-summary"><div><b>09:20–10:55</b><span>문화관광센터와 센소지</span></div><div><b>11:30–12:40</b><span>마에카와 장어덮밥</span></div><div><b>13:20–13:55</b><span>아사히 스카이룸</span></div><div><b>14:00–</b><span>긴자선으로 이동 · 긴자 자유 쇼핑</span></div></div>'+
    '<div class="day2-switch" role="group" aria-label="2일차 보기">'+[['curation','큐레이션'],['timeline','시간표'],['map','지도']].map(([id,label],i)=>'<button type="button" data-day2-mode="'+id+'" aria-controls="day2-'+id+'" aria-pressed="'+(i===0)+'">'+label+'</button>').join('')+'</div>'+
    '<div id="day2-curation"><p class="day2-note">종료 시각과 이동시간은 계획 기준입니다. 원화는 1엔 = 8.2원으로 환산했습니다.</p>'+
    DAY2_PHASES.map(([from,to,name])=>'<section class="day2-phase"><h2>'+name+'</h2><div class="day2-cards">'+day.s.slice(from,to).map((stop,i)=>day2Card(stop,from+i)).join('')+'</div></section>').join('')+'</div>'+
    renderTimetable(2,day.s.map(stop=>({time:day2Range(stop),duration:day2Duration(stop),place:stop.n,status:day2Status(stop),transfer:DAY2_DETAILS[stop.t].transfer})))+
    '<section id="day2-map" hidden>'+day2Map(day)+'</section>'+
    ginzaShoppingHTML()+
    '<dialog class="day2-detail-panel" aria-labelledby="day2-panel-title"><div class="day2-panel-shell">'+
    '<header class="day2-panel-header"><h2 id="day2-panel-title"></h2><button type="button" class="day2-panel-close" aria-label="상세 닫기" autofocus>×</button></header>'+
    '<div class="day2-panel-content"></div></div></dialog>'+
    '<div class="pn"><a href="#day1"><small>← 이전</small><b>1일차 '+esc(D[0].area)+'</b></a><a class="nx" href="#day3"><small>다음 →</small><b>3일차 '+esc(D[2].area)+'</b></a></div></div></section>';
}

function initDay2() {
  const section=document.getElementById('v-day2');
  const modes=[...section.querySelectorAll('[data-day2-mode]')];
  const panel=section.querySelector('.day2-detail-panel');
  const panelTitle=panel.querySelector('h2');
  const panelBody=panel.querySelector('.day2-panel-content');
  panel.querySelector('.day2-panel-close').addEventListener('click',()=>panel.close());
  panel.addEventListener('click',event=>{if(event.target===panel)panel.close();});
  function openDetail(index,trigger) {
    const stop=D[1].s[index];
    const detail=DAY2_DETAILS[stop.t];
    const query=day2MapQuery(stop);
    panelTitle.textContent=stop.n;
    const reference=detail.photos?.at(detail.panelPhotoIndex ?? -1) || gal(stop).slice(-1).map(path=>[path,stop.n])[0];
    const photo=detail.panelPhoto || (reference && {src:reference[0],alt:reference[1]});
    panelBody.innerHTML='<p class="day2-panel-meta">'+esc(day2Range(stop)+' · '+day2Status(stop))+'</p>'+
      (stop.j?'<p class="jp" lang="ja">'+esc(stop.j)+'</p>':'')+
      (photo?'<figure class="day2-panel-photo"><img src="'+esc(photo.src)+'" alt="'+esc(photo.alt)+'"><figcaption>'+esc(detail.panelPhoto?'아사쿠사 문화관광센터 외관 · 오전 참고 사진':photo.alt)+(photo.credit?'<br>'+day2External(photo.credit,photo.source)+' · '+day2External('라이선스','https://creativecommons.org/licenses/by-sa/4.0/'):'')+'</figcaption></figure>':'')+
      '<section><h3>어떤 곳인가요?</h3><p>'+esc(detail.about)+'</p></section>'+
      (detail.architect?'<section><h3>구마 겐고는 누구인가요?</h3><p>'+esc(detail.architect)+'</p><div class="day2-links">'+detail.architectLinks.map(([label,url])=>day2External(label,url)).join('')+'</div></section>':'')+
      (detail.context?'<section><h3>'+esc(detail.context.title)+'</h3><p>'+esc(detail.context.text)+'</p></section>':'')+
      (detail.insights?detail.insights.map(item=>'<section class="story-insight"><h3>'+esc(item.title)+'</h3><p>'+esc(item.text)+'</p></section>').join(''):'')+
      '<section><h3>가서 뭘 보면 좋나요?</h3><p>'+esc(detail.visit)+'</p></section>'+
      '<section><h3>방문 정보</h3><dl class="day2-facts">'+[
        ['영업시간',detail.hours],['입장료',detail.fee],['체류',day2Duration(stop)],['다음 이동',detail.transfer]
      ].map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+esc(value||'미확인')+'</dd></div>').join('')+'</dl></section>'+
      '<div class="day2-links">'+(detail.site?day2External('공식 안내',detail.site):'')+
      (query?day2External('구글 지도',gm({...stop,q:query})):'')+
      [...(stop.sources||[]),...(detail.links||[])].map(([label,url])=>day2External(label,url)).join('')+'</div>';
    trigger.focus({preventScroll:true});
    panel.showModal();
    panelBody.scrollTop=0;
  }
  const locationSelect=section.querySelector('#day2-location');
  const routeMap=section.querySelector('#day2-route-map');
  const selection=section.querySelector('#day2-map-selection');
  const stops=D[1].s.filter(day2MapQuery);
  const markers=new Map();
  let map;
  
  function fitRoute() {
    map.invalidateSize();
    map.fitBounds(stops.filter(stop=>stop.ll).map(stop=>stop.ll),{padding:[30,30],maxZoom:16});
  }
  function showRoute() {
    const leaflet=window.L;
    if (!leaflet?.map) {
      routeMap.textContent='경로 지도를 불러오지 못했습니다. 위 구글 지도 길찾기 링크를 이용할 수 있습니다.';
      return;
    }
    if (map) {
      map.invalidateSize();
      return;
    }
    map=leaflet.map(routeMap,{scrollWheelZoom:true});
    leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
      maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · <a href="https://routing.openstreetmap.de/about.html">FOSSGIS routing</a>'
    }).addTo(map);
    leaflet.polyline(DAY2_WALK_LINE,{color:'#fff',weight:9,interactive:false}).addTo(map);
    leaflet.polyline(DAY2_WALK_LINE,{color:'#bb102c',weight:5,interactive:false,className:'day2-walk-line'}).addTo(map);
    stops.filter(stop=>stop.k).forEach(stop=>{
      const icon=leaflet.divIcon({className:'day2-route-pin',html:String(stop.k),iconSize:[26,26],iconAnchor:[13,13],popupAnchor:[0,-13]});
      const marker=leaflet.marker(stop.ll,{icon,title:stop.k+'. '+stop.n,alt:stop.n,itineraryIndex:D[1].s.indexOf(stop)}).addTo(map);
      marker.bindPopup('<strong>'+esc(stop.k+' · '+stop.n)+'</strong><br>'+esc(day2Range(stop))+'<p>'+esc(DAY2_DETAILS[stop.t].transfer)+'</p>'+day2External('구글 지도',gm(stop)));
      marker.on('click',()=>{locationSelect.value=day2MapQuery(stop);});
      markers.set(day2MapQuery(stop),marker);
    });
    // Route-engine times between the numbered pins, excluding stops and queues.
    const legLabels=[
      [[35.71095,139.79639],1,[79,6],'09:20','09:40'],
      [[35.71145,139.79640],1,[10,21],'09:40','09:50'],
      [[35.71319,139.79658],5,[74,9],'09:50','10:20'],
      [[35.71259,139.79652],11,[-8,12],'10:20','11:30'],
      [[35.70987,139.79779],6,[68,-9],'11:30','13:00'],
      [[35.71025,139.79912],4,[22,27],'13:00','13:20']
    ];
    legLabels.forEach(([point,minutes,anchor,fromTime,toTime])=>{
      const from=stops.find(stop=>stop.t===fromTime), to=stops.find(stop=>stop.t===toTime);
      if(!from?.k || !to?.k)return;
      const description=from.k+'번 → '+to.k+'번 도보 약 '+minutes+'분';
      const icon=leaflet.divIcon({
        className:'day2-route-duration',
        html:'<span>'+minutes+'분</span>',
        iconSize:[45,22],
        iconAnchor:anchor
      });
      leaflet.marker(point,{icon,title:description,alt:description,interactive:false,keyboard:false}).addTo(map);
    });
    fitRoute();
    section.dispatchEvent(new CustomEvent('itinerary-map-ready',{detail:map}));
  }
  function showMode(mode) {
    modes.forEach(button=>{
      const selected=button.dataset.day2Mode===mode;
      button.setAttribute('aria-pressed',String(selected));
      document.getElementById(button.getAttribute('aria-controls')).hidden=!selected;
    });
    if (mode==='map') showRoute();
  }
  function showLocation(query) {
    locationSelect.value=query;
    const stop=stops.find(item=>day2MapQuery(item)===query);
    selection.innerHTML=stop?day2External(stop.n+' 구글 지도',gm({...stop,q:query})):'';
    if (!map) return;
    if (!query) {
      map.closePopup();
      fitRoute();
      return;
    }
    const marker=markers.get(query);
    if (marker) {
      map.setView(marker.getLatLng(),17);
      marker.openPopup();
    } else {
      map.closePopup();
    }
  }
  locationSelect.addEventListener('change',()=>showLocation(locationSelect.value));
  section.addEventListener('click',event=>{
    const button=event.target.closest('button');
    const card=event.target.closest('[data-day2-stop]');
    if (button?.dataset.day2Detail !== undefined) {
      openDetail(Number(button.dataset.day2Detail),button);
      return;
    }
    if (card&&!event.target.closest('a,button')&&!window.getSelection()?.toString()) {
      openDetail(Number(card.dataset.day2Stop),card.querySelector('[data-day2-detail]'));
      return;
    }
    if (!button) return;
    const {day2Mode,day2Card,day2Location}=button.dataset;
    if (day2Mode) showMode(day2Mode);
    if (day2Card !== undefined) {
      showMode('curation');
      document.getElementById('day2-stop-'+day2Card).focus();
    }
    if (day2Location !== undefined) {
      showLocation(day2Location);
      locationSelect.focus();
    }
  });
}

const itineraries = createItineraryViews({days:D, escape:esc, themeIntro, storyHTML, external:day2External, renderTimetable});
const dayHTML = (day,index) => index === 1 ? day2HTML(day) : itineraries.render(day,index+1);
const moreHTML=p=>p.more?'<ul class="more">'+p.more.map(m=>'<li>'+esc(m).replace(/&lt;b&gt;(.*?)&lt;\/b&gt;/,'<b>$1</b>')+'</li>').join('')+'</ul>':'';
const gal=p=>{const a=[];if(has(p.img))a.push('img/'+p.img+'.jpg');if(p.photo)a.push(p.photo);(GAL[p.g]||[]).forEach(f=>{if(a.length<4)a.push('img/g/'+f+'.jpg');});return a;};
const L=a=>a&&a.length?'<ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'';
const gq=(q,id)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q)+(id?'&query_place_id='+id:'');
function foodCard(f){const secs=[['뭐하는 곳','<p>'+esc(f.w)+'</p>'],['왜 골랐나','<p>'+esc(f.y)+'</p>'],['먹어 볼 것',L(f.d)],['알아 둘 것',L(f.tp)]];return '<article class="dc2">'+(f.imgs.length?'<div class="gal n'+f.imgs.length+'">'+f.imgs.map((x,i)=>'<img loading="lazy" src="'+imgURL(x)+'" alt="'+esc(f.k)+' 사진 '+(i+1)+'">').join('')+'</div>':'')+'<div class="dhd"><div><p class="dt">'+esc(f.area)+' · '+esc(f.price)+'</p><h3>'+esc(f.k)+'</h3><span class="jp" lang="ja">'+esc(f.j)+'</span><div class="tags">'+(f.preferred?['우선 후보',...f.tags.filter(t=>t!=='우선 후보')]:f.tags).map(t=>'<span class="tag">'+esc(t)+'</span>').join('')+'</div><div class="rt"><a class="rtg" href="'+gq(f.q,f.pid)+'" target="_blank" rel="noopener"><small>구글맵</small><b>★ '+(typeof f.g[0]==='number'?f.g[0].toFixed(1):'미확인')+'</b><span>리뷰 '+f.g[1]+'</span></a><a class="rtt" href="'+f.tl+'" target="_blank" rel="noopener"><small>타베로그</small><b>'+(typeof f.tb[0]==='number'?f.tb[0].toFixed(2):'미확인')+'</b><span>리뷰 '+f.tb[1]+'</span></a></div></div><div class="dbt">'+(f.home?'<a class="btn" style="--c:#1a73e8" href="'+f.home+'" target="_blank" rel="noopener">공식 홈페이지</a>':'')+(f.rsv?'<a class="btn" style="--c:#e8590c" href="'+f.rsv+'" target="_blank" rel="noopener">'+esc(f.reservationLabel||'예약하기')+'</a>':'')+'<a class="btn" style="--c:#b8001f" href="'+f.tl+'" target="_blank" rel="noopener">타베로그</a><a class="btn ghost" href="'+gq(f.q,f.pid)+'" target="_blank" rel="noopener">'+PIN+' 구글 지도</a></div></div><div class="secs">'+secs.map(x=>'<section class="sec"><h4>'+x[0]+'</h4>'+x[1]+'</section>').join('')+researchEvidence(f)+'</div></article>';}

// Compact catalogue: card / list, on-demand detail, persistent shortlist.
const savedCandidates=(()=>{try{return JSON.parse(localStorage.getItem('tokyo-candidates-v2')||'{}')||{}}catch(e){return {}}})();
const candidateKey=(type,item)=>type+':'+(type==='food'?item.n+'|'+item.q:(item.saveKey||item.url));
const candidateData={food:FOOD,stay:null};
const isSaved=(type,item)=>!!savedCandidates[candidateKey(type,item)];
const saveBtn=(type,item,i)=>'<button type="button" class="cat-heart'+(isSaved(type,item)?' chosen':'')+'" data-save="'+type+':'+i+'" aria-label="관심 후보 '+(isSaved(type,item)?'해제':'저장')+'" aria-pressed="'+isSaved(type,item)+'">'+(isSaved(type,item)?'♥':'♡')+'</button>';
const catPhoto=(type,item,i)=>{const pics=type==='food'?item.imgs:(item.imgs||[]);return '<div class="cat-photo"><button type="button" class="cat-open cat-image" data-detail="'+type+':'+i+'" aria-label="'+esc(type==='food'?item.k:item.name)+' 상세보기">'+(pics.length?'<img loading="lazy" decoding="async" src="'+esc(imgURL(pics[0]))+'" alt="'+esc(type==='food'?item.k:item.name)+'" onerror="this.hidden=true;this.parentElement.classList.add(\'image-missing\')"><span class="photo-fallback">사진 확인 필요</span>':'<span class="photo-fallback">사진 미등록</span>')+'</button>'+saveBtn(type,item,i)+(pics.length>1?'<span class="cat-photo-count">'+pics.length+'장</span>':'')+'</div>';};
const catFilter=(id,items,label)=>'<select id="'+id+'" aria-label="'+label+'"><option value="">'+label+'</option>'+items.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('')+'</select>';
const catLayout=type=>'<div class="cat-layout" role="group" aria-label="보기 방식"><button type="button" data-layout="'+type+':grid" aria-pressed="true">▦ 카드</button><button type="button" data-layout="'+type+':list" aria-pressed="false">☰ 목록</button></div>';
const catDetailShell='<dialog id="candidate-dialog" class="cat-dialog" aria-label="후보 상세"><div class="cat-dialog-head"><strong id="candidate-dialog-title">상세 정보</strong><button type="button" id="candidate-close" aria-label="닫기">×</button></div><div id="candidate-dialog-body" class="cat-dialog-body"></div></dialog>';
function catPrice(f){const p=String(f.price||'');const n=p.replace(/,/g,'').match(/(?:¥|￥|엔\s*)\s*(\d+)/);return n?+n[1]:Infinity;}
const ratingText=(x,d)=>typeof x==='number'?x.toFixed(d):'—';
const foodTier=f=>f.tier||(f.tb[0]==null?'평점 확인 필요':f.tb[0]>=3.5?'미식 우선 후보':f.tb[0]>=3.3?'일반 맛집 후보':'브랜드 체험·동선용');
function foodTile(f){const i=FOOD.indexOf(f);return '<article class="cat-card">'+catPhoto('food',f,i)+'<div class="cat-body"><div class="cat-meta">'+esc(f.area)+' · '+esc(f.cat)+'</div><button type="button" class="cat-name cat-open" data-detail="food:'+i+'">'+esc(f.k)+'</button><div class="cat-ratings"><a href="'+gq(f.q,f.pid)+'" target="_blank" rel="noopener"><small>Google</small> <b>'+ratingText(f.g[0],1)+'</b></a><a href="'+esc(f.tl)+'" target="_blank" rel="noopener"><small>타베로그 ★</small> <b>'+ratingText(f.tb[0],2)+'</b></a></div><div class="cat-tier">'+esc(foodTier(f))+'</div><div class="cat-why"><b>추천 이유</b> '+esc(f.y||'추천 사유 확인 필요')+'</div><div class="cat-bottom"><strong>'+esc(f.price||'가격 미확인')+'</strong><button class="cat-link" type="button" data-detail="food:'+i+'">상세 ›</button></div></div></article>';}
const foodCats=[...new Set(FOOD.map(f=>f.cat))].sort((a,b)=>a.localeCompare(b,'ko'));
const foodFacilities=[...new Set(FOOD.map(f=>f.facility).filter(Boolean))];
const foodAreas=[...new Set(FOOD.map(f=>f.area).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ko'));
const foodHTML='<section class="view cat-view" id="v-food"><div class="wrap cat-shell"><header class="cat-heading"><div><p class="cat-kicker">WHERE TO EAT</p><h1>식당 후보</h1><p>맛집 · 쇼핑몰 입점 식당 · 일본 대표 외식 브랜드</p></div><div class="cat-trip">12.10 – 12.13 · 3박 4일</div></header><div id="food-controls" class="cat-toolbar"><div class="cat-searchrow"><input id="food-search" type="search" placeholder="식당명, 지역, 메뉴 검색" aria-label="식당 검색">'+catLayout('food')+'</div><div class="cat-filters">'+catFilter('food-category',foodCats,'음식 종류')+catFilter('food-area',foodAreas,'지역')+catFilter('food-facility',foodFacilities,'쇼핑몰')+'<select id="food-tier" aria-label="맛집 기준"><option value="">전체 등급</option><option value="good">타베로그 3.3 이상</option><option value="best">타베로그 3.5 이상</option><option value="low">3.3 미만</option><option value="unknown">평점 미확인</option><option value="closed">폐점·대체 필요</option><option value="excluded">이번 여행 제외</option></select><select id="food-sort" aria-label="정렬"><option value="priority">추천순</option><option value="tabelog">타베로그 높은 순</option><option value="google">구글맵 높은 순</option><option value="price">가격 낮은 순</option><option value="stores">일본 매장 수 순</option><option value="category">음식 종류별</option></select><label class="cat-check"><input type="checkbox" id="food-priority"> 우선 후보</label><label class="cat-check"><input type="checkbox" id="food-saved"> 관심 후보</label><button type="button" class="cat-reset" data-reset="food">초기화</button></div></div><div class="cat-result-head"><strong id="food-count"></strong><span>평점·가격은 조사 참고값 · 미확인 정보는 —</span></div><div id="food-results" class="cat-grid"></div></div></section>';
function renderFood(){const q=document.getElementById('food-search').value.trim().toLowerCase(),cat=document.getElementById('food-category').value,area=document.getElementById('food-area').value,facility=document.getElementById('food-facility').value,sort=document.getElementById('food-sort').value,tier=document.getElementById('food-tier').value,priority=document.getElementById('food-priority').checked,saved=document.getElementById('food-saved').checked;const tierOK=f=>(tier==='excluded'&&f.excludedFromTrip)||!tier||(tier==='good'&&f.tb[0]!=null&&f.tb[0]>=3.3&&!f.unavailable)||(tier==='best'&&f.tb[0]!=null&&f.tb[0]>=3.5&&!f.unavailable)||(tier==='low'&&f.tb[0]!=null&&f.tb[0]<3.3&&!f.unavailable)||(tier==='unknown'&&f.tb[0]==null&&!f.unavailable)||(tier==='closed'&&f.unavailable);const items=FOOD.filter(f=>(!f.excludedFromTrip||tier==='excluded')&&(!cat||f.cat===cat)&&(!area||f.area===area)&&(!facility||f.facility===facility)&&(!priority||f.preferred)&&(!saved||isSaved('food',f))&&tierOK(f)&&(!q||[f.k,f.j,f.area,f.cat,f.facility,...f.d].join(' ').toLowerCase().includes(q)));const score=f=>sort==='stores'?(f.stores??-1):sort==='google'?(f.g[0]??-1):sort==='tabelog'?(f.tb[0]??-1):(f.unavailable?-1000:(f.tb[0]??-1)+Number(!!f.preferred)*10);items.sort((a,b)=>sort==='category'?a.cat.localeCompare(b.cat,'ko'):sort==='price'?catPrice(a)-catPrice(b):score(b)-score(a));document.getElementById('food-count').textContent=items.length+' / '+FOOD.length+'개 식당';document.getElementById('food-results').innerHTML=items.map(foodTile).join('')||'<p class="cat-empty">조건에 맞는 후보가 없어요. 필터를 초기화해 보세요.</p>';}

const walkVideos = {
  sherlock: {channel:'셜록현준', title:'도쿄에서 가장 많은 건축을 볼 수 있는 거리', id:'4Q4Pifj0t9E'},
  omote: {channel:'풀어봤어X', title:'오모테산도는 여전히 오모테산도고 도쿄는 여전히 건축이야', id:'IFBCdK4-FUc'},
  shibuya: {channel:'풀어봤어X', title:'안도 다다오가 북치고 장구치는 곳, 도쿄 시부야', id:'Kk_zEgXrXeY'},
  ginza: {channel:'풀어봤어X', title:'도쿄 올드머니의 상징 긴자', id:'zHiMkbqTHJU'},
  asakusa: {channel:'풀어봤어X', title:'누가 아사쿠사를 묻거든, 고개를 들어 지붕을 보게 하라', id:'STp0ugXlXfY'},
  azabu: {channel:'풀어봤어X', title:'아자부다이 힐스가 도쿄 최고의 부촌인 이유', id:'xX4IXlV5i8M'},
  midtown: {channel:'풀어봤어X', title:'아카사카와 롯폰기, 도쿄 미드타운', id:'LXqF08KvKdw', chapter:true},
  design: {channel:'풀어봤어X', title:'일본 최고의 디자이너가 미술관 대신 만든 곳, 21_21 DESIGN SIGHT', id:'g3MTFHH8bWc', chapter:true},
  nact: {channel:'풀어봤어X', title:'도쿄 최고의 미술관에는 소장품이 단 하나도 없다?', id:'9Y38r0HGjCs', chapter:true},
  ueno: {channel:'풀어봤어X', title:'일본은 어떻게 세계 건축 강국이 되었을까?', id:'4xBYEVitri4', chapter:true}
};

const walkPlaces = {
  omokado: {
    n:'도큐 플라자 오모카도', j:'東急プラザ表参道 オモカド', q:'Tokyu Plaza Omotesando Omokado',
    a:'나카무라 히로시 / NAP (2012)', img:'img/omokado.jpg',
    why:'하라주쿠 사거리에서 거울 터널과 옥상 정원을 한 번에 볼 수 있습니다. 풀어봤어X는 거리의 보행자를 3층 공용 진입부로 끌어올리고, 옥상의 나무까지 길의 녹음을 잇는 방식을 짚었습니다.',
    see:'길에서 거울 입구를 올려다본 뒤 6층 옥상에 올라가 보세요. 정원이 사거리 쪽보다 안쪽을 향해 열리는 점도 하라카도와 비교할 만합니다.',
    visit:'15–20분 · 3일차 오모카도 일정에 붙이기',
    videos:[['omote','1:13'],['sherlock','32:07']],
    official:'https://tokyu-plaza.com/omokado/'
  },
  harakado: {
    n:'도큐 플라자 하라카도', j:'東急プラザ原宿 ハラカド', q:'Tokyu Plaza Harajuku Harakado',
    a:'2024년 개장',
    why:'같은 사거리에서 두 리뷰가 엇갈린 곳입니다. 셜록현준은 계단식 옥상 녹지가 교차로의 빈 공간까지 시야에 끌어들이는 점을 높이 봤습니다. 풀어봤어X는 옥상의 개방감은 좋았지만 저층부의 좁은 진입 동선과 촘촘한 배치가 피곤했다고 평가했습니다.',
    see:'이번 일정에서는 맞은편 오모카도 옥상과 사거리에서 하라카도의 계단식 옥상과 입면을 바라보세요.',
    visit:'12/12 옥상은 행사 정리권 소지자만 입장 · 외관 관람',
    videos:[['omote','3:54'],['omote','4:32'],['sherlock','33:38']],
    official:'https://www.tokyu-plaza.com/harakado/information/detail/85'
  },
  gyre: {
    n:'GYRE', j:'ジャイル', q:'GYRE Omotesando', a:'MVRDV · 다케나카공무점 (2007)',
    why:'층을 조금씩 돌려 쌓아 생긴 바깥 공간을 테라스와 계단으로 연결했습니다. 건물에 붙은 보행로가 거리의 경험을 위층까지 이어줍니다.',
    see:'모서리에서 위를 보며 층마다 돌출되는 방향과 테라스의 폭이 어떻게 달라지는지 보세요.',
    visit:'10:53 무렵 · 디올·루이비통과 함께 외관', official:'https://mvrdv.com/projects/105/gyre'
  },
  vuitton: {
    n:'루이비통 오모테산도', j:'ルイ・ヴィトン表参道', q:'Louis Vuitton Omotesando', a:'아오키 준 (2002)',
    why:'직육면체 사이의 틈에 구조를 넣어 상자를 불규칙하게 쌓았습니다. 금속망과 유리 같은 서로 다른 재료가 브랜드의 여러 진열 공간을 거리에서 읽히게 합니다.',
    see:'보도에서 한두 걸음씩 옮기며 금속망과 유리에 비친 빛의 차이를 보세요.',
    visit:'GYRE·디올과 함께 외관', official:'https://www.aokijun.com/en/works/louis-vuitton-omotesando/'
  },
  hills: {
    base:'오모테산도 힐즈',
    why:'안도 다다오가 느티나무 가로수의 높이에 맞춰 건물 높이를 낮추고 실내 매장을 지하로 확장했습니다. 셜록현준이 설명한 대로, 거리의 경사가 실내 경사로에서 반복됩니다.',
    see:'중앙 아트리움에서 램프 한 구간을 걸어 보고, 바깥 동쪽 끝에서 옛 도준카이 아파트의 모습을 재현한 동도 확인하세요.',
    visit:'11:07–11:42 · 중앙 아트리움과 램프 내부 관람',
    videos:[['sherlock','28:24']], official:'https://www.omotesandohills.com/information/about/architect.html'
  },
  dior: {
    base:'디올 오모테산도',
    why:'셜록현준이 주목한 것은 겉의 평평한 유리와 안쪽의 물결 패널이 겹쳐 보이는 깊이감입니다. 오모테산도 힐즈 바로 근처라 짧게 비교하기 좋습니다.',
    see:'정면과 비스듬한 각도에서 각각 보면 안쪽 패널이 천처럼 달라 보입니다.',
    visit:'5분 · 외관',
    videos:[['sherlock','30:10']]
  },
  tods: {
    base:'토즈 오모테산도 빌딩', n:'보테가 베네타 오모테산도 · 옛 토즈 빌딩',
    j:'ボッテガ・ヴェネタ 表参道', q:'Bottega Veneta Omotesando',
    why:'두 채널 모두 이토 도요가 느티나무 가지를 콘크리트 외벽의 구조로 풀었다는 점을 짚었습니다. 오모테산도의 가로수가 건물의 형태와 구조를 함께 바꾼 사례입니다.',
    see:'길 건너편에서 실제 가지와 X자 외벽을 겹쳐 보고, 옆 BOSS의 잘록한 원통형 외벽이 보테가의 측면을 얼마나 드러내는지 확인하세요.',
    visit:'5–10분 · 외관 · BOSS와 한 번에',
    videos:[['sherlock','25:34'],['omote','6:40']],
    official:'https://www.kering.com/en/news/kering-opens-new-japan-headquarters-in-omotesando-tokyo/'
  },
  boss: {
    n:'오모테산도 케야키 빌딩 · BOSS', j:'表参道けやきビル', q:'BOSS Store Omotesando', a:'단 노리히코 (2013)',
    why:'몸통이 잘록한 유리 입면 덕분에 옆 건물의 측면이 드러납니다. 이토 도요의 가지 구조를 정면과 측면에서 함께 읽기 좋은 위치입니다.',
    see:'옛 토즈 빌딩과 BOSS가 한 화면에 들어오는 건너편 보도에서 두 외벽을 비교해 보세요.',
    visit:'11:46 옛 토즈 빌딩과 함께 외관', official:'https://asset.japan.travel/image/upload/v1749638073/pdf/2025_TIC/202506/Contemporary_Works_by_Well-known_Architects_In_The_Omotesando_Area.pdf'
  },
  one: {
    n:'원 오모테산도', j:'ONE表参道', q:'One Omotesando Tokyo', a:'구마 겐고 (2003)',
    why:'루이비통 재팬 업무용으로 계획한 사무·상업 복합건물입니다. 거리 쪽에 CASA LOEWE 플래그십이 있고, 구마 겐고의 낙엽송 격자가 유리 외벽을 덮습니다.',
    see:'교차로에서 볼 때와 바로 아래에서 볼 때 목재가 얼마나 두껍고 깊게 느껴지는지 비교하세요.',
    visit:'5분 · 외관',
    videos:[['omote','8:19']], official:'https://kkaa.co.jp/en/project/one-omotesando/'
  },
  spiral: {
    n:'스파이럴', j:'スパイラル', q:'Spiral Aoyama', a:'마키 후미히코 (1985)',
    why:'와코루가 열고 와코루 아트센터가 운영하는 복합문화시설입니다. 1층에는 갤러리와 카페, 2층에는 디자인숍, 3층에는 공연·행사 공간이 있습니다.',
    see:'아오야마도리에서 원형과 계단형 윤곽, 알루미늄과 유리의 경계를 찾아보세요.',
    visit:'11:55 원 오모테산도와 함께 외관', official:'https://www.maki-and-associates.co.jp/projects/SAC?lang=en'
  },
  sunny: {
    n:'써니힐스 미나미아오야마', j:'サニーヒルズ南青山', q:'SunnyHills Minami Aoyama', a:'구마 겐고 (2013)',
    why:'전통 목재 접합법 지고쿠구미를 3차원 구조로 확장해 가느다란 목재가 촘촘히 얽힌 외피를 만들었습니다.',
    see:'골목 모서리에서 목재가 교차하는 각도와 격자 사이로 거리와 건물 내부가 번갈아 비치는 모습을 봅니다.',
    visit:'선택 도보 우회 · 프라다와 네즈 사이 약 15–20분 추가', official:'https://kkaa.co.jp/en/project/sunnyhills-at-minami-aoyama/'
  },
  prada: {
    base:'프라다 아오야마', n:'프라다 아오야마 · 맞은편 미우미우',
    why:'두 매장 모두 헤르조그 & 드 뫼롱 설계인데, 프라다는 오목·볼록·평면 유리가 섞인 격자이고 미우미우는 살짝 열린 금속 상자처럼 보입니다. 같은 설계자가 브랜드마다 거리에서 보이는 정도를 다르게 조절한 사례입니다.',
    see:'프라다는 모서리에서 유리에 비치는 풍경을 보고, 미우미우는 비스듬히 서서 들어 올린 듯한 금속 외벽 아래의 입구를 보세요.',
    visit:'12:04 · 프라다와 미우미우 모두 외관 관람',
    videos:[['sherlock','19:28'],['sherlock','20:17']]
  },
  nezu: {
    base:'네즈 미술관',
    why:'셜록현준이 좋아한 것은 대나무와 깊은 처마를 따라 도시 밖으로 빠져나가는 듯한 진입 동선과, 건물 뒤로 내려가는 정원입니다. 이날은 외관과 대나무 진입로를 보고 정원 속 카페에 들릅니다.',
    see:'길에서 바로 입구로 자르지 말고 대나무 길을 끝까지 걸은 뒤, 정원으로 내려가며 처마와 지형이 어떻게 연결되는지 보세요.',
    visit:'12:15–12:40 · 외관과 NEZUCAFÉ · 카페 이용도 입장권 필요 (온라인 ¥1,400 / 현장 ¥1,600)',
    videos:[['sherlock','1:07']], official:'https://www.nezu-muse.or.jp/jp/visit/cafe/'
  },
  miyashita: {
    n:'미야시타 파크', j:'渋谷区立宮下公園', q:'Miyashita Park Shibuya', a:'닛켄설계 · 다케나카공무점 (2020)',
    why:'풀어봤어X는 선로 옆 고가 공원의 성격을 유지하면서 아래에 상업시설을 쌓고 여러 입구로 옥상까지 자연스럽게 보내는 방식을 봤습니다. 캣스트리트에서 걸어 들어와 옥상으로 올라가면 거리와 공원의 높이 차이를 체험할 수 있습니다.',
    see:'길에서 한쪽 입구로 올라간 뒤 옥상 보행로를 따라 아치와 철길을 함께 보세요.',
    visit:'14:15 · 시부야 점심 후 · 공원 08:00–23:00',
    videos:[['shibuya','1:26']], official:'https://www.seibu-la.co.jp/park/miyashita-park/about/'
  },
  hachiko: {
    n:'시부야역 하치코 출구 · 스크램블 교차로', j:'渋谷駅 ハチ公口・ハチ公広場', q:'JR Shibuya Station Hachiko Exit',
    why:'하치코 광장에서는 역 출구와 상업가로에서 나온 사람들이 신호 한 번에 한 공간을 공유합니다. 교차로 주변은 미야시타 파크의 길게 이어지는 보행 공간과 밀도와 속도가 다릅니다.',
    see:'14:45에 하치코 광장에서 지상 장면을 보고, 스크램블 스퀘어 동관 17층의 5 CROSSTIES COFFEE에서 교차로를 내려다보세요. 카페는 2층 오피스 입구에서 로비행 엘리베이터로 갑니다.',
    visit:'14:45 하치코 광장 · 15:10 촬영 · 카페 토요일 10:30–18:00',
    official:'https://shop.jr-cross.co.jp/eki/spot/detail?code=f1685'
  },
  station: {
    n:'시부야역 후쿠토신선·도요코선 구역', j:'渋谷駅（副都心線・東横線）', q:'Shibuya Station Fukutoshin Line',
    a:'안도 다다오 (후쿠토신선 역 공간)',
    why:'쇼핑몰에서 본 안도의 설계를 매일 쓰는 교통 공간과 비교할 수 있습니다. 풀어봤어X는 삭막해지기 쉬운 통근 공간에 개방감을 주려는 의도에 주목했습니다.',
    see:'해당 노선을 이용할 때 개찰과 승강장을 오가는 구간에서 층을 가로지르는 천장과 타원형 공간을 올려다보세요.',
    visit:'5–10분 · 해당 노선을 이용할 때만',
    videos:[['shibuya','9:40']]
  },
  keyaki: {
    base:'롯폰기 힐즈 모리 타워', n:'롯폰기 힐즈 · 게야키자카', j:'六本木けやき坂通り', q:'Roppongi Keyakizaka Street',
    why:'3일차 17시 점등에 맞춘 동선입니다. 경사진 가로수길과 도쿄타워 축을 통해 단지의 건물 사이로 거리의 원경이 열리는 방식을 보기 좋습니다.',
    see:'상단 보도에서 가로수 사이로 타워가 보이는 방향을 보고, 이동하면서 원경이 열리고 닫히는 모습을 비교하세요.',
    visit:'15–20분 · 12/12 저녁 · 기간 및 장소는 모리빌딩 공식 안내',
    official:'https://www.mori.co.jp/press/release/260930_1/'
  },
  azabu: {
    base:'아자부다이 힐즈', n:'아자부다이 힐즈 · 가든 플라자와 중앙광장', q:'Azabudai Hills Garden Plaza',
    a:'저층부·공공 공간 헤더윅 스튜디오 / 모리 JP 타워 펠리 클라크 앤 파트너스',
    why:'풀어봤어X는 초고층 아래 상업시설의 지붕과 외벽을 조경에 연결해 다시 거리처럼 걸을 수 있게 한 점에 주목했습니다. 해 지기 전에 보면 타워와 낮은 보행 공간의 재료와 높이 차이가 뚜렷합니다.',
    see:'가미야초 5번 출구에서 가든 플라자 B의 낮은 레벨을 지나 중앙광장으로 걸으며 곡선 격자와 식재를 보세요.',
    visit:'16:00 · 가든 플라자와 중앙광장 · 16:45 전후 롯폰기로 이동',
    videos:[['azabu','4:55'],['azabu','5:57']],
    official:'https://heatherwick.com/project/azabudai-hills/'
  },
  design: {
    base:'21_21 디자인 사이트',
    why:'이세이 미야케의 한 장의 천이라는 발상에서 안도 다다오가 접힌 철판 지붕을 구상했습니다. 오모테산도 힐즈와 함께 보면 같은 건축가가 서로 다른 이유로 건물을 낮춘 방식을 비교할 수 있습니다.',
    see:'미드타운 정원에서 지붕선만 보이는 위치에 서 본 뒤, 안으로 들어가 지하층 채광을 보세요.',
    visit:'25–45분 · 3일차 낮 일정과 교체할 때 · 통상 10:00–19:00, 입장 18:30까지. 전시 일정 확인',
    videos:[['design','7:35'],['midtown','8:00']], official:'https://2121designsight.jp/en/information/'
  },
  nact: {
    base:'국립신미술관',
    why:'상설 소장품 대신 전시를 위한 큰 공간을 마련한 미술관입니다. 유리 곡면과 큰 아트리움 자체를 보기 좋아 전시를 길게 볼 시간이 없어도 들를 만합니다.',
    see:'로비에서 유리 외벽과 역원뿔형 카페 구조가 만나는 풍경을 보고, 바깥으로 나와 곡선의 깊이를 비교하세요.',
    visit:'20–30분 · 3일차 낮에 여유가 생길 때 · 공용부 시간과 전시별 연장 운영은 공식 안내 확인',
    videos:[['nact','0:00']], official:'https://nact.jp/english/information/inquiry/'
  },
  asakusa: {
    base:'아사쿠사 문화관광센터',
    why:'풀어봤어X는 구마 겐고가 전통 단층집의 경사진 지붕을 여러 층에 쌓아 옛 동네의 낮은 스케일을 현대 건물에 남긴 점을 짚었습니다.',
    see:'카미나리몬 앞에서 경사진 지붕과 수직 목재 루버를 보고, 8층에서 카미나리몬→나카미세→센소지의 일직선 동선을 내려다보세요.',
    visit:'15–20분 · 2일차 오전 · 8층 무료 전망대 09:00–22:00',
    videos:[['asakusa','2:54']], official:'https://www.city.taito.lg.jp/bunka_kanko/kankoinfo/info/oyakudachi/kankocenter/a-tic-gaiyo.html'
  },
  sensoji: {
    n:'센소지 본당', j:'浅草寺 本堂', q:'Senso-ji Main Hall Asakusa', img:'img/g/sensoji0.jpg',
    why:'전통 지붕을 얹은 관광센터를 보고 나면 센소지 본당의 전통적 외형 뒤에 전후 재건 기술이 숨어 있다는 설명이 흥미롭습니다.',
    see:'나카미세 끝에서 본당 지붕을 먼저 보고, 관광센터에서 봤던 지붕과 크기·겹침을 비교하세요.',
    visit:'10–15분 · 2일차 센소지 일정 중',
    videos:[['asakusa','5:19']], official:'https://www.senso-ji.jp/english/'
  },
  ueno: {
    n:'국립서양미술관 본관', j:'国立西洋美術館 本館', q:'The National Museum of Western Art Ueno',
    a:'르 코르뷔지에 (1959)',
    why:'풀어봤어X가 마쓰카타 컬렉션에서 출발해 르 코르뷔지에와 일본 근대 건축의 연결을 다루는 장소입니다. 도쿄에서 유네스코 세계유산으로 등재된 그의 건축을 직접 걸어볼 수 있습니다.',
    see:'앞마당에서 들어가 19세기 홀의 높은 천장을 보고, 경사로가 위층 전시실로 시선을 어떻게 이끄는지 체험하세요.',
    visit:'45–60분 · 2일차 별도 대안 · 아사쿠사 이후 다른 구간을 줄일 때만',
    videos:[['ueno','8:22'],['ueno','10:42']], official:'https://www.nmwa.go.jp/en/about/building.html'
  },
  hermes: {
    base:'메종 에르메스',
    why:'풀어봤어X는 렌조 피아노의 유리 블록 외피를 저녁에 빛나는 등불로 읽었습니다. 긴자에서 시간이 짧을 때 옆 소니 파크의 콘크리트와 두 건물만 비교해도 볼 게 많습니다.',
    see:'스키야바시 교차로에서 유리 블록이 모서리를 돌아가는 모습과 내부 불빛이 퍼지는 방식을 보세요.',
    visit:'5–10분 · 외관 · 조명이 켜진 뒤 추천',
    videos:[['ginza','7:39']], official:'https://www.rpbw.com/project/maison-hermes'
  },
  sony: {
    base:'긴자 소니 파크',
    why:'2025년 정식 개장한 공공 공간으로, 에르메스와 바로 붙어 있습니다. 같은 교차로에서 은은하게 빛나는 유리 외피와 틈이 많은 콘크리트 건물을 비교할 수 있습니다.',
    see:'스키야바시에서 열린 지상층을 보고, 개방 시간이라면 계단을 따라 다른 층의 시야도 비교하세요.',
    visit:'10–15분 · 외관 중심으로도 가능 · 운영·행사는 공식 안내',
    official:'https://www.ginzasonypark.com/e/about/index.html'
  },
  lv: {
    base:'루이비통 긴자 나미키',
    why:'풀어봤어X가 설명한 유리 외벽의 물결은 보는 각도에 따라 빛과 색이 달라지는 게 핵심입니다. 쇼핑 없이도 골목 산책에서 볼 만합니다.',
    see:'나미키도리 건너편에서 정면과 사선으로 각각 몇 걸음 옮겨 보세요.',
    visit:'5분 · 외관', videos:[['ginza','6:38']]
  },
  mikimoto: {
    base:'미키모토 긴자 2',
    why:'풀어봤어X가 긴자 편 초반에 다룬 건물입니다. 이토 도요가 오모테산도에서는 나뭇가지 외벽을 만들고, 여기서는 창을 불규칙하게 배치해 다른 구조와 표정을 만들었습니다.',
    see:'정면에서 크기와 높이가 제각각인 창을 보고, 옛 토즈 빌딩과 떠올려 비교하세요.',
    visit:'5분 · 외관', videos:[['ginza','0:56']]
  },
  gsix: {
    base:'긴자 식스',
    why:'풀어봤어X는 두 블록을 합친 대형 시설에서 다니구치 요시오가 처마와 노렌을 참고해 거리 쪽 개별 매장의 정체성을 살린 점을 설명합니다.',
    see:'주오도리에서 1층 점포마다 다른 출입구와 처마선을 본 뒤, 안쪽 아트리움이나 옥상 정원에 올라가 보세요.',
    visit:'15–25분 · 옥상 정원 통상 07:00–23:00 · 날씨에 따라 제한 가능',
    videos:[['ginza','9:35']], official:'https://www.ginza6.tokyo/hours/'
  }
};

const walkAreas = [
  {
    id:'asakusa', name:'아사쿠사', day:2, slot:'12/11 금 · 오전', time:'25–35분',
    theme:'전통 지붕을 현대 건축에 옮기는 법',
    plan:'아침 동선의 관광센터와 센소지만 연결하면 됩니다. 관광센터 8층에서 길을 내려다본 뒤, 같은 길을 걸어 본당까지 가세요.',
    stops:['asakusa','sensoji'],
    route:['Asakusa Culture Tourist Information Center','Senso-ji Main Hall Asakusa']
  },
  {
    id:'omotesando', name:'하라주쿠 · 오모테산도 · 아오야마', day:3, slot:'12/12 토 · 오전~낮', time:'10:39–12:40',
    theme:'외벽과 가로수가 만드는 거리',
    plan:'메이지 신궁과 다케시타도리를 거친 뒤 하라주쿠 사거리에서 하라카도 외관과 오모카도 옥상을 봅니다. 아오야마 방향으로 올라가며 GYRE·디올·루이비통, 옛 토즈·BOSS, 원 오모테산도·스파이럴, 프라다·미우미우를 차례로 비교합니다. 명품 매장은 외관 관람으로 잡았고, 써니힐스는 시간 여유가 있을 때 골목으로 들르는 선택 코스입니다.',
    stops:['omokado','harakado','gyre','dior','vuitton','hills','tods','boss','one','spiral','prada','nezu','sunny'],
    route:['Tokyu Plaza Omotesando Omokado','Omotesando Hills','Bottega Veneta Omotesando','Prada Aoyama','Nezu Museum']
  },
  {
    id:'shibuya', name:'시부야', day:3, slot:'12/12 토 · 오후', time:'13:05–15:25',
    theme:'옥상 공원에서 스크램블 교차로까지',
    plan:'네즈 미술관에서 아오야마 골목과 캣스트리트 남쪽 구간을 지나 먼저 점심을 먹고, 미야시타 파크와 하치코 출구와 스크램블 스퀘어 동관 17층에서 교차로를 지상과 위에서 비교해 보세요.',
    stops:['miyashita','hachiko','station'], route:['Miyashita Park Shibuya','JR Shibuya Station Hachiko Exit','5 CROSSTIES COFFEE Shibuya Scramble Square']
  },
  {
    id:'minato', name:'아자부다이 · 롯폰기', day:3, slot:'12/12 토 · 늦은 오후~저녁', time:'16:00–18:05',
    theme:'거리와 정원을 고층 복합단지 안에 넣는 법',
    plan:'아자부다이의 저층부 격자와 중앙광장을 낮에 보고, 롯폰기 66플라자와 모리 정원을 거쳐 17시 이후 게야키자카를 걸으세요.',
    stops:['azabu','keyaki','design','nact'], route:['Azabudai Hills Garden Plaza','Azabudai Hills Central Green','Roppongi Hills 66 Plaza','Mohri Garden','Roppongi Keyakizaka Street']
  },
  {
    id:'ginza', name:'긴자 · 명품 거리', slot:'별도 선택 · 특히 저녁', time:'짧게 15–25분',
    theme:'유리와 콘크리트로 만드는 거리의 표정',
    plan:'이번 일정에서 긴자는 여유가 생길 때만 권합니다. 짧게는 스키야바시의 에르메스와 소니 파크를 묶으세요. 출국일 아침에 들른다면 츠키지와 가까운 긴자 식스 외관만 보고 공항 이동 시간을 확보하세요.',
    stops:['hermes','sony','lv','gsix','mikimoto'],
    route:['Maison Hermès Ginza','Ginza Sony Park','Louis Vuitton Ginza Namiki','GINZA SIX'],
    legacy:['샤넬 긴자','긴자노보 (옛 도큐플라자 긴자)','니콜라스 G. 하이에크 센터','가부키자']
  },
  {
    id:'ueno', name:'우에노', slot:'별도 선택 · 아사쿠사 일정과 교체', time:'관람 45–60분 + 이동',
    theme:'르 코르뷔지에의 건축을 직접 걷는 미술관',
    plan:'미술관을 더 보고 싶을 때의 대안입니다. 아사쿠사 일정이 길어지면 다음 방문으로 남겨 두세요.',
    stops:['ueno']
  }
];

const walkAnalysis = {
  "one": [
    "구마 겐고는 45cm 깊이의 낙엽송 집성목 부재로 유리 외벽을 지지하고 직사광선을 가렸습니다. 목재 수직선은 가로수 줄기의 반복을 닮고, 메이지 신궁으로 이어지는 거리의 목재 건축과도 호응합니다.",
    "루이비통 재팬 사무실로 계획된 건물의 거리 쪽에는 지금 CASA LOEWE가 자리합니다. 위쪽의 목재 격자와 매장 쪽의 반사 타일을 함께 보면, 2003년 건물과 이후에 꾸민 브랜드 공간이 가로수를 서로 다른 재료로 받아들이는 방식이 보입니다.",
    "LVMH · 현재 CASA LOEWE의 공간과 역할",
    "https://www.lvmh.com/en/news-lvmh/iconic-casa-loewe-omotesando-reopens-in-japan"
  ],
  "spiral": [
    "마키 후미히코는 갤러리, 카페, 아트리움, 홀을 연속된 산책길로 연결했습니다. 가운데 나선형 경사로를 걸으면 다른 층의 사람과 전시가 함께 시야에 들어옵니다. 외관에서는 여러 크기의 도형이 같은 건물에 모여 내부의 다양한 용도를 암시합니다.",
    "와코루 아트센터는 1층 전시와 카페, 2층 디자인·생활용품점, 3층 공연장을 운영합니다. 전시 관람객만 모이는 건물보다 방문 목적이 다양해 쇼핑이나 커피를 하러 온 사람도 전시를 접할 수 있습니다.",
    "스파이럴 · 현재 층별 운영 안내",
    "https://www.spiral.co.jp/shop_space/spiral"
  ],
  "harakado": [
    "도큐부동산은 3층에 창작자 플랫폼을 두고 스튜디오·갤러리·방송 기능을 편성했다. 옥상의 계단식 녹지는 교차로의 시야를 여러 높이에서 공유하게 한다. 건물 안에 작업할 자리와 바깥을 볼 자리를 모두 설계한 셈이다.",
    "이 프로젝트의 실험은 유동인구를 매장 매출뿐 아니라 구경·휴식·제작으로 연결하는 데 있다. 옥상에서는 소비 없이도 풍경을 공유할 수 있지만, 창작에 참여할 수 있는지는 프로그램과 이용 조건에 달려 있다. 저층과 옥상에서 각각 몇 분 머물며 어떤 활동에 자리가 배정됐는지 보면, 두 유튜버의 평가가 갈린 이유도 보인다.",
    "도큐부동산 사업자료",
    "https://www.tokyu-fudosan-hd.co.jp/english/ir/library/slide/20241/html/33.html"
  ],
  "hills": [
    "안도 다다오는 도준카이 아파트가 만든 풍경 자체를 주민들의 기억으로 봤다. 운영사에 실린 설계 설명에 따르면 건물 볼륨의 절반 이상을 땅 아래에 배치하고, 거리와 거의 같은 기울기의 경사로를 중앙 보이드 둘레에 감았다. 옛 아파트는 재현된 도준칸으로 흔적을 남겼다.",
    "이곳이 계승한 것은 옛 주거 기능보다 가로의 높이와 속도다. 실내 경사로는 방문객이 층을 한 번에 뛰어넘기보다 걷는 동안 여러 매장 앞을 지나게 한다. 보행 경험을 이어주는 동선과 매장 노출을 늘리는 상업 전략이 같은 설계에서 성립한다. 밖과 안을 걸으며 어느 쪽에서 자유롭게 멈추고 방향을 바꿀 수 있는지 비교해 보자.",
    "안도 다다오 설계 설명",
    "https://www.omotesandohills.com/information/about/architect.html"
  ],
  "tods": [
    "케링의 공식 설명은 느티나무 가지를 닮은 콘크리트 외벽이 건물의 주요 구조라고 명시한다. 이토 도요는 가로수에서 따온 불규칙한 선의 형태와 건물을 지탱하는 일을 한 요소에 맡겼다.",
    "토즈가 떠나고 보테가 베네타가 들어왔어도 같은 외관이 계속 거리의 표지가 된다. 브랜드는 바뀌어도 건축이 장소의 정체성을 이어갈 수 있다는 사례다. 보행자 입장에서는 가로수 그림자와 콘크리트 가지가 겹치는 각도에서 그 장기적인 관계를 가장 쉽게 읽을 수 있다.",
    "케링 건물 연혁과 구조",
    "https://www.kering.com/en/news/kering-opens-new-japan-headquarters-in-omotesando-tokyo/"
  ],
  "prada": [
    "헤르조그 & 드 뫼롱은 미우미우의 설계 기록에서 맞은편 프라다와 달리 건물을 뒤로 물려 전면에 공간을 만들고, 금속 외피를 들어 올린 듯한 틈으로 내부를 열었다고 설명한다. 두 매장의 외피가 길을 대하는 방식부터 다르다.",
    "프라다는 유리로 지나가는 사람의 시선을 오래 붙잡고, 미우미우는 틈 하나로 시선을 모아 들어가는 순간을 강조한다. 투명한 면이 넓으면 곧바로 더 환대받는다는 뜻일까? 보도에서 걷다가 자연스럽게 속도가 느려지는 지점과 실제로 들어갈 수 있는 지점을 각각 찾아보면 두 전략의 차이가 드러난다.",
    "헤르조그 & 드 뫼롱 설계 기록",
    "https://www.herzogdemeuron.com/projects/412-miu-miu-aoyama/"
  ],
  "nezu": [
    "구마 겐고 설계사무소는 큰 지붕과 넓은 유리를 써서 실내와 정원을 연결했다고 설명한다. 대나무 진입로와 깊은 처마는 거리에서 전시장으로 넘어가는 사이에 빛과 시야가 점진적으로 바뀌는 구간을 만든다.",
    "네즈에서 정원은 전시를 다 본 뒤 남는 시간이 있으면 보는 부속 공간 이상의 역할을 한다. 관람자가 실내외를 오가며 시선을 가까운 예술품에서 먼 풍경으로 바꾸게 한다. 아사쿠사에서 구마는 지붕으로 사람을 위층에 보내고, 여기서는 지붕으로 사람을 느리게 들여보낸다. 같은 건축가의 언어가 프로그램에 따라 달라지는 지점이다.",
    "구마 겐고 설계사무소",
    "https://kkaa.co.jp/project/nezu-museum/?language=en"
  ],
  "asakusa": [
    "구마 겐고 설계사무소는 좁은 대지에서 아사쿠사의 동네를 수직으로 확장한다는 설계 의도를 설명한다. 층마다 처마의 방향과 높이가 달라 외부를 보는 방식이 달라지고, 6층에서는 기울어진 지붕 형상을 활용해 객석처럼 단차가 있는 공간을 만들었다.",
    "지붕은 사진에 찍히는 전통적 상징이면서 층별 활동을 결정하는 단면이다. 관광객에게는 무료 전망대가 관광의 첫 지도를 제공한다. 위에서 본 참배길을 내려와 실제로 걸으면, 안내 시설이 정보를 건네는 동시에 동네를 읽는 순서를 설계했다는 점이 선명해진다.",
    "구마 겐고 설계사무소",
    "https://kkaa.co.jp/project/asakusa-culture-tourist-information-center/?language=en"
  ],
  "miyashita": [
    "선로 옆의 길고 좁은 대지에서 옥상 공원과 상업시설을 수직으로 겹쳤다. 기존에도 고가 공원이었던 장소이며, 현재 운영기관은 옥상에 스케이트장과 볼더링 등 이용 방식이 구체적인 시설을 안내한다.",
    "재개발 덕분에 쇼핑과 운동, 휴식을 짧은 동선에서 오갈 수 있다. 동시에 기존 공원에는 노숙인 공동체가 머물렀고, 도시계획 연구는 재개발 이전부터 시설 관리와 시간 제한이 강화된 과정을 기록한다. 옥상에 올라가면 전망뿐 아니라 표지판과 이용 시간을 보자. 누가 어떻게 머물 수 있는지까지 포함해야 오늘의 공원 역할이 보인다.",
    "일본건축학회 공원 변화 연구",
    "https://www.jstage.jst.go.jp/article/aija/86/781/86_1001/_article/-char/ja"
  ],
  "azabu": [
    "모리빌딩은 새 커뮤니티를 위한 도심 마을을 목표로 제시한다. 헤더윅 스튜디오는 그 목표를 저층부에서 구현했다. 낮고 긴 건물 위로 녹지가 오르고, 격자 사이로 식재와 보행로가 이어지며, 중앙광장이 단지의 여러 높이를 연결한다.",
    "초고층이 멀리서 단지의 위치를 알려준다면 저층부는 사람들이 어디에서 멈추고 마주칠지를 정한다. 여기서 녹지 면적만큼 중요한 것은 매장을 이용하지 않고도 걸을 수 있는 구간과 머물 자리가 얼마나 연속적인가다. 광장과 가든 플라자를 오갈 때 동선이 자연스럽게 이어지는 지점과 건물 안으로 유도되는 지점을 구분해 보면 개발사의 목표를 현장에서 판단할 수 있다.",
    "모리빌딩 개발 콘셉트",
    "https://www.mori.co.jp/en/projects/azabudaihills/concept/"
  ],
  "design": [
    "운영기관은 이세이 미야케의 한 장의 천이라는 발상을 안도 다다오가 접은 철판 지붕으로 해석했다고 설명한다. 주요 전시 공간을 지하에 내리고, 지상에서는 낮은 지붕이 정원의 시야를 크게 가리지 않도록 했다.",
    "옷을 만드는 방식이 공간을 만드는 방식으로 번역된 사례다. 방문객은 지상에서 외관을 짧게 보고 끝내기 쉽지만, 내부로 내려가 정원 높이와 빛이 들어오는 위치를 함께 보면 지붕이 전시 경험을 어떻게 조직하는지 읽힌다. 오모테산도 힐즈가 상업 가로의 경사를 옮겼다면, 이곳은 공원 속에 낮게 앉아 일상의 사물을 보는 시간을 만든다.",
    "21_21 DESIGN SIGHT 공식 건축 설명",
    "https://www.2121designsight.jp/en/designsight/architecture.html"
  ],
  "hermes": [
    "렌조 피아노 사무소는 특수 제작한 유리 블록에 엄격한 내화·내진 요구가 적용됐다고 설명한다. 반투명한 블록이 낮에는 빛을 받아들이고 밤에는 실내 조명을 확산해 긴자의 등불이라는 설계 의도를 구현한다.",
    "매장 안에 들어가지 않아도 거리에서 경험할 수 있는 브랜드 건축이다. 다만 여기서 시민이 공유하는 것은 빛과 경관이다. 옆 소니 파크는 방문객이 실제로 들어가 머무를 면적을 제공한다. 나란히 서서 보면 도시를 향해 열린다는 말이 시각적 개방과 물리적 접근을 각각 가리킬 수 있다는 점이 분명해진다.",
    "렌조 피아노 설계사무소",
    "https://www.rpbw.com/project/maison-hermes"
  ],
  "sony": [
    "소니 공식 기록에 따르면 기존 소니 빌딩을 닫은 뒤 부지를 한동안 공원으로 운영했고, 그 실험을 거쳐 새 건물을 2025년 정식 개장했다. 지상에 여유 공간을 확보하고 지하까지 여러 층으로 공간을 나눠 프로그램을 담는다.",
    "긴자에서 흔히 매장에 배정되는 가로의 일부를 통과·대기·전시에도 쓸 수 있게 한 기업 운영 공간이다. 옆 에르메스와 비교하면 두 기업이 각각 빛과 여유 공간으로 도시에 존재감을 남기는 방식이 보인다. 현장에서 실제로 비워진 면적과 행사가 점유한 면적을 함께 보면 보행자에게 주어지는 여유가 더 구체적으로 읽힌다.",
    "긴자 소니 파크 공식 프로젝트 기록",
    "https://www.ginzasonypark.com/e/about/index.html"
  ],
  "ueno": [
    "미술관은 르 코르뷔지에의 본관을 별도로 해설한다. 가운데 높은 19세기 홀에서 출발해 경사로와 상층 전시실로 이어지는 동선은 중심에서 바깥으로 전개되는 미술관 구상을 보여준다.",
    "좋은 미술관의 기능을 전시 면적만으로 평가하면 경사로와 높이 변화에 쓰이는 공간은 낭비처럼 보일 수 있다. 여기서는 그 이동이 방문객에게 방향감을 되돌려 준다. 중심 홀을 출발할 때와 상층에서 다시 내려다볼 때 자신의 위치가 어떻게 다르게 느껴지는지 확인해 보자.",
    "국립서양미술관 본관 해설",
    "https://www.nmwa.go.jp/en/about/building.html"
  ]
};

const walkLink = (label,url) => '<a class="wkg" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
const walkVideoLink = ([key,time]) => {
  const video = walkVideos[key];
  const [minutes,seconds] = time.split(':').map(Number);
  return walkLink(video.channel+' · '+time+(video.chapter?' (영상 참고)':''), 'https://www.youtube.com/watch?v='+video.id+'&t='+(minutes*60+seconds)+'s')
    .replace('class="wkg"', 'class="wkg" title="'+esc(video.title)+'"');
};
const walkRoute = names => {
  const params = new URLSearchParams({api:'1',origin:names[0],destination:names.at(-1),travelmode:'walking'});
  if (names.length > 2) params.set('waypoints', names.slice(1,-1).join('|'));
  return 'https://www.google.com/maps/dir/?'+params;
};
const walkByName = new Map(WALK.map(place=>[place.n,place]));
function walkCard(spot, key) {
  const analysis = walkAnalysis[key];
  const p = {...walkByName.get(spot.base), ...spot};
  const query = p.q || p.j;
  const map = '<a class="wkg" href="'+esc(gq(query,p.q?undefined:p.id))+'" target="_blank" rel="noopener noreferrer">'+PIN+' 구글 지도</a>';
  return '<article class="wkc">'+
    (p.img?'<img class="wki" loading="lazy" src="'+esc(imgURL(p.img))+'" alt="'+esc(p.alt||p.n)+'">':'')+
    '<div class="wkb"><div><h3>'+esc(p.n)+'</h3><p class="wkj" lang="ja">'+esc(p.j)+'</p>'+
    (p.a?'<p class="wka">'+esc(p.a)+'</p>':'')+
    '<p>'+esc(p.why||p.w)+'</p><p class="wkt">'+(p.see?'<strong>현장에서</strong> '+esc(p.see):esc(p.tp))+'</p>'+
    (p.visit?'<p class="walk-visit">'+esc(p.visit)+'</p>':'')+
    (analysis?'<details class="walk-extra walk-analysis"><summary>설계 의도와 오늘의 역할</summary><p><strong>설계 의도</strong> '+esc(analysis[0])+'</p><p><strong>오늘의 역할과 해석</strong> '+esc(analysis[1])+'</p>'+walkLink(analysis[2],analysis[3])+'</details>':'')+
    '<div class="walk-links">'+map+(p.official?walkLink('공식 안내',p.official):'')+(p.videos||[]).map(walkVideoLink).join('')+'</div></div></div></article>';
}

const walkHTML = '<section class="view" id="v-walk"><div class="hero home photo"><img class="ph" src="'+imgURL('img/g/w_hermes.jpg')+'" alt="메종 에르메스 긴자"><div class="hcopy"><p class="en">TOKYO ARCHITECTURE TOUR</p><h1>도쿄 건축 투어</h1><p class="d">셜록현준과 풀어봤어X의 해설을 따라, 이번 여행에서 건물을 볼 이유와 현장에서 볼 디테일을 담았습니다.</p></div></div>'+
  '<section class="band"><div class="wrap fdl walk-guide"><div class="walk-overview"><h2>이번 여행에서 먼저 볼 곳</h2><p><strong>금요일 오전</strong> 아사쿠사 관광센터 8층에서 센소지까지 내려다보기.</p><p><strong>토요일 오전~오후</strong> 메이지 신궁과 다케시타도리에서 출발해 오모테산도 힐즈와 네즈 미술관, 캣스트리트, 미야시타 파크를 거쳐 시부야역 하치코 출구와 17층 촬영지까지.</p><p><strong>토요일 늦은 오후~저녁</strong> 아자부다이 가든 플라자의 곡선 격자를 낮에 보고 17시 이후 롯폰기 게야키자카 조명 보기.</p><p class="walk-source-note">주요 영상 6편은 공개 스크립트를 확인했습니다. ‘영상 참고’ 표시는 공개 영상 소개·챕터를 확인한 자료입니다. 주요 건물의 ‘설계 의도와 오늘의 역할’을 펼치면 공식 설계·운영 자료와 현장 관찰에 근거한 해석을 볼 수 있습니다.</p></div>'+
  '<nav class="walk-jump" aria-label="건축 투어 지역">'+walkAreas.map(area=>'<button type="button" data-walk-jump="'+area.id+'">'+esc(area.name)+'</button>').join('')+'</nav>'+
  walkAreas.map(area=>'<section class="walk-area" aria-labelledby="walk-'+area.id+'"><header class="walk-area-head"><h2 class="fcat" id="walk-'+area.id+'" tabindex="-1">'+esc(area.name)+'</h2><p class="walk-visit">'+esc(area.slot)+' · '+esc(area.time)+'</p><h3>'+esc(area.theme)+'</h3><p>'+esc(area.plan)+'</p>'+
    '<div class="walk-links">'+(area.day?'<a class="wkg" href="#day'+area.day+'">'+area.day+'일차 일정</a>':'')+(area.route?walkLink('구글 지도로 걷는 순서 보기',walkRoute(area.route)):'')+'</div></header>'+
    '<div class="wk">'+area.stops.map(key=>walkCard(walkPlaces[key],key)).join('')+'</div>'+
    (area.legacy?'<details class="walk-extra"><summary>긴자에서 더 볼 건물</summary><div class="wk">'+area.legacy.map(name=>walkCard(walkByName.get(name))).join('')+'</div></details>':'')+'</section>').join('')+
  '</div></section></section>';

const walkStyle = document.createElement('style');
walkStyle.textContent = '#v-walk .walk-guide > * + * {margin-top:28px} #v-walk .walk-overview {padding:22px 24px;background:#fff;border:1px solid #e2e7e7;border-radius:12px} #v-walk .walk-overview h2 {margin:0 0 12px} #v-walk .walk-overview p {margin:6px 0;line-height:1.65} #v-walk .walk-source-note {color:#4d5d60;font-size:.85rem} #v-walk .walk-jump,#v-walk .walk-links {display:flex;flex-wrap:wrap;gap:8px} #v-walk .walk-jump button {font:inherit;font-size:.9rem;border:1px solid #cfdcdd;border-radius:999px;background:#fff;color:#234b52;cursor:pointer;padding:8px 14px} #v-walk .walk-area-head {margin:0 0 18px} #v-walk .walk-area-head h2 {margin-bottom:8px;scroll-margin-top:105px} #v-walk .walk-area-head h3 {margin:6px 0} #v-walk .walk-area-head p {margin:5px 0 10px;line-height:1.65} #v-walk .walk-visit {font-size:.84rem;color:#38585f;font-weight:700} #v-walk .walk-extra {margin-top:18px} #v-walk .walk-extra summary {cursor:pointer;margin-bottom:14px;font-weight:700} #v-walk .walk-links .wkg {margin:0;white-space:normal} #v-walk .walk-analysis {padding:12px 14px;margin:12px 0;background:#eef4f3;border-radius:8px} #v-walk .walk-analysis p {line-height:1.7;margin:8px 0} #v-walk .walk-analysis summary {margin:0;color:#244e54} #v-walk .wkb {display:block} #v-walk .wk {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));align-items:stretch}';
document.head.append(walkStyle);
document.addEventListener('click', event => {
  const button = event.target.closest('[data-walk-jump]');
  if (!button) return;
  const heading = document.getElementById('walk-'+button.dataset.walkJump);
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:'start'});
});

const STAYS=[{"name":"먼데이 아파트 프리미엄 긴자 신토미초","sub":"MONday Apart Premium Ginza Shintomicho","area":"긴자 신토미초 · 아파트형 호텔","url":"https://www.booking.com/hotel/jp/monday-apart-premium-shintomicho.ko.html?checkin=2026-12-10&checkout=2026-12-13&group_adults=2&group_children=0&no_rooms=1&selected_currency=KRW#availability","platform":"Booking.com","detail":"주방·세탁건조기 등 생활 편의시설을 갖춘 아파트형 숙소. 신토미초역 및 츠키지·긴자 접근성. JTB 공개 2인 일별 최저 표시가: 12/10 ¥63,220, 12/11 ¥77,836, 12/12 ¥86,420. 합계 ¥227,476 (1엔=8.2원 적용 시 약 186.5만원). 동일 객실 3박 연속 예약가가 아니며 Booking.com 최종 결제가는 미확인.","map":"MONday Apart Premium Ginza Shintomicho","reference":"https://www.jtb.co.jp/kokunai-hotel/htl/4012094/?godate=20261210&backdate=20261213&staynight=3&room=1&roomassign=m2","times":[[15,20],[10,15],[15,25],[30,35],[30,40],[30,40],[25,30],[20,25],[35,45],[45,60],[25,35],[20,30],[30,40],[75,100]],"access":"신토미초역 도보 1분 · 츠키지역 5분 · 하초보리역 6분","accessSource":"https://hotel-monday.com/ko/apartment/shintomicho/access/","features":["아파트형 객실","주방·냉장고","세탁건조기","신토미초역 인접"],"strength":"긴자·츠키지 도보권, 식사와 세탁이 편리","tradeoff":"실제 예약가 및 청소 서비스 확인","imgs":["https://hotel-monday.com/apartment/shintomicho/img/top/room_photo03-10.jpg","https://hotel-monday.com/apartment/shintomicho/img/top/room_photo01-2.jpg"],"photoSource":"https://hotel-monday.com/apartment/shintomicho/","photoCredit":"호텔 공식 홈페이지"},{"name":"에어비앤비 후보 1472131695090609859","sub":"Airbnb · 사용자 지정 매물","area":"시바코엔역 인근 · 미나토구","url":"https://www.airbnb.co.kr/rooms/1472131695090609859?adults=2&check_in=2026-12-10&check_out=2026-12-13","platform":"Airbnb","detail":"사용자가 지정한 시바코엔역 인근 매물. 예약 링크는 기존과 동일. 실제 숙소 주소·객실 정보·3박 총액 미확인. 관광지 예상 이동시간은 시바코엔역에서 출발하는 경우로 산정.","times":[[18,25],[25,35],[20,30],[25,35],[30,40],[30,40],[25,35],[20,30],[30,40],[50,65],[35,45],[30,40],[40,50],[75,100]],"features":["시바코엔역 인근","도에이 미타선","시바공원·도쿄타워 인접"],"strength":"긴자·아자부다이·롯폰기 접근성이 좋은 위치","tradeoff":"정확한 매물 주소와 역까지 도보 시간 미확인","map":"Shibakoen Station Tokyo Japan","access":"시바코엔역(도에이 미타선 I-05) 기준. 숙소부터 역까지 실제 도보 시간은 별도.","accessSource":"https://www.kotsu.metro.tokyo.jp/eng/subway_stations/shibakoen.html","imgs":[],"photoCredit":"원본 매물 사진 접근 제한","photoSource":"https://www.airbnb.co.kr/rooms/1472131695090609859?adults=2&check_in=2026-12-10&check_out=2026-12-13"},{"name":"묵주장 호텔 (Hotel Bokusyusou Tokyo)","sub":"墨舟荘","area":"스미다구 히가시무코지마 · 아파트형 호텔","url":"https://www.booking.com/hotel/jp/bokusyusou.ko.html?checkin=2026-12-10&checkout=2026-12-13&group_adults=2&no_rooms=1&selected_currency=KRW","platform":"Booking.com","detail":"히키후네역과 게이세이 히키후네역 인접. 42㎡ 2베드 스위트 등 주방·세탁기 구비. 서남부 쇼핑 동선은 길어지지만 공항과 아사쿠사 접근성 우수. 예약가 미확인.","map":"Hotel Bokusyusou Tokyo","access":"히키후네역 도보 2분 · 게이세이 히키후네역 도보 3분. 공식 안내: 시부야역 직통 38분, 신바시역 22분, 나리타공항 최단 직통 52분(열차 기준).","accessSource":"https://www.bokusyusou.com/","times":[[30,40],[30,45],[20,30],[35,45],[40,50],[40,45],[40,55],[40,55],[40,55],[60,80],[10,20],[20,30],[5,15],[60,85]],"features":["42㎡ 2베드 스위트 옵션","주방·세탁기","히키후네역 인접","스카이트리 전망 옵션"],"strength":"넓은 객실과 조용한 주거 환경","tradeoff":"롯폰기·긴자 등 서남부 동선 길어짐","imgs":["https://static.wixstatic.com/media/46c0ef_d5d16a64d8754e77a37d0e9ce83b53ae~mv2.jpg/v1/fill/w_980%2Ch_654%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/46c0ef_d5d16a64d8754e77a37d0e9ce83b53ae~mv2.jpg"],"photoSource":"https://www.bokusyusou.com/%E8%A4%87%E8%A3%BD-bldg-a%E6%A3%9F","photoCredit":"호텔 공식 홈페이지 · B동"},{"name":"빌라폰테누 그랜드 도쿄 아리아케","sub":"Hotel Villa Fontaine Grand Tokyo Ariake","area":"아리아케 · 2020년 개장 · 복합시설형 호텔","url":"https://www.agoda.com/ko-kr/hotel-villa-fontaine-grand-tokyo-ariake/hotel/tokyo-jp.html?checkIn=2026-12-10&checkOut=2026-12-13&rooms=1&adults=2&childs=0&currency=KRW&los=3","platform":"Agoda","detail":"아리아케 가든 쇼핑몰과 온천 시설(별도 요금 가능)을 이용할 수 있는 현대적인 호텔. 도심 서부 관광지는 환승이 필요하며, 나리타공항은 공항버스 운행 시간 확인 권장. 실제 3박 가격 미확인.","map":"Hotel Villa Fontaine Grand Tokyo Ariake","access":"고쿠사이텐지조역 도보 6분 · 아리아케역 도보 4분. 도쿄역 방면 무료 셔틀은 공식 시간표 확인.","accessSource":"https://www.hvf.jp/eng/ariake-grand/access.html","times":[[30,45],[25,40],[30,45],[40,55],[40,55],[35,50],[35,50],[35,50],[35,50],[60,80],[45,60],[40,55],[45,60],[80,110]],"features":["2020년 개장","아리아케 가든 인접","온천 스파(별도 요금 가능)","복합시설형 호텔"],"strength":"현대적인 시설과 쇼핑·온천 휴식","tradeoff":"도심 이동 시 환승과 시간 증가","imgs":["https://cdn-domhotel.airtrip.jp/hotel/img2/392/02/39202H1515/39202H1515-8.jpg","https://rlx.jp/img/hotelpictures/RP24694_1085.jpg"],"photoSource":"https://domhotel.airtrip.jp/hotel/detail/39202H1515","photoCredit":"Airtrip / Relux 객실 사진","official":"https://www.hvf.jp/ariake-grand/"},{"name":"에어비앤비 후보 1715243160985746982","sub":"Airbnb · 사용자 지정 매물","area":"시부야역 C1번 출구 도보 7분","url":"https://www.airbnb.co.kr/properties/1715243160985746982?check_in=2026-12-10&check_out=2026-12-13&guests=2&adults=2&anchor_room_id=1182398154646089638","platform":"Airbnb","features":["시부야역 C1번 출구 도보 7분","JR·도쿄메트로·도큐선","시부야 중심 상권"],"strength":"시부야·오모테산도 접근성이 좋고 긴자선·한조몬선 이용 가능","tradeoff":"정확한 주소·객실·가격 미확인, 시부야역 내부 이동시간 유의","detail":"사용자가 확인한 원본 매물 안내: 시부야역 C1번 출구에서 도보 7분. 관광지별 예상시간은 C1 출구까지 도보 7분을 포함한 계획용 범위. 정확한 숙소 주소와 실제 예약가 미확인.","times":[[30,40],[40,50],[35,45],[20,30],[20,30],[12,20],[25,40],[30,40],[20,30],[45,60],[45,60],[35,45],[50,65],[90,120]],"imgs":[],"photoCredit":"원본 매물 사진 접근 제한","photoSource":"https://www.airbnb.co.kr/properties/1715243160985746982?check_in=2026-12-10&check_out=2026-12-13&guests=2&adults=2&anchor_room_id=1182398154646089638","map":"Shibuya Station Exit C1 Tokyo Japan","access":"시부야역 C1번 출구 도보 7분 (사용자 제공 매물 정보). 아래 예상 이동시간에 7분 반영.","accessSource":"https://www.airbnb.co.kr/properties/1715243160985746982?check_in=2026-12-10&check_out=2026-12-13&guests=2&adults=2&anchor_room_id=1182398154646089638"},{"name":"더 블라썸 히비야","sub":"THE BLOSSOM HIBIYA","area":"신바시·히비야 · 2019년 개장","url":"https://www.agoda.com/ko-kr/the-blossom-hibiya/hotel/tokyo-jp.html?checkIn=2026-12-10&checkOut=2026-12-13&adults=2&children=0&rooms=1&los=3&currencyCode=KRW","platform":"Agoda","map":"THE BLOSSOM HIBIYA Tokyo","features":["2019년 개장","고층 객실","피트니스","신바시역 도보 약 5분"],"strength":"긴자 도보권, 신바시 교통과 고층 시티뷰","tradeoff":"객실별 전망·침대 구성·실제 예약가 확인","detail":"신바시역 인근 고층 시티호텔. 실제 2인 3박 가격 및 재고 미확인.","access":"JR 신바시역 도보 약 5분, 우치사이와이초역 인접.","accessSource":"https://www.jrk-hotels.co.jp/Hibiya/en/","times":[[12,18],[18,25],[12,20],[20,30],[25,35],[25,35],[25,35],[20,30],[30,40],[45,60],[25,35],[20,30],[35,45],[70,95]],"imgs":["https://www.jrk-hotels.co.jp/Hibiya/resources/images/index/rooms-photo.jpg","https://images.trvl-media.com/lodging/36000000/35250000/35240600/35240592/32d2bb59.jpg?h=800&impolicy=fcrop&quality=medium&w=1200"],"photoSource":"https://www.jrk-hotels.co.jp/Hibiya/en/","photoCredit":"호텔 공식 홈페이지 / Hotels.com"},{"name":"오크우드 호텔 앤 아파트먼트 아자부 도쿄","sub":"Oakwood Hotel & Apartments Azabu Tokyo","area":"히가시아자부 · 서비스드 아파트","url":"https://www.agoda.com/ko-kr/oakwood-hotel-apartments-azabu-tokyo_3/hotel/all/tokyo-jp.html?checkIn=2026-12-10&checkOut=2026-12-13&adults=2&children=0&rooms=1&los=3&currencyCode=KRW","platform":"Agoda","map":"Oakwood Hotel & Apartments Azabu Tokyo","features":["아파트형 객실","주방·세탁시설(객실별 확인)","발코니 객실","아자부주반역 인근"],"strength":"아자부다이·롯폰기 접근성과 생활 편의시설","tradeoff":"침대 구성·객실 면적·실제 가격 확인","detail":"아자부주반역 인근 서비스드 아파트. 실제 2인 3박 가격 및 재고 미확인.","access":"아자부주반역 인근. 난보쿠선·오에도선 이용.","accessSource":"https://www.discoverasr.com/ja/oakwood/japan/oakwood-hotel-apartments-azabu-tokyo","times":[[25,35],[25,35],[30,40],[20,30],[25,35],[25,35],[15,25],[10,20],[25,35],[45,60],[40,50],[35,45],[45,55],[85,110]],"imgs":["https://www.discoverasr.com/assets/tal/media/images/properties/japan/tokyo/oakwood-hotel-apartments-azabu-tokyo/gallery/virtual-tour/vt-studio-deluxe-twin-thumbnail.jpg","https://cf.bstatic.com/xdata/images/hotel/max1024x768/334964234.jpg?k=f0d9f0062654958939fa3ae70d10f8ee486ff3c7e61ccfcf6699e8808ff1e9d5&o="],"photoSource":"https://www.discoverasr.com/ja/oakwood/japan/oakwood-hotel-apartments-azabu-tokyo","photoCredit":"호텔 공식 홈페이지 / Booking.com"},{"name":"에어비앤비 후보 1755589875916852505","sub":"Airbnb · 사용자 지정 매물","area":"위치 미확인 · 에어비앤비","url":"https://www.airbnb.co.kr/rooms/1755589875916852505?adults=2&check_in=2026-12-10&check_out=2026-12-13&guests=2","platform":"Airbnb","features":["성인 2명 · 3박","사용자 지정 매물"],"strength":"원본 매물에서 객실 및 예약 조건 비교","tradeoff":"원본 페이지 접근 제한으로 위치·객실·가격 미확인","detail":"2026년 12월 10일 체크인, 13일 체크아웃, 성인 2명. 원본 예약 링크 유지. 매물 상세 페이지를 조회했으나 접근 제한으로 사진·주소·면적·침대 구성·총액 미확인.","times":null,"imgs":[],"photoCredit":"원본 매물 사진 접근 제한","photoSource":"https://www.airbnb.co.kr/rooms/1755589875916852505?adults=2&check_in=2026-12-10&check_out=2026-12-13&guests=2"},{"name":"에어비앤비 후보 1463838960759333965","sub":"Airbnb · 사용자 지정 매물","area":"위치 미확인 · 에어비앤비","url":"https://www.airbnb.co.kr/rooms/1463838960759333965?adults=2&check_in=2026-12-10&check_out=2026-12-13&guests=2","platform":"Airbnb","features":["성인 2명 · 3박","사용자 지정 매물"],"strength":"원본 매물에서 객실 및 예약 조건 비교","tradeoff":"위치·객실·가격 미확인","detail":"2026년 12월 10일 체크인, 13일 체크아웃, 성인 2명. 원본 예약 링크 유지. 사진·주소·면적·침대 구성·총액 미확인.","times":null,"imgs":[],"photoCredit":"원본 매물 사진 미확인","photoSource":"https://www.airbnb.co.kr/rooms/1463838960759333965?adults=2&check_in=2026-12-10&check_out=2026-12-13&guests=2"},{"name":"에어비앤비 후보 979332265212377793","sub":"Airbnb · 사용자 지정 매물","area":"위치 미확인 · 에어비앤비","url":"https://www.airbnb.co.kr/rooms/979332265212377793?adults=2&check_in=2026-12-10&check_out=2026-12-13&guests=2","platform":"Airbnb","features":["성인 2명 · 3박","사용자 지정 매물"],"strength":"원본 매물에서 객실 및 예약 조건 비교","tradeoff":"위치·객실·가격 미확인","detail":"2026년 12월 10일 체크인, 13일 체크아웃, 성인 2명. 원본 예약 링크 유지. 사진·주소·면적·침대 구성·총액 미확인.","times":null,"imgs":[],"photoCredit":"원본 매물 사진 미확인","photoSource":"https://www.airbnb.co.kr/rooms/979332265212377793?adults=2&check_in=2026-12-10&check_out=2026-12-13&guests=2"}];

STAYS.forEach(h=>{const r=STAY_RESEARCH.find(x=>h.url.includes(x.match))||HOTEL_RESEARCH.find(x=>h.name.includes(x.match));if(r){const oldURL=h.url;Object.assign(h,r);if(h.url!==oldURL)h.saveKey=oldURL;}});
STAYS.forEach(h=>{if(h.match===CONFIRMED_STAY.listing||h.url.includes(CONFIRMED_STAY.listing)){h.booked=true;h.features=['예약 확정 · 사용자 확인',...h.features];h.sections=[['예약 상태','사용자가 시바코엔 에어비앤비 예약을 확인했습니다. 조사 가격은 실제 결제액이 아니며 상세 주소·입실·짐 보관 조건은 예약 안내를 확인해야 합니다.'],...(h.sections||[])];}});
STAYS.sort((a,b)=>{if(a.booked!==b.booked)return a.booked?-1:1;const order=['1463838960759333965','1472131695090609859','1182398154646089638','1755589875916852505','979332265212377793'];const ai=order.indexOf(a.match),bi=order.indexOf(b.match);return (ai<0?99:ai)-(bi<0?99:bi);});
const STAY_DESTS=[["긴자 식스","GINZA SIX Tokyo"],["츠키지 장외시장","Tsukiji Outer Market Tokyo"],["도쿄역","Tokyo Station"],["오모테산도 힐즈","Omotesando Hills Tokyo"],["도큐 플라자 하라카도","Tokyu Plaza Harakado Tokyo"],["시부야 스카이","SHIBUYA SKY Tokyo"],["롯폰기 힐즈","Roppongi Hills Tokyo"],["아자부다이 힐즈","Azabudai Hills Tokyo"],["신주쿠역","Shinjuku Station Tokyo"],["키치조지 클리닉","吉祥寺まいにちクリニック 東京都武蔵野市吉祥寺本町1-9-10"],["아사쿠사 센소지","Sensoji Temple Tokyo"],["우에노역","Ueno Station Tokyo"],["도쿄 스카이트리","Tokyo Skytree"],["나리타공항","Narita International Airport"]];
const stayRoute=(h,d)=>'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(h.map)+'&destination='+encodeURIComponent(d[1])+'&travelmode=transit';
function stayTimes(h){
 const data=h.minutes;const cards=data?STAY_DESTS.map((d,i)=>'<a class="route-ref" href="'+stayRoute(h,d)+'" target="_blank" rel="noopener"><b>'+esc(d[0])+'</b><strong>'+data[i]+'분'+(i===5&&h.match==='1182398154646089638'?' · 도보':'')+'</strong><small>'+esc(h.routes[i])+' · 지도 조회 ↗</small></a>').join(''):h.times?STAY_DESTS.map((d,i)=>'<a class="route-ref" href="'+stayRoute(h,d)+'" target="_blank" rel="noopener"><b>'+esc(d[0])+'</b><strong>'+h.times[i][0]+'~'+h.times[i][1]+'분</strong><small>기존 계획용 추정 · 재조회 필요 ↗</small></a>').join(''):'<p>이동시간 미확인</p>';
 const c=h.clinic;return '<section class="sec" style="grid-column:1/-1"><h4>기존 14개 목적지 · 이동시간</h4><p>'+esc(h.access||'숙소 방향 출구·도보 미확인')+' <a href="'+esc(h.accessSource||h.url)+'" target="_blank" rel="noopener">출처</a></p><p class="research-note">'+(data?esc(h.station)+' 기준 Google Maps 2026-12-06 오후 조회의 첫 추천 경로 표시값입니다. 숙소→역 도보·역 진입·최초 대기·시설 입장 및 수직 이동은 별도입니다. 12/10~13 당일 시간표나 숙소 문 앞부터의 검증값이 아닙니다.':'아래 범위는 기존 계획용 추정치이며 실시간 검증값이 아닙니다.')+' 기존 14개에는 클리닉과 나리타공항이 포함됩니다.</p><div class="route-ref-grid">'+cards+'</div>'+(c?'<div class="clinic-note"><h4>12/10(목) 18:00 클리닉 · 당일 조회</h4><p>17:45까지 도착 조건으로 조회: '+esc(h.station)+' '+c.depart+' 출발 → '+c.arrive+' 도착 · '+c.minutes+'분 · 환승 '+c.transfers+'회.</p><p>'+esc(c.route)+' · 숙소에서 역까지 도보와 역 내 이동은 별도. 여유를 더해 출발하세요.</p><a href="https://kichijojiclinic.com/access/" target="_blank" rel="noopener">정확한 목적지: 키치조지 마이니치 클리닉 · 공식 위치</a></div>':'')+'</section>';
}

function stayGallery(h){return (h.imgs&&h.imgs.length?'<div class="gal n'+Math.min(h.imgs.length,4)+'">'+h.imgs.map((x,i)=>'<img loading="lazy" src="'+esc(x)+'" alt="'+esc(h.name)+' 객실 예시 '+(i+1)+'">').join('')+'</div>':'<div style="padding:25px;background:#edf0f2;text-align:center;color:#536878">원본 사진은 예약 페이지에서 확인</div>')+'<p style="padding:0 18px;font-size:12px;color:#687680"><a href="'+esc(h.photoSource||h.url)+'" target="_blank" rel="noopener">'+esc(h.photoCredit||'사진 출처')+'</a> · 객실 사진은 예시이며 실제 예약 객실과 다를 수 있음.</p>';}
function stayDetail(h){return '<article class="dc2">'+stayGallery(h)+'<div class="dhd"><div><p class="dt">'+esc(h.area)+'</p><h3>'+esc(h.name)+'</h3><span class="jp">'+esc(h.sub)+'</span><div class="tags"><span class="tag">'+(h.booked?'예약 확정 · 사용자 확인':h.unavailable?'선택 날짜 이용 불가':'비교용 후보')+'</span><span class="tag">'+(h.researched?'2026-12-06 조사':'기존 후보')+'</span></div></div><div class="dbt"><a class="btn" href="'+esc(h.url)+'" target="_blank" rel="noopener">'+esc(h.platform)+' · 2인 3박 원본</a></div></div><div class="secs"><section class="sec"><h4>객실 정보</h4><p>'+esc(h.detail)+'</p></section><section class="sec"><h4>2인 3박 총액 · 환율 8.2원</h4>'+stayPriceDetails(h)+'</section><section class="sec"><h4>장점</h4><p>'+esc(h.strength||'미확인')+'</p><h4>고려사항</h4><p>'+esc(h.tradeoff||'미확인')+'</p></section><section class="sec"><h4>평점·후기</h4><p>'+esc(h.rating||'미확인')+'</p><p>평점·재고는 조사 시점 표시값이며 변동 가능.</p></section>'+(h.sections||[]).map(x=>'<section class="sec"><h4>'+esc(x[0])+'</h4><p>'+esc(x[1])+'</p></section>').join('')+'<section class="sec"><h4>공통 숙박 조건</h4><p>2026-12-10 체크인 → 12-13 체크아웃 · 성인 2명 · 객실/숙소 1개 · 3박. 목표 총액 75~105만원. 비공개 상세 주소와 정확한 숙소 방향 출구·실측 도보는 미확인.</p></section>'+stayTimes(h)+'</div></article>';}
function stayPriceDetails(h){return h.totalJPY?'<p><b>¥'+h.totalJPY.toLocaleString('ko-KR')+' → '+h.totalKRW.toLocaleString('ko-KR')+'원</b><br>1박 평균 '+Math.round(h.totalKRW/3).toLocaleString('ko-KR')+'원 · 1엔=8.2원 단순 환산</p><p>'+esc(h.priceScope)+'</p>':h.unavailable?'<p>선택 날짜 이용 불가 · 총액 미확인</p>':'<p>실제 2인 3박 연속 예약 총액 미확인</p>';}
candidateData.stay=STAYS;
const stayResearchStyle=document.createElement('style');stayResearchStyle.textContent='.route-ref-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:16px 0}.route-ref{display:flex;flex-direction:column;gap:5px;border:1px solid #dce3e7;border-radius:8px;padding:12px;text-decoration:none;color:inherit}.route-ref strong{color:#235877}.route-ref small,.research-note{font-size:12px;color:#62717c;line-height:1.65}.clinic-note{padding:16px;background:#edf3f5;border-radius:10px;margin-top:18px}.cat-compare th small{display:block;font-size:10px;font-weight:400}.sec p{overflow-wrap:anywhere}';document.head.appendChild(stayResearchStyle);
const stayAverage=h=>h.minutes?[0,1,2,3,4,6,7,9].reduce((a,i)=>a+h.minutes[i],0)/8:h.times?[0,1,2,3,4,6,7,9].reduce((a,i)=>a+(h.times[i][0]+h.times[i][1])/2,0)/8:Infinity;
const stayPrice=h=>typeof h.totalKRW==='number'?h.totalKRW:Infinity;
function stayTile(h){const i=STAYS.indexOf(h),p=stayPrice(h);return '<article class="cat-card">'+catPhoto('stay',h,i)+'<div class="cat-body"><div class="cat-meta">'+esc(h.area)+'</div><button type="button" class="cat-name cat-open" data-detail="stay:'+i+'">'+esc(h.name)+'</button><div class="cat-tier">'+esc(h.rating||'평점 미확인')+'</div><div class="cat-features">'+(h.features||[]).map(x=>'<span>'+esc(x)+'</span>').join('')+'</div><div class="cat-why"><b>장점</b> '+esc(h.strength||'확인 필요')+'</div><div class="cat-why cat-caution"><b>고려사항</b> '+esc(h.tradeoff||'확인 필요')+'</div><div class="cat-minitimes">'+(h.minutes?[0,3,6,7].map(j=>'<span>'+esc(STAY_DESTS[j][0])+'<b>역 기준 '+h.minutes[j]+'분</b></span>').join(''):h.times?'<span>기존 이동 추정치 · 상세에서 확인</span>':'<span>이동시간 미확인</span>')+'</div><div class="cat-bottom"><div><strong>'+(h.unavailable?'선택 날짜 이용 불가':Number.isFinite(p)?p.toLocaleString('ko-KR')+'원':'가격 확인 필요')+'</strong><small>2인 3박 · '+esc(h.platform)+(h.totalJPY?' · ¥'+h.totalJPY.toLocaleString('ko-KR')+' × 8.2':'')+'</small></div><button type="button" class="cat-link" data-detail="stay:'+i+'">상세 ›</button></div><a class="cat-book" href="'+esc(h.url)+'" target="_blank" rel="noopener">'+esc(h.platform)+' 원본 예약·사진 ↗</a></div></article>';}
const stayAreas=[...new Set(STAYS.map(h=>h.area.split(' · ')[0]))].sort((a,b)=>a.localeCompare(b,'ko'));
const stayHTML='<section class="view cat-view" id="v-stay"><div class="wrap cat-shell"><header class="cat-heading"><div><p class="cat-kicker">WHERE TO STAY</p><h1>예약 숙소와 비교 기록</h1><p>시바코엔 에어비앤비 예약 확정 · 아래는 조사 당시 비교 정보</p></div><div class="cat-trip">12.10 목 – 12.13 일</div></header><div id="stay-controls" class="cat-toolbar"><div class="cat-searchrow"><input id="stay-search" type="search" placeholder="호텔명, 지역, 숙소 유형 검색" aria-label="숙소 검색">'+catLayout('stay')+'</div><div class="cat-filters">'+catFilter('stay-area',stayAreas,'지역')+'<select id="stay-sort" aria-label="정렬"><option value="original">등록순</option><option value="transit">여행 동선 가까운 순</option><option value="price">3박 가격 낮은 순</option></select><label class="cat-check"><input type="checkbox" id="stay-saved"> 관심 후보</label><button type="button" class="cat-reset" data-reset="stay">초기화</button><button type="button" class="cat-reset" id="stay-compare">이동시간 비교표</button></div></div><div class="cat-result-head"><strong id="stay-count"></strong><span>시바코엔 예약 확정 · 실제 결제액 미확인 · 다른 숙소는 비교 기록</span></div><div id="stay-results" class="cat-grid"></div></div></section>';
function renderStay(){const q=document.getElementById('stay-search').value.trim().toLowerCase(),area=document.getElementById('stay-area').value,sort=document.getElementById('stay-sort').value,saved=document.getElementById('stay-saved').checked;const items=STAYS.filter(h=>(!area||h.area.split(' · ')[0]===area)&&(!saved||isSaved('stay',h))&&(!q||[h.name,h.sub,h.area,h.detail].join(' ').toLowerCase().includes(q)));if(sort==='transit')items.sort((a,b)=>stayAverage(a)-stayAverage(b));if(sort==='price')items.sort((a,b)=>stayPrice(a)-stayPrice(b));document.getElementById('stay-count').textContent=items.length+' / '+STAYS.length+'개 숙소';document.getElementById('stay-results').innerHTML=items.map(stayTile).join('')||'<p class="cat-empty">조건에 맞는 숙소가 없어요.</p>';}
function showCandidate(title,body){const d=document.getElementById('candidate-dialog');document.getElementById('candidate-dialog-title').textContent=title;document.getElementById('candidate-dialog-body').innerHTML=body;if(!d.open)d.showModal();d.scrollTop=0;document.getElementById('candidate-dialog-body').scrollTop=0;}
function compareStays(){showCandidate('숙소별 이동시간 비교','<p class="cat-compare-note">조사한 Airbnb 5곳은 역 기준 2026-12-06 지도 조회값. 다른 후보의 범위는 기존 계획용 추정입니다. 숙소→역 도보는 별도. 클리닉 당일 시간표는 숙소 상세에서 확인.</p><div class="cat-table-scroll"><table class="cat-compare"><thead><tr><th>목적지</th>'+STAYS.map(h=>'<th>'+esc(h.name)+'<small>'+(h.minutes?'역 기준 조회':'기존 추정')+'</small></th>').join('')+'</tr></thead><tbody>'+STAY_DESTS.map((d,i)=>'<tr><th>'+esc(d[0])+'</th>'+STAYS.map(h=>'<td>'+(h.minutes?'<a href="'+stayRoute(h,d)+'" target="_blank" rel="noopener">'+h.minutes[i]+'분</a>':h.times?h.times[i][0]+'~'+h.times[i][1]+'분':'미확인')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');}
document.getElementById('app').innerHTML=homeHTML+D.map(dayHTML).join('')+foodHTML+shoppingHTML+stayHTML+walkHTML+catDetailShell;
const catalogueCSS=document.createElement('style');catalogueCSS.textContent="/* Catalogue — compact booking-style results; scoped to food and stay pages */\n.cat-view{padding-top:100px;background:#fafaf9;min-height:100vh}.cat-shell{max-width:1320px;margin:auto;padding-bottom:64px}.cat-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin:0 0 20px}.cat-heading h1{font-size:clamp(28px,4vw,40px);line-height:1.2;margin:3px 0;font-weight:900;letter-spacing:-.04em}.cat-heading p{margin:0;color:var(--soft);font-size:14px}.cat-heading .cat-kicker{font-size:11px;letter-spacing:.16em;font-weight:800;color:#536878}.cat-trip{font-size:13px;white-space:nowrap;color:#455966;background:#fff;border:1px solid #dde3e7;border-radius:10px;padding:10px 14px;font-weight:700}.cat-toolbar{padding:14px;background:#fff;border:1px solid #e0e4e6;border-radius:14px;box-shadow:0 3px 14px #00000008;margin-bottom:18px}.cat-searchrow{display:flex;gap:10px;align-items:center}.cat-searchrow input{width:100%;min-width:0;flex:1;padding:12px 14px;border:1px solid #d7dde1;border-radius:9px;font:inherit;font-size:15px;background:#fff}.cat-filters{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:12px}.cat-filters select,.cat-reset,.cat-layout button{border:1px solid #d9dfe3;background:#fff;color:inherit;border-radius:8px;padding:8px 11px;font:inherit;font-size:13px;cursor:pointer}.cat-layout{display:flex;gap:4px;white-space:nowrap}.cat-layout button[aria-pressed=true]{background:#203c50;color:#fff;border-color:#203c50}.cat-check{display:inline-flex;align-items:center;gap:5px;font-size:13px;white-space:nowrap}.cat-check input{accent-color:#203c50}.cat-reset{font-weight:700}.cat-result-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:10px 0 14px}.cat-result-head strong{font-size:17px}.cat-result-head span{font-size:12px;color:var(--soft)}.cat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,245px),1fr));gap:16px;align-items:stretch}.cat-card{overflow:hidden;display:flex;flex-direction:column;min-width:0;background:#fff;border:1px solid #e0e4e6;border-radius:14px;box-shadow:0 2px 5px #00000005}.cat-card:hover{border-color:#91a7b3;box-shadow:0 4px 16px #0000000c}.cat-photo{position:relative;aspect-ratio:16/10;background:#edf0f2;overflow:hidden}.cat-image{display:block;position:relative;border:0;background:transparent;padding:0;width:100%;height:100%;cursor:pointer}.cat-image img{width:100%;height:100%;object-fit:cover;display:block}.cat-image img[hidden]{display:none}.photo-fallback{position:absolute;inset:0;display:grid;place-items:center;color:#687680;font-size:13px;pointer-events:none}.cat-image:has(img:not([hidden])) .photo-fallback{display:none}.cat-heart{position:absolute;right:10px;top:10px;border:1px solid #fff;background:#ffffffed;color:#233c4d;border-radius:50%;height:35px;width:35px;display:grid;place-items:center;font-size:23px;line-height:1;cursor:pointer;padding:0;z-index:1;box-shadow:0 2px 8px #0002}.cat-heart.chosen{color:#b32849}.cat-photo-count{position:absolute;bottom:9px;right:10px;background:#172a36c9;color:white;border-radius:6px;padding:3px 7px;font-size:11px;pointer-events:none}.cat-body{display:flex;flex-direction:column;gap:7px;padding:13px 14px 14px;flex:1}.cat-meta{font-size:11px;color:#65717a;line-height:1.35}.cat-name{background:none;border:0;padding:0;text-align:left;font:inherit;font-size:16px;font-weight:800;line-height:1.4;color:inherit;cursor:pointer;overflow-wrap:anywhere}.cat-name:hover{text-decoration:underline}.cat-ratings{display:flex;gap:12px;flex-wrap:wrap;align-items:center}.cat-ratings a{text-decoration:none;color:inherit;font-size:14px}.cat-ratings a:first-child b{color:#9c5a04}.cat-ratings a:last-child b{color:#a02335}.cat-ratings small{font-size:11px;color:#5e6a73}.cat-tier{color:#536878;font-size:12px;line-height:1.4}.cat-bottom{display:flex;gap:8px;align-items:center;justify-content:space-between;margin-top:auto;padding-top:8px;border-top:1px solid #edf0f2}.cat-bottom strong{font-size:14px;font-weight:800}.cat-bottom small{display:block;font-size:11px;color:#6c7780}.cat-link{border:0;background:transparent;padding:6px 0;color:#235877;font:inherit;font-size:13px;font-weight:700;white-space:nowrap;cursor:pointer}.cat-minitimes{display:grid;grid-template-columns:1fr;gap:3px;font-size:11px;color:#6a737c}.cat-minitimes span{display:flex;justify-content:space-between;gap:5px}.cat-minitimes b{color:#344955;white-space:nowrap}.cat-book{display:block;text-align:center;font-weight:700;font-size:13px;background:#203c50;color:#fff!important;border-radius:7px;padding:9px;text-decoration:none;margin-top:2px}.cat-grid.cat-list{grid-template-columns:1fr;gap:10px}.cat-list .cat-card{display:grid;grid-template-columns:180px minmax(0,1fr)}.cat-list .cat-photo{aspect-ratio:auto;height:100%;min-height:145px}.cat-list .cat-body{padding:12px 15px}.cat-list .cat-minitimes{grid-template-columns:repeat(2,minmax(0,1fr));gap:3px 16px}.cat-list .cat-book{align-self:flex-end;min-width:140px}.cat-empty{grid-column:1/-1;padding:24px;text-align:center;color:var(--soft)}.cat-dialog{width:min(920px,calc(100% - 24px));max-height:88dvh;border:1px solid #dce1e4;border-radius:16px;padding:0;background:#fff;color:var(--ink);overflow:hidden;box-shadow:0 12px 64px #0004}.cat-dialog::backdrop{background:#0f233599}.cat-dialog-head{display:flex;justify-content:space-between;align-items:center;padding:13px 18px;border-bottom:1px solid #e5e7e9;background:#fff;gap:16px}.cat-dialog-head strong{font-size:16px}.cat-dialog-head button{border:0;background:#eff2f4;font-size:23px;border-radius:50%;width:36px;height:36px;cursor:pointer}.cat-dialog-body{max-height:calc(88dvh - 66px);overflow:auto;padding:16px}.cat-dialog-body .dc2{border:0;box-shadow:none}.cat-dialog-body .gal{height:clamp(200px,35vw,360px)}.cat-table-scroll{overflow-x:auto}.cat-compare{border-collapse:collapse;width:100%;font-size:13px;min-width:640px}.cat-compare th,.cat-compare td{border-bottom:1px solid #e3e7e9;padding:12px 9px;text-align:left}.cat-compare thead th{background:#eff3f5;font-weight:800;vertical-align:top}.cat-compare tbody th{white-space:nowrap}.cat-compare td a{white-space:nowrap;color:#235877;text-decoration:none}.cat-compare-note{font-size:13px;color:#697681;margin:0 0 14px}@media(max-width:700px){.cat-view{padding-top:122px}.cat-shell{padding-left:12px;padding-right:12px}.cat-heading{align-items:flex-start;flex-direction:column;gap:8px;margin-bottom:12px}.cat-heading h1{font-size:28px}.cat-trip{padding:5px 9px;font-size:11px}.cat-toolbar{padding:10px}.cat-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.cat-body{padding:10px;gap:6px}.cat-name{font-size:14px}.cat-meta{font-size:10px}.cat-bottom strong{font-size:12px}.cat-ratings{gap:8px}.cat-layout button{font-size:12px;padding:8px}.cat-filters select{max-width:100%;font-size:12px}.cat-result-head span{max-width:55%;text-align:right;font-size:10px}.cat-list .cat-card{grid-template-columns:115px minmax(0,1fr)}.cat-list .cat-minitimes{grid-template-columns:1fr}.cat-heart{height:30px;width:30px;font-size:20px}.cat-dialog-body{padding:8px}.cat-grid:not(.cat-list) .cat-bottom{flex-wrap:wrap}.cat-grid:not(.cat-list) .cat-book{font-size:12px}.cat-grid:not(.cat-list) .cat-minitimes{font-size:10px}}@media(max-width:350px){.cat-grid{grid-template-columns:1fr}}";document.head.appendChild(catalogueCSS);catalogueCSS.textContent+=' .cat-features{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0}.cat-features span{border-radius:5px;background:#edf2f4;padding:3px 6px;font-size:11px;color:#405767}.cat-why{font-size:12px;line-height:1.55;color:#3d4c57;overflow-wrap:anywhere}.cat-why b{font-size:11px;color:#244d63}.cat-caution{color:#66717a}.cat-ratings a:last-child b{font-size:18px;font-weight:900}';renderFood();renderStay();document.getElementById('food-controls').addEventListener('input',renderFood);document.getElementById('stay-controls').addEventListener('input',renderStay);
document.getElementById('candidate-close').addEventListener('click',()=>document.getElementById('candidate-dialog').close());
document.getElementById('candidate-dialog').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
document.getElementById('stay-compare').addEventListener('click',compareStays);
document.addEventListener('click',e=>{const detail=e.target.closest('[data-detail]'),save=e.target.closest('[data-save]'),layout=e.target.closest('[data-layout]'),reset=e.target.closest('[data-reset]');if(detail){const [t,i]=detail.dataset.detail.split(':');const item=candidateData[t][+i];showCandidate(t==='food'?item.k:item.name,t==='food'?foodCard(item):stayDetail(item));}else if(save){const [t,i]=save.dataset.save.split(':');const item=candidateData[t][+i],k=candidateKey(t,item);if(savedCandidates[k])delete savedCandidates[k];else savedCandidates[k]=true;try{localStorage.setItem('tokyo-candidates-v2',JSON.stringify(savedCandidates))}catch(err){};(t==='food'?renderFood:renderStay)();}else if(layout){const [t,v]=layout.dataset.layout.split(':');document.getElementById(t+'-results').classList.toggle('cat-list',v==='list');layout.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===layout)));}else if(reset){const t=reset.dataset.reset;document.getElementById(t+'-controls').querySelectorAll('input,select').forEach(x=>{if(x.type==='checkbox')x.checked=false;else if(x.tagName==='SELECT')x.selectedIndex=0;else x.value=''});(t==='food'?renderFood:renderStay)();}});

initDay2();
document.querySelectorAll('[data-it-day]').forEach(itineraries.init);
const cs=getComputedStyle(document.documentElement);
const colOf=d=>cs.getPropertyValue(d.c).trim();
const R=d=>d.s.filter(p=>p.ll&&!p.air);
let cur='home';

function show(){let v=location.hash.slice(1);if(!VIEWS.includes(v))v='home';cur=v;document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));document.querySelectorAll('#tabs a').forEach(a=>a.toggleAttribute('aria-current',a.dataset.v===v));const ca=document.querySelector("#tabs a[aria-current]");if(ca)ca.setAttribute("aria-current","page");window.scrollTo(0,0);onScroll();}

const top=document.getElementById('top');
function onScroll(){const h=document.querySelector('.view.on .hero');}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('hashchange',show);
const hi=(k,on)=>{document.querySelectorAll('[data-k="'+k+'"]').forEach(e=>e.classList.toggle('hl',on));};
document.addEventListener('mouseover',e=>{const t=e.target.closest('[data-k]');document.querySelectorAll('.hl').forEach(x=>x.classList.remove('hl'));if(t)hi(t.dataset.k,true);});
document.addEventListener('click',e=>{const p=e.target.closest('.pin');if(!p)return;const el=document.getElementById('s'+p.dataset.k);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});document.querySelectorAll('.hl').forEach(x=>x.classList.remove('hl'));hi(p.dataset.k,true);}});
let saved={};try{saved=JSON.parse(localStorage.getItem('tokyo-check')||'{}')}catch(e){}
const ck=document.getElementById('check');
ck.innerHTML=CK.map((t,i)=>!t?'':'<li><label><input type="checkbox" id="ck'+i+'"'+(saved[i]?' checked':'')+'><span>'+esc(t)+'</span></label></li>').join('');
ck.addEventListener('change',e=>{const m=e.target.id.match(/^ck(\d+)$/);if(!m)return;saved[m[1]]=e.target.checked;try{localStorage.setItem('tokyo-check',JSON.stringify(saved))}catch(err){}});
document.getElementById('cred').textContent='사진 출처 — 위키미디어 공용: '+IMGS.filter(k=>CRED[k]&&!CRED[k].includes('사용자')).map(k=>CRED[k]).join(' · ')+' · 하얏트 리젠시 도쿄: Fotointheworld (CC BY 4.0), Another Believer (CC BY-SA 4.0), Matt @ PEK (CC BY-SA 2.0) · 카이센동 예시: yoppy (CC BY 2.0), Arashiyama (CC BY-SA 3.0), Arnaud 25 (CC BY-SA 4.0), RuinDig/Yuki Uchida (CC BY 4.0), FASTILY (CC BY-SA 4.0), Misei sen (CC BY 4.0), pelican (CC BY-SA 2.0), Savannah Rivka (CC BY-SA 4.0), Osumi Akari (CC BY-SA 4.0), KimonBerlin (CC BY-SA 2.0) · 장어·덴푸라: 663highland (CC BY 2.5), OiMax (CC BY 2.0), Dai@dai-a-log (CC BY 2.0), Unaju box tokyo (CC BY-SA 3.0), 江戸村のとくぞう (CC BY-SA 4.0), pelican (CC BY-SA 2.0), Kentin (CC BY-SA 4.0) · 건축 산책: Jean-Pierre Dalbéra (CC BY 2.0), Basile Morin (CC BY-SA 4.0), Wpcpey (CC BY-SA 4.0), Tak1701d (퍼블릭 도메인), 藤沢ぐぺ (CC0), Retail buildings/LV Ginza 20241021 (CC BY 4.0), Elliot Zach (CC BY 2.0), Kakidai (CC BY-SA 4.0), Angaurits (CC BY-SA 3.0), Wiiii (CC BY-SA 3.0), DXR (CC BY-SA 4.0) / 무인양품·이토야 사진은 직접 받은 사진';
show();
}

