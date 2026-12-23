const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const script=read('assets/forbidden_bite/restaurant-achievements.js');
function setup(){
  const dom=new JSDOM(read('projects/restaurant.html'),{url:'https://www.lwyz.org/projects/restaurant.html',runScripts:'outside-only'});
  const w=dom.window;w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
  w.eval(read('assets/forbidden_bite/restaurant-secrets.js'));w.eval(script);return {dom,w,d:w.document};
}
test('polls and 30 achievements stay collapsed until selected',t=>{
  const {dom,d}=setup();t.after(()=>dom.window.close());
  assert.equal(d.querySelector('#community-polls').open,false);
  const book=d.querySelector('#achievement-book');assert.equal(book.open,false);
  assert.equal(book.querySelectorAll('.achievement-card').length,30);
  d.querySelector('.quick-jump[href="#achievement-book"]').click();assert.equal(book.open,true);
});
test('only successful paid orders unlock badges and secret combinations once',async t=>{
  const {dom,w,d}=setup();t.after(()=>dom.window.close());
  const send=detail=>w.dispatchEvent(new w.CustomEvent('forbidden-bite:demo-order-completed',{detail}));
  const items=['Forbidden Popcorn Chicken','Smashed Cucumbers','Pork & Chive Dumplings'].map(name=>({name,price:10,quantity:1}));
  assert.equal(d.querySelector('.achievement-progress').textContent,'0 of 30 unlocked');
  send({submissionId:'a',total:30,items});send({submissionId:'a',total:30,items});
  const state=JSON.parse(w.localStorage.getItem('forbidden-bite-achievements-v1'));
  assert.equal(state.orders,1);assert.equal(Object.keys(state.surprises).length,1);
  await new Promise(r=>setTimeout(r,400));
  assert.ok(d.querySelector('.secret-celebration[open]'));
  d.querySelector('.secret-close').click();assert.equal(d.querySelector('.secret-celebration'),null);
  send({submissionId:'b',total:0,items:[{name:'Daily Wheel Prize: Dumpling',price:0,quantity:1}]});
  assert.equal(JSON.parse(w.localStorage.getItem('forbidden-bite-achievements-v1')).orders,1);
});
