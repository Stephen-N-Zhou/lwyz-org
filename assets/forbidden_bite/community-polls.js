(()=>{
  'use strict';
  const host=document.getElementById('community-polls');if(!host)return;
  const api='https://forbidden-bite-orders.localmonkey1.chatgpt.site';
  const cards=host.querySelector('.poll-cards'),status=host.querySelector('[role="status"]'),key='forbidden-bite-community-polls-v1';
  const retry=host.querySelector('.poll-retry');
  const questions=[
    ['broth','Which hot pot broth would you choose?',['Ginger-scallion','Tomato and ginger','Mushroom','Mala chili','Seafood']],
    ['sauce','Which dipping sauce sounds best?',['Garlic and soy','Sesame and scallion','Black vinegar and ginger','Chili oil','Peanut and sesame']],
    ['seasonal','What should be on the next seasonal menu?',['Winter seafood feast','Golden dumpling basket','Roast duck tasting','Mushroom noodle special','Fruit and sesame desserts']],
    ['table','How would you celebrate at Forbidden Bite?',['Family hot pot','Chef’s tasting menu','Dim sum brunch','Celebration banquet','A quick noodle lunch']]
  ];
  const preview=questions.map(([id,question,options])=>({id,question,options:options.map((label,choice)=>({label,choice,votes:0}))}));
  let connected=false;
  let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
  function uuid(){
    if(globalThis.crypto?.randomUUID)return crypto.randomUUID();
    const b=new Uint8Array(16);crypto.getRandomValues(b);b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;
    const h=Array.from(b,n=>n.toString(16).padStart(2,'0')).join('');
    return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);
  }
  if(!saved.clientId){saved.clientId=uuid();try{localStorage.setItem(key,JSON.stringify(saved))}catch{}}
  function el(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node}
  const themes={
    broth:{label:'Hot pot lab',symbol:'🍲',colors:['#c5a15e','#d96245','#9b805e','#c84532','#55a6a0'],foods:['ginger','tomato','mushroom','chili','shrimp']},
    sauce:{label:'Dipping bar',symbol:'🥢',colors:['#875632','#60935b','#745047','#d34830','#c39653'],foods:['garlic','scallion','ginger','chili','sesame']},
    seasonal:{label:'Chef’s board',symbol:'✦',colors:['#d16b49','#d1a24c','#a85d39','#8b7959','#b56774'],foods:['shrimp','dumpling','duck','mushroom','dessert']},
    table:{label:'Table planner',symbol:'🏮',colors:['#c17a44','#618b77','#d0a052','#ad5649','#9a8057'],foods:['broth','plate','dumpling','feast','noodles']}
  };
  function art(food,color){
    const oval=(x,y,rx,ry,fill,stroke='none')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'"/>';
    const path=(d,fill,stroke='none',width=1.5)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
    let bits='';
    const dumpling=(x,y,r)=>'<g transform="translate('+x+' '+y+') rotate('+r+')">'+path('M-10 3 Q-10 -8 0 -10 Q10 -7 11 3 Q1 9 -10 3','#f5d998','#a17a40')+path('M-7 0 Q-3 -2 -4 -6 M-1 1 Q2 -2 1 -7 M5 1 Q7 -2 6 -5','none','#b58a4c')+'</g>';
    if(food==='dumpling')bits=[dumpling(28,34,-15),dumpling(46,30,8),dumpling(39,42,-5)].join('');
    else if(food==='mushroom'){for(const [x,y] of [[27,33],[44,27],[48,40]])bits+=path('M'+(x-3)+' '+y+' l-1 8 q4 3 7 0 l-2 -9','#e7c799','#8c6745')+path('M'+(x-9)+' '+y+' q2 -14 10 -13 q9 2 10 13 q-10 4 -20 0','#926748','#664b36')}
    else if(food==='shrimp'){for(const [x,y] of [[27,32],[46,31],[39,43]])bits+=path('M'+(x+6)+' '+(y-4)+' q-12 -7 -13 3 q-1 9 10 7 l-2 -4 q-5 1 -4 -3 q1 -4 6 0 z','#f28b69','#a64f3b')}
    else if(food==='noodles'){for(let i=0;i<5;i++)bits+=path('M'+(20+i*2)+' '+(29+i*3)+' q9 -8 16 0 t17 0','none','#f4ce72',2.2)}
    else if(food==='dessert'){bits=oval(31,32,9,8,'#f7d6ac','#a6635a')+oval(45,33,9,8,'#e9ad9d','#a6635a')+oval(38,42,8,6,'#f2c582','#a6635a')}
    else if(food==='duck'){for(let i=0;i<4;i++)bits+=path('M'+(21+i*8)+' 31 l9 -5 5 12 -10 5 z','#a54d2d','#723824')+path('M'+(22+i*8)+' 31 l8 -4','none','#f0ba70',2)}
    else if(food==='tomato'||food==='chili'){for(const [x,y] of [[26,32],[44,29],[41,42]])bits+=food==='tomato'?oval(x,y,7,5,'#d95e44','#9e3d2c'):path('M'+(x-7)+' '+y+' q10 9 16 -5 q-7 4 -16 5','#c63326','#842a21')}
    else if(food==='scallion'||food==='ginger'||food==='garlic'||food==='sesame'){for(let i=0;i<13;i++){const x=22+(i*13%34),y=27+(i*7%17);bits+=food==='scallion'?oval(x,y,3,2,'#82b85d','#397746'):food==='sesame'?oval(x,y,2.2,1.2,'#f1d18c','#9e7843'):path('M'+(x-3)+' '+y+' l4 -3 4 3 -4 3 z',food==='garlic'?'#f5e3b4':'#e7b85c','#b68b46')}}
    else if(food==='feast'||food==='plate'){bits=dumpling(28,31,-15)+oval(46,31,8,6,'#bd6844','#8e4b33')+path('M23 42 q10 -9 19 0 t13 -3','none','#83a85e',3)}
    else {for(let i=0;i<7;i++)bits+=path('M'+(22+i*5)+' '+(30+i%3*4)+' q4 -5 7 0','none',i%2?'#86ad65':'#f1cb76',2.4)}
    return '<svg viewBox="0 0 76 62" aria-hidden="true" focusable="false">'+oval(38,55,27,4,'#49352124')+path('M9 32 Q12 54 38 56 Q64 54 67 32','#568b79','#315e50',2)+path('M16 44 Q38 57 60 44','none','#dfb85e',2)+oval(38,31,30,18,'#f3e8cb','#315e50')+oval(38,32,25,13,color,'#a2834b')+bits+'</svg>';
  }

  const drafts={};
  function celebrate(card){
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
    const burst=el('div','poll-burst');burst.setAttribute('aria-hidden','true');
    for(let i=0;i<18;i++){
      const piece=el('i');piece.style.setProperty('--x',Math.cos(i*2.4)*(65+i*3)+'px');
      piece.style.setProperty('--y',-35-(i%6)*18+'px');piece.style.setProperty('--r',i*43+'deg');
      piece.style.setProperty('--c',['#d6a23b','#408665','#c45036'][i%3]);burst.append(piece);
    }
    card.append(burst);setTimeout(()=>burst.remove(),950);
  }
  function render(polls){
    cards.replaceChildren();
    for(const [index,poll] of polls.entries()){
      const theme=themes[poll.id]||themes.table;
      const card=el('article','poll-card'),heading=el('h3','',poll.question),form=el('form'),fieldset=el('fieldset');
      card.dataset.pollId=poll.id;card.style.setProperty('--poll-accent',theme.colors[0]);
      const cardHead=el('header','poll-card-heading'),headCopy=el('div','poll-heading-copy');
      const cover=el('img','poll-board-photo');cover.src='/assets/forbidden_bite/poll-photos/'+poll.id+'-5.webp';cover.alt='';cover.loading='lazy';cover.decoding='async';
      cover.addEventListener('error',()=>cover.remove(),{once:true});
      const kicker=el('div','poll-kicker');kicker.append(el('span','poll-symbol',theme.symbol),el('span','',theme.label),el('span','poll-number','0'+(index+1)));
      const legend=el('legend','poll-legend','Pick your favorite');fieldset.append(legend);
      const options=el('div','poll-options');fieldset.append(options);
      const total=poll.options.reduce((n,o)=>n+o.votes,0);
      for(const option of poll.options){
        const label=el('label','poll-choice'),input=el('input');input.type='radio';input.name='poll-'+poll.id;input.value=String(option.choice);
        input.checked=(drafts[poll.id]??saved[poll.id])===option.choice;input.required=true;
        const face=el('span','poll-choice-face'),picture=el('span','poll-choice-art');
        const n=option.choice%theme.colors.length;
        const photo=el('img','poll-food-photo');photo.alt='';photo.loading='lazy';photo.decoding='async';
        photo.src='/assets/forbidden_bite/poll-photos/'+poll.id+'-'+n+'.webp';
        photo.addEventListener('error',()=>{picture.innerHTML=art(theme.foods[n],theme.colors[n])},{once:true});picture.append(photo);
        const name=el('span','poll-choice-name',option.label);
        face.append(picture,name,el('span','poll-choice-check','✓'));label.append(input,face);options.append(label);
        input.addEventListener('change',()=>{drafts[poll.id]=option.choice});
      }
      const button=el('button','poll-submit');button.type='submit';button.textContent=saved[poll.id]!==undefined?'Update vote':'Cast my vote';
      const message=el('p','poll-status');message.setAttribute('role','status');
      if(saved[poll.id]!==undefined)message.textContent='✓ Vote saved. Change your pick anytime.';
      form.append(fieldset,button,message);headCopy.append(kicker,heading);cardHead.append(headCopy,cover);card.append(cardHead,form);
      const results=el('details','poll-results'),summary=el('summary','',connected?'Live results · '+total+' vote'+(total===1?'':'s'):'Results available when connected');
      results.append(summary);
      for(const option of poll.options){
        const percent=total?Math.round(option.votes/total*100):0;
        const line=el('div','poll-result-line',option.label+' · '+percent+'% ('+option.votes+')'),bar=el('div','poll-bar'),fill=el('i');
        fill.style.width=percent+'%';bar.append(fill);results.append(line,bar);
      }
      card.append(results);
      form.addEventListener('submit',async event=>{
        event.preventDefault();const selected=form.querySelector('input:checked');if(!selected)return;
        if(!connected){message.textContent='Connect to live polls before sending your vote.';return}
        button.disabled=true;message.textContent='Sending vote…';
        try{
          const response=await fetch(api+'/api/polls/vote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({clientId:saved.clientId,pollId:poll.id,choice:Number(selected.value)})});
          const data=await response.json();if(!response.ok)throw Error(data.error||'Could not save vote.');
          saved[poll.id]=Number(selected.value);delete drafts[poll.id];try{localStorage.setItem(key,JSON.stringify(saved))}catch{}
          render(data.polls);status.textContent='✓ Vote counted! Thanks for helping shape Forbidden Bite.';
          const updated=cards.querySelector('[data-poll-id="'+poll.id+'"]');celebrate(updated);updated.querySelector('.poll-submit')?.focus({preventScroll:true});
        }catch{message.textContent='Could not send your vote. Please try again.';button.disabled=false}
      });
      cards.append(card);
    }
  }

  let loading=false;
  async function load(){
    if(loading)return;loading=true;retry.hidden=true;status.textContent='Loading live results…';
    try{const response=await fetch(api+'/api/polls',{cache:'no-store'});if(!response.ok)throw Error();const data=await response.json();connected=true;render(data.polls);status.textContent='Live polls are ready. Pick a dish and tap Cast my vote.'}
    catch{connected=false;status.textContent='Live voting is temporarily unavailable. Please retry.';retry.hidden=false}
    finally{loading=false}
  }
  render(preview);retry.addEventListener('click',load);load();
})();
