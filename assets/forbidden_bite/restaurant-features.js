(()=>{
  const key='forbidden-bite-favorite-dishes-v1',list=document.getElementById('dish-favorites-list');
  if(!list)return;
  const read=()=>{try{const value=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(value)?value:[]}catch{return[]}};
  const save=items=>{try{localStorage.setItem(key,JSON.stringify(items))}catch{}};
  const render=()=>{
    const favorites=read();list.replaceChildren();
    if(!favorites.length){const empty=document.createElement('p');empty.textContent='No favorites saved yet. Tap “Save favorite” on a menu dish to keep it here.';list.append(empty);return;}
    favorites.forEach(item=>{const card=document.createElement('article');card.className='dish-favorite-card';const name=document.createElement('button');name.type='button';name.className='dish-detail-trigger dish-detail-title-trigger';name.textContent=item.name;name.dataset.dishDetails=JSON.stringify({dish:item.dish,section:item.section});name.setAttribute('aria-haspopup','dialog');const detail=document.createElement('p');detail.textContent=item.dish.description||'';const price=document.createElement('span');price.className='dish-favorite-price';price.textContent=`$${Number(item.dish.price||0).toFixed(2)}`;const actions=document.createElement('div');actions.className='dish-favorite-actions';const add=document.createElement('button');add.type='button';add.className='add-to-cart';add.textContent='Add to pretend cart';add.dataset.orderItem=JSON.stringify({name:item.name,price:Number(item.dish.price||0)});const remove=document.createElement('button');remove.type='button';remove.className='dish-favorite-remove';remove.textContent='Remove';remove.setAttribute('aria-label',`Remove ${item.name} from favorites`);remove.addEventListener('click',()=>{save(read().filter(entry=>entry.name!==item.name));render()});actions.append(add,remove);card.append(name,detail,price,actions);list.append(card)});
  };
  const enhance=row=>{
    if(row.dataset.favoriteEnhanced)return;
    const trigger=row.querySelector('.dish-detail-trigger');if(!trigger)return;
    let detail;try{detail=JSON.parse(trigger.dataset.dishDetails||'{}')}catch{return}
    const dish=detail.dish||{name:trigger.textContent,price:Number(row.querySelector('.price,.seasonal-price')?.textContent.replace(/[^\d.]/g,'')||0),description:row.querySelector('.detail')?.textContent||''};
    const section=detail.section||row.dataset.section||'Menu';
    const button=document.createElement('button');button.type='button';button.className='favorite-toggle';button.setAttribute('aria-pressed',String(read().some(item=>item.name===dish.name)));button.textContent=button.getAttribute('aria-pressed')==='true'?'Saved':'Save favorite';button.setAttribute('aria-label',`${button.textContent} ${dish.name}`);
    button.addEventListener('click',()=>{const favorites=read(),exists=favorites.some(item=>item.name===dish.name);save(exists?favorites.filter(item=>item.name!==dish.name):[{name:dish.name,dish,section},...favorites]);const saved=!exists;button.textContent=saved?'Saved':'Save favorite';button.setAttribute('aria-pressed',String(saved));button.setAttribute('aria-label',`${saved?'Saved':'Save favorite'} ${dish.name}`);render()});
    row.dataset.favoriteEnhanced='true';row.append(button);
  };
  const scan=()=>document.querySelectorAll('#menu-grid [data-menu-dish],#deal-grid [data-menu-dish],#seasonal-menu-grid [data-menu-dish]').forEach(enhance);
  render();scan();
  new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
  window.addEventListener('storage',event=>{if(event.key===key)render()});
})();
