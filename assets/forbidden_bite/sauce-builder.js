(()=>{
  'use strict';
  const host=document.getElementById('hotpot-sauce-builder');if(!host)return;
  const ingredients=[
    ['soy','Soy sauce','#66351d','liquid','Soy, often wheat'],
    ['vinegar','Black vinegar','#38251e','liquid','Check grain ingredients'],
    ['sesame','Sesame oil','#bc7924','oil','Sesame'],
    ['chili','Chili oil','#bc3825','chili','Chili · spicy'],
    ['garlic','Minced garlic','#ead7a0','garlic','Aromatic'],
    ['scallion','Scallions','#4a934a','green','Fresh'],
    ['cilantro','Cilantro','#27804f','leaf','Fresh'],
    ['ginger','Grated ginger','#dfbc65','ginger','Aromatic'],
    ['paste','Sesame paste','#ae7945','paste','Sesame'],
    ['peanut','Peanut sauce','#b57836','paste','Peanut · check soy'],
    ['seeds','Toasted sesame','#d5b16c','seeds','Sesame'],
    ['sugar','Sugar','#e8e5d5','sugar','Sweet']
  ].map(([id,name,color,kind,tags])=>({id,name,color,kind,tags}));
  const presets=[
    ['Garlic soy',{soy:2,garlic:1,scallion:1}],
    ['Tangy ginger',{vinegar:2,ginger:1,scallion:1}],
    ['Sesame comfort',{paste:2,sesame:1,soy:1}],
    ['Fiery dip',{chili:2,soy:1,garlic:1}]
  ];
  const byId=Object.fromEntries(ingredients.map(i=>[i.id,i]));
  let mix={};
  const grid=host.querySelector('.sauce-ingredients'),list=host.querySelector('.sauce-selected'),preview=host.querySelector('.sauce-preview'),status=host.querySelector('[role="status"]'),use=host.querySelector('.sauce-use'),clear=host.querySelector('.sauce-clear'),presetHost=host.querySelector('.sauce-presets'),tags=host.querySelector('.sauce-tags');
  function bits(kind){
    let out='';
    for(let n=0;n<12;n++){
      const x=30+(n*23%60),y=23+(n*17%41),r=(n*37)%180,transform='translate('+x+' '+y+') rotate('+r+')';
      if(kind==='green')out+='<g transform="'+transform+'"><ellipse rx="5" ry="3.5" fill="#559b50" stroke="#22643c"/><ellipse rx="2.5" ry="1.6" fill="#c3df84"/></g>';
      else if(kind==='leaf')out+='<path transform="'+transform+'" d="M0 6 Q-9 0 -4 -5 Q0 -8 2 -3 Q8 -8 8 -1 Q9 5 0 6" fill="#318352" stroke="#24663e"/>';
      else if(kind==='chili')out+='<path transform="'+transform+'" d="M-7 0 Q1 7 8 -3 Q0 1 -7 0" fill="#ed6141" stroke="#862b20"/>';
      else if(kind==='garlic'||kind==='ginger')out+='<path transform="'+transform+'" d="M-5 2 Q-5 -4 2 -6 Q8 -2 4 3 Q0 6 -5 2" fill="'+(kind==='garlic'?'#f7e8b9':'#e2bc61')+'" stroke="#ae8e4d"/>';
      else if(kind==='seeds')out+='<ellipse transform="'+transform+'" rx="3.5" ry="1.5" fill="#f1d99c" stroke="#ab8247"/>';
      else if(kind==='sugar')out+='<rect transform="'+transform+'" x="-2" y="-2" width="4" height="4" fill="#fff9e7" stroke="#c6bca3"/>';
      else if(kind==='paste')out+='<path d="M'+x+' '+y+' q8 -5 12 0" fill="none" stroke="#e0ad6d" stroke-width="2" stroke-linecap="round"/>';
    }
    return out;
  }
  function bowl(item,uid){
    const texture=['liquid','oil'].includes(item.kind)?'<path d="M30 40 Q52 28 83 38 M39 49 Q56 41 78 47" fill="none" stroke="#f3cf8b" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>':bits(item.kind);
    return '<svg viewBox="0 0 120 96" aria-hidden="true" focusable="false"><defs><radialGradient id="sauce-'+uid+'"><stop stop-color="'+item.color+'"/><stop offset="1" stop-color="#39251d"/></radialGradient><clipPath id="clip-'+uid+'"><ellipse cx="60" cy="42" rx="39" ry="23"/></clipPath></defs>'+
      '<ellipse cx="60" cy="83" rx="42" ry="7" fill="#503e2828"/><path d="M12 40 Q19 80 60 84 Q101 80 108 40" fill="#82a99a" stroke="#315f53" stroke-width="2"/>'+
      '<path d="M23 62 Q60 84 97 62" fill="none" stroke="#d7b65e" stroke-width="3"/><ellipse cx="60" cy="40" rx="48" ry="30" fill="#e5eee0" stroke="#35685b" stroke-width="2"/>'+
      '<ellipse cx="60" cy="42" rx="39" ry="23" fill="url(#sauce-'+uid+')"/><g clip-path="url(#clip-'+uid+')">'+texture+'</g><ellipse cx="60" cy="40" rx="45" ry="27" fill="none" stroke="#c7a553" stroke-width="1.7"/></svg>';
  }
  const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
  const cards=new Map();
  for(const item of ingredients){
    const card=make('button','sauce-ingredient');card.type='button';card.setAttribute('aria-label','Add one teaspoon of '+item.name);
    const art=make('span','sauce-art');art.innerHTML=bowl(item,'ingredient-'+item.id);
    const count=make('span','sauce-count','Add');card.append(art,make('strong','',item.name),make('small','',item.tags),count);
    card.addEventListener('click',()=>change(item.id,1));grid.append(card);cards.set(item.id,{card,count});
  }
  function change(id,delta){
    const total=Object.values(mix).reduce((a,b)=>a+b,0);
    if(delta>0&&((mix[id]||0)>=3||total>=12)){status.textContent='Use up to 3 teaspoons per ingredient and 12 total.';return}
    mix[id]=Math.max(0,(mix[id]||0)+delta);if(!mix[id])delete mix[id];
    render();status.textContent=byId[id].name+(delta>0?' added.':' reduced.');
  }
  function render(){
    const entries=Object.entries(mix).filter(([,n])=>n>0),total=entries.reduce((n,[,v])=>n+v,0);
    for(const item of ingredients){const {card,count}=cards.get(item.id),n=mix[item.id]||0;card.classList.toggle('is-selected',n>0);count.textContent=n?n+' tsp':'Add'}
    list.replaceChildren();tags.replaceChildren();
    if(!entries.length){list.append(make('p','sauce-empty','Tap ingredients to start your dip.'));preview.innerHTML=bowl({color:'#c7b895',kind:'liquid'},'preview');}
    else{
      const colors=entries.map(([id])=>byId[id]),base=colors.find(i=>['liquid','oil','paste'].includes(i.kind))||colors[0];
      const channels=[0,0,0];let weight=0;
      for(const [id,n] of entries){
        const item=byId[id];if(!['liquid','oil','paste'].includes(item.kind))continue;
        const rgb=item.color.slice(1).match(/../g).map(v=>parseInt(v,16));
        rgb.forEach((v,i)=>channels[i]+=v*n);weight+=n;
      }
      const color=weight?'#'+channels.map(v=>Math.round(v/weight).toString(16).padStart(2,'0')).join(''):base.color;
      preview.innerHTML=bowl({...base,color},'preview');
      const svg=preview.querySelector('svg'),clip=svg.querySelector('clipPath').id;
      const layer=document.createElementNS('http://www.w3.org/2000/svg','g');layer.setAttribute('clip-path','url(#'+clip+')');
      layer.innerHTML=colors.filter(i=>!['liquid','oil','paste'].includes(i.kind)).map(i=>bits(i.kind)).join('');svg.append(layer);
      for(const [id,n] of entries){
        const row=make('div','sauce-row'),label=make('span','',byId[id].name+' · '+n+' tsp');
        const minus=make('button','','−'),plus=make('button','','+');minus.type=plus.type='button';
        minus.setAttribute('aria-label','Remove one teaspoon of '+byId[id].name);plus.setAttribute('aria-label','Add one teaspoon of '+byId[id].name);
        minus.addEventListener('click',()=>{change(id,-1);cards.get(id).card.focus()});
        plus.addEventListener('click',()=>{change(id,1);cards.get(id).card.focus()});row.append(label,minus,plus);list.append(row);
      }
      for(const tag of new Set(colors.map(i=>i.tags)))tags.append(make('span','',tag));
    }
    use.disabled=!total;clear.disabled=!total;host.querySelector('.sauce-total').textContent=total+' tsp total';
  }
  for(const [name,recipe] of presets){
    const button=make('button','sauce-preset',name);button.type='button';
    button.addEventListener('click',()=>{mix={...recipe};render();status.textContent=name+' loaded. Adjust any ingredient.'});presetHost.append(button);
  }
  clear.addEventListener('click',()=>{mix={};render();status.textContent='Sauce cleared.'});
  use.addEventListener('click',()=>{
    const entries=Object.entries(mix).filter(([,n])=>n>0);if(!entries.length)return;
    const label=entries.map(([id,n])=>byId[id].name+' '+n+' tsp').join(', ');
    window.dispatchEvent(new CustomEvent('forbidden-bite:sauce-selected',{detail:{label:'Custom dip: '+label}}));
    status.textContent='Custom sauce selected for your hot pot. Continue building your pot below.';
  });
  render();
})();
