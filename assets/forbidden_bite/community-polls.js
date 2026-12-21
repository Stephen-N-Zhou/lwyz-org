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
  function render(polls){
    cards.replaceChildren();
    for(const poll of polls){
      const card=el('article','poll-card'),heading=el('h4','',poll.question),form=el('form'),fieldset=el('fieldset');
      card.dataset.pollId=poll.id;
      const legend=el('legend','poll-legend','Choose one answer');fieldset.append(legend);
      const total=poll.options.reduce((n,o)=>n+o.votes,0);
      for(const option of poll.options){
        const label=el('label'),input=el('input');input.type='radio';input.name='poll-'+poll.id;input.value=String(option.choice);
        input.checked=saved[poll.id]===option.choice;input.required=true;label.append(input,document.createTextNode(option.label));fieldset.append(label);
      }
      const button=el('button','','Send vote');button.type='submit';
      const message=el('p','poll-status');message.setAttribute('role','status');
      if(saved[poll.id]!==undefined)message.textContent='Vote saved. You can change it.';
      form.append(fieldset,button,message);card.append(heading,form,el('p','poll-result-line',total+' votes'));
      for(const option of poll.options){
        const line=el('div','poll-result-line',option.label+' · '+option.votes),bar=el('div','poll-bar'),fill=el('i');
        fill.style.width=(option.votes/Math.max(1,total)*100)+'%';bar.append(fill);card.append(line,bar);
      }
      form.addEventListener('submit',async event=>{
        event.preventDefault();const selected=form.querySelector('input:checked');if(!selected)return;
        if(!connected){message.textContent='Connect to live polls before sending your vote.';return}
        button.disabled=true;message.textContent='Sending vote…';
        try{
          const response=await fetch(api+'/api/polls/vote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({clientId:saved.clientId,pollId:poll.id,choice:Number(selected.value)})});
          const data=await response.json();if(!response.ok)throw Error(data.error||'Could not save vote.');
          saved[poll.id]=Number(selected.value);try{localStorage.setItem(key,JSON.stringify(saved))}catch{}
          render(data.polls);status.textContent='Vote sent to the restaurant owner.';
          cards.querySelector('[data-poll-id="'+poll.id+'"] button')?.focus({preventScroll:true});
        }catch{message.textContent='Could not send your vote. Please try again.';button.disabled=false}
      });
      cards.append(card);
    }
  }
  let loading=false;
  async function load(){
    if(loading)return;loading=true;retry.hidden=true;status.textContent='Loading live results…';
    try{const response=await fetch(api+'/api/polls',{cache:'no-store'});if(!response.ok)throw Error();const data=await response.json();connected=true;render(data.polls);status.textContent='Live polls are ready. Choose an answer and tap Send vote.'}
    catch{connected=false;status.textContent='Live voting is temporarily unavailable. Please retry.';retry.hidden=false}
    finally{loading=false}
  }
  render(preview);retry.addEventListener('click',load);load();
})();
