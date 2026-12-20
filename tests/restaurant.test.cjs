const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const menu=JSON.parse(read('assets/forbidden_bite/menu.json'));
const base='assets/forbidden_bite/';
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function until(check) {
  for(let i=0;i<100;i++){if(check())return;await sleep(20)}
  assert.fail('Timed out waiting for the interface');
}
function page(file,url='https://www.lwyz.org/projects/restaurant-full-menu.html') {
  const dom=new JSDOM(read(file),{url,runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window;
  w.fetch=async input=>{
    const url=String(input);
    if(url.includes('/menu.json'))return {ok:true,json:async()=>structuredClone(menu)};
    return {ok:false};
  };
  w.HTMLElement.prototype.scrollIntoView=function(){};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
  w.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});
  w.ResizeObserver=class{observe(){} disconnect(){}};
  const load=name=>w.eval(read(base+name));
  return {dom,w,load};
}
function fullMenu() {
  const ctx=page('projects/restaurant-full-menu.html');
  for(const script of ['monthly-menu.js','dish-info.js','menu-catalog.js','order.js','menu-options.js','menu-customize.js','menu-explorer.js'])ctx.load(script);
  return ctx;
}
test('menu search, categories, dietary labels and saved dishes work together',async t=>{
  const {dom,w}=fullMenu();t.after(()=>dom.window.close());
  const d=w.document;
  await until(()=>d.querySelector('.menu-card'));
  assert.ok(d.querySelectorAll('.menu-card').length>=50);
  const search=d.getElementById('menu-search');
  search.value='smashed cucumbers';search.dispatchEvent(new w.Event('input'));await sleep(180);
  assert.equal(d.querySelectorAll('.menu-card').length,1);
  assert.match(d.querySelector('.menu-card h3').textContent,/Smashed Cucumbers/);
  const save=d.querySelector('.menu-card .menu-save:last-child');save.click();
  assert.equal(save.getAttribute('aria-pressed'),'true');
  d.getElementById('menu-clear').click();
  d.querySelector('[data-category="saved"]').click();
  assert.equal(d.querySelectorAll('.menu-card').length,1);
  d.querySelector('.menu-card .menu-save:last-child').click();
  assert.equal(d.querySelectorAll('.menu-card').length,0);
  d.getElementById('menu-clear').click();
  d.getElementById('menu-diet').value='vegan';
  d.getElementById('menu-diet').dispatchEvent(new w.Event('change'));
  assert.ok(d.querySelectorAll('.menu-card').length>0);
  assert.ok([...d.querySelectorAll('.menu-card')].every(card=>card.textContent.includes('Vegan')));
  d.getElementById('menu-clear').click();
  d.querySelector('[data-category="hot-pot"]').click();
  assert.equal(d.querySelectorAll('.menu-card').length,4);
  assert.equal(w.location.hash,'#hot-pot');
});
test('custom choices, quantity, cart and the complimentary threshold agree',async t=>{
  const {dom,w}=fullMenu();t.after(()=>dom.window.close());
  const d=w.document;
  await until(()=>d.querySelector('[data-category="hot-pot"]'));
  d.querySelector('[data-category="hot-pot"]').click();
  const card=[...d.querySelectorAll('.menu-card')].find(c=>c.textContent.includes('Ginger Scallion Hot Pot'));
  card.querySelector('.menu-action').click();
  const dialog=d.querySelector('.menu-customizer');
  assert.ok(dialog.open);
  const shrimp=[...dialog.querySelectorAll('label')].find(l=>l.textContent.includes('Shrimp'));
  shrimp.querySelector('input').checked=true;shrimp.querySelector('input').dispatchEvent(new w.Event('change',{bubbles:true}));
  dialog.querySelector('.custom-plus').click();
  assert.equal(dialog.querySelector('.custom-total').textContent,'$92.00');
  dialog.querySelector('.custom-submit').click();
  const cart=JSON.parse(w.localStorage.getItem('forbidden-bite-demo-cart-v1'));
  assert.equal(cart[0].price,46);assert.equal(cart[0].quantity,2);assert.match(cart[0].name,/Shrimp/);
  const celebration=d.querySelector('.order-celebration');if(celebration.open)celebration.close();
  d.querySelector('.cart-open').click();
  assert.equal(d.querySelector('.cart-total').textContent,'$92.00');
  assert.equal(d.querySelector('.cart-offer-link').hidden,false);
  d.querySelector('.cart-close').click();
  d.querySelector('.luxury-bite-add').click();
  let after=JSON.parse(w.localStorage.getItem('forbidden-bite-demo-cart-v1'));
  assert.equal(after.length,2);assert.equal(after[1].price,0);
  if(celebration.open)celebration.close();
  d.querySelector('.cart-open').click();
  d.querySelector('.cart-line .cart-remove').click();
  after=JSON.parse(w.localStorage.getItem('forbidden-bite-demo-cart-v1'));
  assert.equal(after.length,0);
});
test('all menu and monthly photo paths exist and menu options have valid prices',async t=>{
  const {dom,w}=fullMenu();t.after(()=>dom.window.close());
  const catalog=await w.ForbiddenBiteCatalog.load();
  const names=new Set();
  for(const dish of catalog.dishes){
    assert.equal(typeof dish.name,'string');assert.ok(dish.name.length);
    assert.ok(!names.has(dish.name),'Duplicate dish '+dish.name);names.add(dish.name);
    assert.ok(Number.isFinite(dish.price)&&dish.price>=0,'Invalid price '+dish.name);
    const url=w.ForbiddenBiteDishInfo.imageUrl(dish,dish.section);
    assert.ok(fs.existsSync(path.join(root,url.slice(1))),'Missing image '+url+' for '+dish.name);
    for(const group of w.ForbiddenBiteOptions.groups(dish))assert.ok(group.options.length>0);
  }
  assert.equal(w.ForbiddenBiteOptions.total(34,[{fee:12}],2),92);
  assert.equal(w.ForbiddenBiteOptions.total(10,[{fee:5}],0),15);
});
test('print menu uses the same current dishes and offer',async t=>{
  const {dom,w,load}=page('projects/restaurant-menu-sheet.html','https://www.lwyz.org/projects/restaurant-menu-sheet.html');
  t.after(()=>dom.window.close());
  load('monthly-menu.js');load('dish-info.js');load('menu-catalog.js');
  const inline=[...w.document.querySelectorAll('script:not([src])')].find(s=>s.textContent.includes("const host=document.getElementById('menu-columns')"));
  assert.ok(inline);w.eval(inline.textContent);
  await until(()=>w.document.querySelector('.menu-item'));
  const catalog=await w.ForbiddenBiteCatalog.load();
  const printed=new Set([...w.document.querySelectorAll('.item-name')].map(node=>node.textContent));
  assert.deepEqual([...printed].sort(),catalog.dishes.map(d=>d.name).sort());
  assert.match(w.document.getElementById('guest-offer-copy').textContent,/\$25/);
});
test('tour tables change the view and a full turn returns to its starting view',async t=>{
  const {dom,w,load}=page('projects/restaurant.html','https://www.lwyz.org/projects/restaurant.html');
  t.after(()=>dom.window.close());
  const viewer=w.document.getElementById('tour-viewer');
  viewer.getBoundingClientRect=()=>({width:800,height:450});
  load('room-tour.js');
  const d=w.document,pan=d.getElementById('tour-panorama');
  d.querySelector('[data-tour-table="Window table"]').click();await sleep(25);
  const first=pan.style.backgroundPosition;
  d.querySelector('[data-tour-table="Garden table"]').click();await sleep(25);
  assert.notEqual(pan.style.backgroundPosition,first);
  const slider=d.getElementById('tour-angle'), start=parseFloat(pan.style.backgroundPosition);
  slider.value='360';slider.dispatchEvent(new w.Event('input'));slider.dispatchEvent(new w.Event('change'));
  const end=parseFloat(pan.style.backgroundPosition);
  assert.equal(Math.round(start-end),1080);
  assert.match(d.getElementById('tour-status').textContent,/Full circle/);
  d.getElementById('tour-reset').click();
  assert.equal(parseFloat(pan.style.backgroundPosition),start);
  d.querySelector('[data-tour-room="kitchen"]').click();await sleep(25);
  assert.equal(d.getElementById('tour-room-title').textContent,'Open kitchen');
});

test('home menu and dish customization integrate',async t=>{
  const {dom,w,load}=page('projects/restaurant.html','https://www.lwyz.org/projects/restaurant.html');
  t.after(()=>dom.window.close());
  for(const script of ['monthly-menu.js','dish-info.js','menu-catalog.js','order.js','menu-options.js','menu-customize.js'])load(script);
  const inline=[...w.document.querySelectorAll('script:not([src])')].find(s=>s.textContent.includes('const monthlyMenu='));
  assert.ok(inline);w.eval(inline.textContent);
  await until(()=>w.document.querySelector('#menu-grid [data-menu-dish]'));
  const names=[...w.document.querySelectorAll('#menu-grid .dish-name-trigger')].map(n=>JSON.parse(n.dataset.dishDetails).dish.name);
  assert.ok(names.includes('Garlic Lobster'));assert.ok(names.includes('Five-Spice Crispy Pork Belly'));
  const row=[...w.document.querySelectorAll('#menu-grid li')].find(n=>n.textContent.includes('Garlic Lobster'));
  row.querySelector('[data-order-item]').click();
  assert.ok(w.document.querySelector('.menu-customizer').open);
  assert.equal(w.document.querySelectorAll('.menu-customizer fieldset').length,2);
  w.document.querySelector('.custom-close').click();

});
test('restaurant inline scripts compile',()=>{
  const vm=require('node:vm');
  const files=fs.readdirSync(path.join(root,'projects')).filter(n=>/^restaurant.*\.html$/.test(n));
  for(const file of files){
    const dom=new JSDOM(read('projects/'+file));
    try{
      for(const script of dom.window.document.querySelectorAll('script:not([src])')){
        if(!script.type||['text/javascript','application/javascript'].includes(script.type)){
          assert.doesNotThrow(()=>new vm.Script(script.textContent,{filename:file}));
        }
      }
    }finally{dom.window.close()}
  }
});


test('hot pot builds once, keeps its choices in the cart and recommends current menu items',async t=>{
  const {dom,w,load}=page('projects/restaurant.html','https://www.lwyz.org/projects/restaurant.html');
  t.after(()=>dom.window.close());
  for(const script of ['monthly-menu.js','dish-info.js','menu-catalog.js','order.js','menu-options.js','menu-customize.js','hotpot-builder.js'])load(script);
  const d=w.document;
  const tomato=[...d.querySelectorAll('.hotpot-choice')].find(button=>button.textContent.includes('Tomato and ginger'));
  assert.ok(tomato);tomato.click();
  for(let i=0;i<12;i++)d.getElementById('hotpot-next').click();
  await until(()=>d.querySelector('.hotpot-recommendation'));
  assert.equal(d.querySelector('#hotpot-progress span').style.width,'100%');
  assert.match(d.getElementById('hotpot-result-copy').textContent,/Tomato and ginger/i);
  d.getElementById('hotpot-add').click();
  const cart=JSON.parse(w.localStorage.getItem('forbidden-bite-demo-cart-v1'));
  assert.equal(cart.length,1);assert.equal(cart[0].quantity,1);assert.match(cart[0].notes,/Tomato and ginger/i);
  const catalog=await w.ForbiddenBiteCatalog.load();
  for(const button of d.querySelectorAll('.hotpot-recommendation [data-order-item]')){
    const item=JSON.parse(button.dataset.orderItem);
    assert.equal(catalog.dishes.find(dish=>dish.name===item.name)?.price,item.price);
  }
});
