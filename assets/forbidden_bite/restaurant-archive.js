(()=>{
  'use strict';
  const frame=document.querySelector('.scroll-frame'),entries=document.querySelector('.archive-entries'),replay=document.querySelector('.archive-replay');
  if(!frame||!entries||!replay)return;
  let earned={};try{earned=JSON.parse(localStorage.getItem('forbidden-bite-achievements-v1')||'{}').surprises||{}}catch{}
  for(const [i,secret] of (window.ForbiddenBiteSecrets||[]).entries()){
    const row=document.createElement('article');row.className='archive-entry';
    const emblem=document.createElement('div');emblem.className='archive-emblem';emblem.textContent=secret.art;emblem.setAttribute('aria-hidden','true');
    const copy=document.createElement('div'),number=document.createElement('p'),title=document.createElement('h3'),recipe=document.createElement('p'),state=document.createElement('small');
    number.className='entry-number';number.textContent='Discovery '+String(i+1).padStart(2,'0');
    title.textContent=secret.title;recipe.textContent=secret.recipe;state.textContent=earned[secret.title]?'Unlocked in this browser':'Not yet unlocked';
    copy.append(number,title,recipe,state);row.append(emblem,copy);entries.append(row);
  }
  function unroll(){
    frame.classList.remove('is-unrolling');
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
    void frame.offsetWidth;frame.classList.add('is-unrolling');
  }
  frame.addEventListener('animationend',event=>{if(event.target.classList.contains('archive-paper'))frame.classList.remove('is-unrolling')});
  replay.addEventListener('click',unroll);
  requestAnimationFrame(unroll);
})();
