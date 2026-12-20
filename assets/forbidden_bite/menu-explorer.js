(() => {
  'use strict';
  const root = document.getElementById('menu-explorer');
  if (!root) return;
  const $ = id => document.getElementById(id);
  const favoriteKey = 'forbidden-bite-favorite-dishes-v1';
  const readFavorites = () => {try {const data=JSON.parse(localStorage.getItem(favoriteKey)||'[]');return Array.isArray(data)?data:[]} catch {return []}};
  const el = (tag, cls, text) => {const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node};
  const money = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
  const search=$('menu-search'), diet=$('menu-diet'), categories=$('menu-categories'), results=$('menu-results'), count=$('menu-count'), clear=$('menu-clear');
  let catalog, category='all';
  const params = new URLSearchParams(location.search);
  search.value=params.get('q')||'';
  diet.value=['all','vegan','vegetarian'].includes(params.get('diet'))?params.get('diet'):'all';
  function currentCategory() {return location.hash.slice(1) || params.get('category') || 'all'}
  function syncUrl() {
    const url=new URL(location.href);
    for (const [key,value,defaultValue] of [['q',search.value.trim(),''],['diet',diet.value,'all']]) {
      if(value===defaultValue)url.searchParams.delete(key);else url.searchParams.set(key,value);
    }
    url.searchParams.delete('category');
    url.hash=category==='all'?'':category;
    history.replaceState(null,'',url);
  }
  function selectCategory(id) {category=id;syncUrl();render();const chip=[...categories.querySelectorAll('button')].find(button=>button.dataset.category===id);chip?.scrollIntoView({block:'nearest',inline:'nearest'})}
  function makeChip(id,label) {
    const button=el('button','menu-chip',label);button.type='button';button.dataset.category=id;button.setAttribute('aria-pressed',String(category===id));button.addEventListener('click',()=>selectCategory(id));return button;
  }
  function favorite(dish,button) {
    const items=readFavorites(), exists=items.some(item=>item.name===dish.name);
    const next=exists?items.filter(item=>item.name!==dish.name):[...items,{name:dish.name,dish,section:dish.section}];
    try{localStorage.setItem(favoriteKey,JSON.stringify(next))}catch{ $('menu-announcement').textContent='Your browser could not save this favorite.';return }
    button.setAttribute('aria-pressed',String(!exists));button.textContent=exists?'Save':'Saved';button.setAttribute('aria-label',(exists?'Save ':'Remove saved ')+dish.name);
    $('menu-announcement').textContent=exists?dish.name+' removed from favorites.':dish.name+' saved to favorites.';
    window.dispatchEvent(new CustomEvent('forbidden-bite:favorites-updated'));
    if(category==='saved')render();
  }
  function card(dish) {
    const article=el('article','menu-card');
    const photo=el('button','menu-photo');photo.type='button';photo.setAttribute('aria-label','View details for '+dish.name);
    const image=el('img');image.alt='Illustrative photo for '+dish.name;image.loading='lazy';image.decoding='async';
    image.src=window.ForbiddenBiteDishInfo.imageUrl(dish,dish.section);
    image.addEventListener('error',()=>{
      const fallback=el('span','menu-photo-fallback','Photo unavailable');
      photo.replaceChildren(fallback);
    },{once:true});
    photo.append(image);photo.addEventListener('click',()=>window.ForbiddenBiteDishInfo.show(dish,dish.section));
    const body=el('div','menu-card-body'), title=el('div','menu-card-title');
    title.append(el('h3','',dish.name),el('strong','menu-price',money(dish.price)));
    body.append(title,el('p','',dish.description));
    if(dish.tags?.length){const tags=el('div','menu-tags');dish.tags.forEach(tag=>tags.append(el('span','',tag)));body.append(tags)}
    const actions=el('div','menu-card-actions'), details=el('button','menu-save','Details'), order=el('button','menu-action','Add to cart'), save=el('button','menu-save','Save');
    details.type=order.type=save.type='button';details.addEventListener('click',()=>window.ForbiddenBiteDishInfo.show(dish,dish.section));
    order.dataset.orderItem=JSON.stringify({name:dish.name,price:dish.price});
    const saved=readFavorites().some(item=>item.name===dish.name);save.textContent=saved?'Saved':'Save';save.setAttribute('aria-pressed',String(saved));save.setAttribute('aria-label','Save '+dish.name);save.addEventListener('click',()=>favorite(dish,save));
    if(dish.archived){order.disabled=true;order.textContent='Past menu';order.title='This dish is not on the current menu'}
    actions.append(order,details,save);body.append(actions);article.append(photo,body);return article;
  }
  function render() {
    if(!catalog)return;
    const query=search.value, selectedDiet=diet.value;
    const savedNames=new Set(readFavorites().map(item=>item.name));
    const availableNames=new Set(catalog.dishes.map(dish=>dish.name));
    const archived=category==='saved'?readFavorites().filter(item=>item.dish&&!availableNames.has(item.name)).map(item=>({...item.dish,section:item.section||'Past menu',sectionId:'saved-archive',archived:true})):[];
    const filtered=[...catalog.dishes,...archived].filter(dish=>{
      const tags=(dish.tags||[]).map(tag=>tag.toLowerCase());
      return (category==='all'&&!dish.archived||category==='saved'&&savedNames.has(dish.name)||dish.sectionId===category) &&
        (selectedDiet==='all'||tags.includes(selectedDiet)||selectedDiet==='vegetarian'&&tags.includes('vegan')) &&
        window.ForbiddenBiteCatalog.matches(dish,query);
    });
    categories.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.category===category)));
    count.textContent=filtered.length+' '+(filtered.length===1?'dish':'dishes')+' shown';
    results.replaceChildren();
    if(!filtered.length){const empty=el('div','menu-empty');empty.append(el('strong','','No matching dishes'),el('p','',category==='saved'?'Save a dish from the current menu to see it here.':'Try another search, category, or dietary filter.'));const reset=el('button','menu-action','Show all dishes');reset.type='button';reset.addEventListener('click',resetAll);empty.append(reset);results.append(empty);return}
    const groups=archived.length?[...catalog.groups,{id:'saved-archive',name:'Saved from past menus'}]:catalog.groups;
    for(const group of groups){
      const items=filtered.filter(dish=>dish.sectionId===group.id);if(!items.length)continue;
      const section=el('section','menu-group');section.id='group-'+group.id;section.append(el('h2','',group.name));
      const grid=el('div','menu-grid');items.forEach(dish=>grid.append(card(dish)));section.append(grid);results.append(section);
    }
  }
  function resetAll(){search.value='';diet.value='all';selectCategory('all')}
  function restore(){const p=new URLSearchParams(location.search);search.value=p.get('q')||'';diet.value=['all','vegan','vegetarian'].includes(p.get('diet'))?p.get('diet'):'all';category=currentCategory();if(!['all','saved',...catalog.groups.map(g=>g.id)].includes(category))category='all';render()}
  async function start() {
    try {
      catalog=await window.ForbiddenBiteCatalog.load();
      category=currentCategory();if(!['all','saved',...catalog.groups.map(g=>g.id)].includes(category))category='all';
      categories.replaceChildren(makeChip('all','All dishes'),...catalog.groups.map(group=>makeChip(group.id,group.name)),makeChip('saved','Saved'));
      if(catalog.offer){$('menu-offer').hidden=false;$('offer-title').textContent=catalog.offer.title;$('offer-copy').textContent=catalog.offer.description;const list=$('offer-choices');list.replaceChildren();(catalog.offer.choices||[]).forEach(dish=>{const box=el('article','offer-choice');box.append(el('strong','',dish.name),el('p','',dish.description));const add=el('button','menu-action luxury-bite-add','Choose free bite');add.type='button';add.dataset.orderItem=JSON.stringify({name:dish.name,price:0,complimentaryType:'luxury-bite'});box.append(add);list.append(box)});window.dispatchEvent(new CustomEvent('forbidden-bite:offer-ready'))}
      render();
      if(location.hash==='#menu-offer')requestAnimationFrame(()=>$('menu-offer').scrollIntoView({block:'start'}));
      if(location.hash==='#hot-pot')requestAnimationFrame(()=>document.querySelector('.menu-group#group-hot-pot')?.scrollIntoView({block:'start'}));
    } catch {results.replaceChildren(el('p','menu-empty','The menu could not be loaded. Check your connection and try again.'));const retry=el('button','menu-action','Try again');retry.type='button';retry.addEventListener('click',start);results.append(retry);count.textContent='Menu unavailable'}
  }
  let searchTimer;
  search.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{syncUrl();render()},140)});diet.addEventListener('change',()=>{syncUrl();render()});clear.addEventListener('click',resetAll);
  window.addEventListener('popstate',()=>{if(catalog)restore()});window.addEventListener('hashchange',()=>{if(catalog)restore()});window.addEventListener('storage',()=>{if(catalog)render()});
  start();
})();
