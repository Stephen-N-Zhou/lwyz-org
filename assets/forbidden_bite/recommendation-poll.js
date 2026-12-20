(()=>{
  'use strict';
  const host=document.getElementById('recommendation-poll');if(!host)return;
  const api='https://forbidden-bite-orders.localmonkey1.chatgpt.site';
  const form=host.querySelector('form'),select=form.elements.dish,note=form.elements.note,status=host.querySelector('[role="status"]'),results=host.querySelector('.poll-results'),button=form.querySelector('button');
  const key='forbidden-bite-recommendation-v1';
  let saved={};
  try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
  const uuid=()=>{if(globalThis.crypto?.randomUUID)return crypto.randomUUID();const b=new Uint8Array(16);crypto.getRandomValues(b);b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;const h=Array.from(b,n=>n.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20)};
  if(!saved.clientId){saved.clientId=uuid();try{localStorage.setItem(key,JSON.stringify(saved))}catch{}}
  function showVotes(votes){
    results.replaceChildren();const total=votes.reduce((n,v)=>n+Number(v.votes),0);
    const title=document.createElement('p');title.className='poll-total';title.textContent=total+' recommendation'+(total===1?'':'s')+' shared';results.append(title);
    for(const vote of votes.slice(0,8)){
      const row=document.createElement('div');row.className='poll-result';
      const label=document.createElement('span');label.textContent=vote.dish+' · '+vote.votes;
      const track=document.createElement('div');track.className='poll-track';const fill=document.createElement('i');fill.style.width=(Number(vote.votes)/Math.max(1,total)*100)+'%';track.append(fill);row.append(label,track);results.append(row);
    }
  }
  async function load(){
    try{
      const response=await fetch(api+'/api/poll',{cache:'no-store'});if(!response.ok)throw Error();
      const data=await response.json();const current=select.value||saved.dish||'';
      select.replaceChildren(new Option('Choose a dish',''));
      for(const item of data.options)select.add(new Option(item.name+' · '+item.section,item.name));
      select.value=current;if(saved.note)note.value=saved.note;
      showVotes(data.votes);button.disabled=false;
      status.textContent=saved.dish?'Your previous vote is selected. You can update it.':'Choose a dish to recommend. No sign-in needed.';
    }catch{status.textContent='The poll is unavailable right now. Open this section again to retry.';button.disabled=true}
  }
  host.addEventListener('toggle',()=>{if(host.open)load()});
  form.addEventListener('submit',async event=>{
    event.preventDefault();if(!select.value)return;button.disabled=true;status.textContent='Sending your recommendation…';
    try{
      const response=await fetch(api+'/api/votes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({clientId:saved.clientId,dish:select.value,note:note.value})});
      const data=await response.json();if(!response.ok)throw Error(data.error||'Could not save your vote.');
      saved={clientId:saved.clientId,dish:select.value,note:note.value};try{localStorage.setItem(key,JSON.stringify(saved))}catch{}
      showVotes(data.votes);status.textContent='Recommendation sent to the restaurant owner.';
    }catch(e){status.textContent=e.message==='Failed to fetch'?'Could not connect. Please try again.':e.message||'Could not connect. Please try again.'}
    finally{button.disabled=false}
  });
})();
