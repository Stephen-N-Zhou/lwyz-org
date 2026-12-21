(()=>{
  'use strict';
  const key='forbidden-bite-achievements-v1';
  const normalize=s=>String(s||'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const groups={
    appetizer:/cucumber|popcorn chicken|dumpling|spring roll|scallion pancake|wings|shrimp toast|bao bun/,
    noodle:/noodle|udon|wonton/,
    soup:/soup|hot sour|lotus root/,
    pot:/hot pot|clay pot/,
    seafood:/shrimp|prawn|crab|lobster|clam|seafood|bass|steamed fish/,
    vegetable:/cucumber|greens|eggplant|broccoli|snap peas|bok choy|veggie/,
    rice:/rice|char siu bowl|mapo tofu bowl|dragon beef bowl/,
    dessert:/sweet sin|jade pillows|ice cream|pudding|dessert/,
    drink:/tea|latte|sparkler|cold brew/,
    special:/feast|celebration|midnight bowl|wagyu|pork belly|peking duck/
  };
  const count=(s,g)=>Object.entries(s.dishes).reduce((n,[name,q])=>n+(groups[g].test(name)?q:0),0);
  const variety=s=>Object.keys(s.dishes).length;
  const milestones=[
    ['First Bite','Share your first order summary.','✦',s=>s.orders>=1],
    ['Regular Guest','Share 5 order summaries.','🏮',s=>s.orders>=5],
    ['House Favorite','Share 15 order summaries.','🏅',s=>s.orders>=15],
    ['Appetizer Scout','Order 1 appetizer.','🥢',s=>count(s,'appetizer')>=1],
    ['Appetizer King','Order 10 appetizers.','👑',s=>count(s,'appetizer')>=10],
    ['Noodle Knight','Order 3 noodle dishes.','⚔',s=>count(s,'noodle')>=3],
    ['Noodle Master','Order 10 noodle dishes.','🍜',s=>count(s,'noodle')>=10],
    ['Broth Explorer','Order 3 soups.','🥣',s=>count(s,'soup')>=3],
    ['Hot Pot Host','Order a hot pot.','🍲',s=>count(s,'pot')>=1],
    ['Hot Pot Legend','Order 5 hot pots.','♨',s=>count(s,'pot')>=5],
    ['Seafood Scout','Order 3 seafood dishes.','🦐',s=>count(s,'seafood')>=3],
    ['Ocean Captain','Order 10 seafood dishes.','⚓',s=>count(s,'seafood')>=10],
    ['Garden Guest','Order 3 vegetable dishes.','🥬',s=>count(s,'vegetable')>=3],
    ['Jade Gardener','Order 10 vegetable dishes.','🌿',s=>count(s,'vegetable')>=10],
    ['Rice Rookie','Order a rice dish.','🍚',s=>count(s,'rice')>=1],
    ['Rice Champion','Order 8 rice dishes.','🏆',s=>count(s,'rice')>=8],
    ['Sweet Tooth','Order a dessert.','🍨',s=>count(s,'dessert')>=1],
    ['Dessert Duchess','Order 5 desserts.','🍮',s=>count(s,'dessert')>=5],
    ['Tea Taster','Order a drink or tea.','🍵',s=>count(s,'drink')>=1],
    ['Tea Scholar','Order 6 drinks or teas.','📜',s=>count(s,'drink')>=6],
    ['Specials Seeker','Order a house special.','✨',s=>count(s,'special')>=1],
    ['Banquet Star','Order 4 house specials.','🌟',s=>count(s,'special')>=4],
    ['Curious Diner','Try 5 different dishes.','🧭',s=>variety(s)>=5],
    ['Menu Explorer','Try 12 different dishes.','🗺',s=>variety(s)>=12],
    ['Menu Scholar','Try 25 different dishes.','📚',s=>variety(s)>=25],
    ['Shared Table','Include 4 different dishes in one order.','🍽',s=>s.maxKinds>=4],
    ['Feast Planner','Include 8 different dishes in one order.','🎉',s=>s.maxKinds>=8],
    ['Generous Table','Share a summary totaling $50 or more.','🪙',s=>s.maxTotal>=50],
    ['Grand Banquet','Share a summary totaling $150 or more.','💎',s=>s.maxTotal>=150],
    ['Forbidden Bite Champion','Share 30 order summaries.','🏮',s=>s.orders>=30]
  ];
  // Surprise recipes are evaluated only after a successful order summary.
  const surprises=[
    {title:'The Jade Lantern',art:'🏮',matches:n=>['forbidden popcorn chicken','smashed cucumbers','pork chive dumplings'].every(x=>n.some(y=>y.includes(x)))},
    {title:'Moonlit Table',art:'🌙',matches:n=>n.some(x=>/noodle|udon/.test(x))&&n.some(x=>/tea|matcha/.test(x))&&n.some(x=>/pudding|ice cream|sweet sin/.test(x))},
    {title:'Pearl Dragon Feast',art:'🐉',matches:n=>n.some(x=>/lobster|crab/.test(x))&&n.some(x=>/shrimp|prawns|seafood/.test(x))&&n.some(x=>/greens|bok choy/.test(x))}
  ];
  const empty=()=>({orders:0,dishes:{},maxKinds:0,maxTotal:0,unlocked:{},surprises:{},receipts:[]});
  let state=empty();
  try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved&&typeof saved==='object')state={...state,...saved}}catch{}
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}};
  const host=document.getElementById('achievement-book');
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
  let filter='all';
  function render(){
    if(!host)return;
    const grid=host.querySelector('.achievement-grid'),progress=host.querySelector('.achievement-progress');
    if(!grid)return;
    const earned=milestones.filter((a,i)=>state.unlocked[i]).length;
    progress.textContent=earned+' of 30 unlocked';
    host.querySelector('.achievement-meter i').style.width=(earned/30*100)+'%';
    grid.replaceChildren();
    milestones.forEach(([title,description,icon],i)=>{
      const unlocked=!!state.unlocked[i];if(filter==='earned'&&!unlocked)return;
      const card=el('article','achievement-card '+(unlocked?'is-earned':'is-locked'));
      const badge=el('div','achievement-badge',icon);badge.setAttribute('aria-hidden','true');
      const copy=el('div','achievement-copy');copy.append(el('small','achievement-state',unlocked?'✓ Unlocked':'Locked'),el('h3','',title),el('p','',description));
      card.append(badge,copy);grid.append(card);
    });
    if(!grid.children.length)grid.append(el('p','achievement-empty','Your unlocked badges will appear here after you share an order summary.'));
  }
  function showSurprise(s){
    const dialog=el('dialog','secret-celebration');dialog.setAttribute('aria-label','Secret discovery unlocked');
    const content=el('div','secret-content'),spark=el('div','secret-spark',s.art);spark.setAttribute('aria-hidden','true');
    const sparks=el('div','secret-particles');sparks.setAttribute('aria-hidden','true');
    for(let i=0;i<20;i++){const particle=el('i');particle.style.setProperty('--angle',i*18+'deg');particle.style.setProperty('--delay',(i%5)*.07+'s');sparks.append(particle)}
    content.append(sparks,el('p','secret-kicker','✦ Secret discovery ✦'),spark,el('h2','',s.title),el('p','','A hidden restaurant surprise has been unlocked!'));
    const close=el('button','secret-close','Continue');close.type='button';close.addEventListener('click',()=>dialog.close());
    content.append(close);dialog.append(content);document.body.append(dialog);
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});
    if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
  }
  function toast(names){
    if(!names.length)return;
    const box=el('div','achievement-toast','🏅 Badge unlocked · '+names.join(', '));box.setAttribute('role','status');
    const success=document.querySelector('.checkout-success');
    if(success){box.classList.add('achievement-inline-toast');success.append(box)}else document.body.append(box);
    setTimeout(()=>box.remove(),10000);
  }
  window.addEventListener('forbidden-bite:demo-order-completed',event=>{
    const d=event.detail;if(!d||!Array.isArray(d.items)||!d.items.length)return;
    const receipt=d.submissionId||d.id;if(!receipt||state.receipts.includes(receipt))return;
    const items=d.items.filter(x=>x&&Number(x.price)>0&&normalize(x.name)&&Number.isInteger(Number(x.quantity))&&Number(x.quantity)>0);
    if(!items.length)return;
    const names=items.map(x=>normalize(x.name));
    state.orders++;state.receipts.push(receipt);state.receipts=state.receipts.slice(-100);
    state.maxKinds=Math.max(state.maxKinds,new Set(names).size);state.maxTotal=Math.max(state.maxTotal,Number(d.total)||0);
    items.forEach(x=>{const n=normalize(x.name);state.dishes[n]=(state.dishes[n]||0)+Math.min(20,Number(x.quantity))});
    const newly=[];
    milestones.forEach(([title,, ,test],i)=>{if(!state.unlocked[i]&&test(state)){state.unlocked[i]=true;newly.push(title)}});
    const found=surprises.filter(s=>!state.surprises[s.title]&&s.matches(names));found.forEach(s=>state.surprises[s.title]=true);
    save();render();toast(newly);
    if(found.length)setTimeout(()=>showSurprise(found[0]),350);
  });
  if(host){
    host.querySelectorAll('[data-achievement-filter]').forEach(button=>button.addEventListener('click',()=>{
      filter=button.dataset.achievementFilter;host.querySelectorAll('[data-achievement-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render();
    }));
    render();
  }
  function openTarget(){
    const target=document.getElementById(location.hash.slice(1));
    if(target?.tagName==='DETAILS')target.open=true;
  }
  document.querySelectorAll('a[href="#community-polls"],a[href="#achievement-book"]').forEach(link=>link.addEventListener('click',()=>{
    const target=document.getElementById(link.hash.slice(1));if(target?.tagName==='DETAILS')target.open=true;
  }));
  window.addEventListener('hashchange',openTarget);openTarget();
})();
