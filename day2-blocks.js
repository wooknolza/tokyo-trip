// Day 2 stops 1-9: compact block cards (photo, name, Japanese name · type, short description, tip).
// The original facts, menu and link lists stay inside "자세히 보기".
(function () {
  const SUB = [
    'Fuglen Asakusa · 오슬로에서 온 노르웨이식 카페',
    'Asakusa Culture Tourist Information Center · 설계 구마 겐고 (2012)',
    'Kaminarimon · 센소지의 정문',
    'Nakamise-dori · 센소지로 이어지는 약 250m 참배길 상점가',
    'Sensō-ji & Asakusa Shrine · 도쿄에서 가장 오래된 절과 신사',
    'Shin-Nakamise · 지붕이 있는 전통 상점가',
    'Komagata Maekawa · 스미다강변 장어 전문점 (예약 완료)',
    'Azumabashi & Asahi Group HQ · 스미다강 다리와 맥주 회사 본사',
    'Asahi Sky Room · 본사 22층 전망 라운지'
  ];
  const css = '<style>'+
    '#v-day2 .day2-card.d2b{display:grid;grid-template-columns:132px minmax(0,1fr);gap:14px;align-items:start;padding:14px;border-radius:14px;box-shadow:none}'+
    '#v-day2 .d2b .day2-photos{margin:0;display:block}'+
    '#v-day2 .d2b .day2-photos figure{margin:0}#v-day2 .d2b .day2-photos figure+figure{display:none}'+
    '#v-day2 .d2b .day2-photos img{width:132px;height:100px;object-fit:cover;border-radius:8px;display:block;aspect-ratio:auto}'+
    '#v-day2 .d2b .day2-photos figcaption{display:none}'+
    '#v-day2 .d2b .day2-copy{padding:0;min-width:0}'+
    '#v-day2 .d2b .d2b-head{display:flex;align-items:center;margin:0;padding:0;border:0}'+
    '#v-day2 .d2b h3{margin:0;font-size:18px}'+
    '#v-day2 .d2b .d2b-sub{margin:2px 0 4px;font-size:13px;color:var(--soft)}'+
    '#v-day2 .d2b .d2b-time{margin:0 0 6px;font-size:13px;font-weight:700;color:#a70024}'+
    '#v-day2 .d2b .d2b-desc{margin:0;font-size:14px;line-height:1.55}'+
    '#v-day2 .d2b .d2b-tip{margin:6px 0 0;font-size:13px;color:#7a5a12}'+
    '#v-day2 .d2b .d2b-more{margin-top:8px}#v-day2 .d2b .d2b-more>summary{cursor:pointer;color:#a70024;font-weight:700;font-size:14px}'+
    '#v-day2 .d2b .d2b-more[open]>summary{margin-bottom:8px}'+
    '#v-day2 .d2b .day2-open-detail{display:none}#v-day2 .d2b{cursor:pointer}'+
    '@media(max-width:600px){#v-day2 .day2-card.d2b{grid-template-columns:96px minmax(0,1fr)}#v-day2 .d2b .day2-photos img{width:96px;height:76px}}'+
    '</style>';
  document.head.insertAdjacentHTML('beforeend', css);

  document.addEventListener('DOMContentLoaded', () => {
    const section = document.getElementById('v-day2');
    if (!section) return;
    section.querySelectorAll('.day2-card[data-day2-stop]').forEach(card => {
      const i = Number(card.dataset.day2Stop);
      if (i > 8 || card.classList.contains('d2b')) return;
      const copy = card.querySelector('.day2-copy');
      const h3 = copy && copy.querySelector('h3');
      if (!copy || !h3) return;
      const time = copy.querySelector('.day2-card-head time');
      const tag = copy.querySelector('.day2-card-head .tag');
      const jp = copy.querySelector('.jp');
      const why = copy.querySelector('.day2-why');
      const desc = [...copy.children].find(el => el.tagName === 'P' && !el.classList.contains('jp') && !el.classList.contains('day2-why'));

      const sub = document.createElement('p');
      sub.className = 'd2b-sub';
      sub.textContent = [jp ? jp.textContent.trim() : '', SUB[i]].filter(Boolean).join(' · ');
      const t = document.createElement('p');
      t.className = 'd2b-time';
      t.textContent = (time ? time.textContent : '') + (tag ? ' · ' + tag.textContent : '');
      if (desc) desc.classList.add('d2b-desc');
      if (why) { why.className = 'd2b-tip'; }

      const more = document.createElement('details');
      more.className = 'd2b-more';
      more.innerHTML = '<summary>자세히 보기</summary>';
      const head = copy.querySelector('.day2-card-head');
      const rest = [...copy.children].filter(el => el !== h3 && el !== sub && el !== t && el !== desc && el !== why &&
        el !== head && !el.classList.contains('jp'));
      const openBtn = rest.find(el => el.classList && el.classList.contains('day2-open-detail'));
      const extras = rest.filter(el => el !== openBtn && !el.matches('dl.day2-facts'));
      rest.filter(el => el.matches('dl.day2-facts')).forEach(el => el.remove());
      extras.forEach(el => more.append(el));
      more.querySelector('summary').textContent = '메뉴·평점·링크';

      // The map script prepends the number badge into .day2-card-head later, so the title lives there.
      head.replaceChildren(h3);
      head.className = 'day2-card-head d2b-head';
      copy.prepend(head);
      head.after(sub, t);
      if (desc) t.after(desc);
      if (why) (desc || t).after(why);
      if (jp) jp.remove();
      more.addEventListener('click', e => { if (!e.target.closest('a,button')) e.stopPropagation(); });
      if (openBtn) copy.append(openBtn);
      if (more.children.length > 1) copy.append(more);
      card.classList.add('d2b');
    });
  });
})();
