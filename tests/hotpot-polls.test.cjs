const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const asset=n=>read('assets/forbidden_bite/'+n);
function setup(){
  const dom=new JSDOM(read('projects/restaurant.html'),{url:'https://www.lwyz.org/projects/restaurant.html',runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window;
  w.matchMedia=()=>({matches:true});
  w.HTMLElement.prototype.scrollIntoView=function(){};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.HTMLDialogElement.prototype.close=function(){this.open=false};
  return {dom,w,d:w.document};
}
async function until(fn){for(let i=0;i<100;i++){if(fn())return;await new Promise(r=>setTimeout(r,20))}assert.fail('Timed out')}
test('tapped sauce ingredients reach the hot pot cart and shared summary',async t=>{
  const {dom,w,d}=setup();t.after(()=>dom.window.close());
  for(const name of ['order.js','hotpot-builder.js','sauce-builder.js'])w.eval(asset(name));
  const sauce=d.getElementById('hotpot-sauce-builder');
  assert.equal(sauce.querySelectorAll('.sauce-ingredient').length,12);
  const card=name=>[...sauce.querySelectorAll('.sauce-ingredient')].find(b=>b.textContent.includes(name));
  card('Soy sauce').click();card('Soy sauce').click();card('Minced garlic').click();
  assert.match(sauce.querySelector('.sauce-selected').textContent,/Soy sauce · 2 tsp/);
  sauce.querySelector('.sauce-use').click();
  for(let i=0;i<12;i++)d.getElementById('hotpot-next').click();
  assert.match(d.getElementById('hotpot-result-copy').textContent,/Custom dip: Soy sauce 2 tsp, Minced garlic 1 tsp/);
  d.getElementById('hotpot-add').click();
  const cart=JSON.parse(w.localStorage.getItem('forbidden-bite-demo-cart-v1'));
  assert.match(cart[0].notes,/Soy sauce 2 tsp/);
  let payload;
  w.fetch=async (_,opts)=>{payload=JSON.parse(opts.body);return {ok:true,json:async()=>({ok:true})}};
  d.querySelector('.order-celebration').close();d.querySelector('.cart-open').click();d.querySelector('.checkout-start').click();
  d.querySelector('.checkout-form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
  await until(()=>!!payload);
  assert.match(payload.items[0].notes,/Minced garlic 1 tsp/);
});
test('community polls load and submit independent votes',async t=>{
  const {dom,w,d}=setup();t.after(()=>dom.window.close());
  const polls=[{id:'broth',question:'Which broth?',options:[{label:'Ginger',choice:0,votes:2},{label:'Mala',choice:1,votes:1}]}];
  let posted;
  w.fetch=async (_,opts)=>{if(opts?.method==='POST')posted=JSON.parse(opts.body);return {ok:true,json:async()=>({polls})}};
  w.eval(asset('community-polls.js'));
  const host=d.getElementById('community-polls');
  assert.equal(host.tagName,'DETAILS');assert.equal(host.open,false);
  assert.ok(d.querySelector('.quick-jump[href="#community-polls"]'));
  await until(()=>host.querySelector('[role="status"]').textContent.includes('ready'));
  assert.ok(host.querySelector('.poll-hero-art'));
  assert.ok(host.querySelector('.poll-choice-art svg'));
  const input=host.querySelectorAll('input')[1];input.checked=true;input.dispatchEvent(new w.Event('change'));
  host.querySelector('form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
  await until(()=>!!posted);
  assert.equal(posted.pollId,'broth');assert.equal(posted.choice,1);
  await until(()=>host.querySelector('input[value="1"]').checked);
  assert.ok(host.querySelector('.poll-burst')||w.matchMedia('(prefers-reduced-motion: reduce)').matches);
});

test('polls remain discoverable when offline and can retry',async t=>{
  const {dom,w,d}=setup();t.after(()=>dom.window.close());
  let online=false;
  w.fetch=async()=>{if(!online)throw Error('offline');return {ok:true,json:async()=>({polls:[{id:'broth',question:'Which broth?',options:[{label:'Ginger',choice:0,votes:1}]}]})}};
  w.eval(asset('community-polls.js'));
  const host=d.getElementById('community-polls');
  await until(()=>!host.querySelector('.poll-retry').hidden);
  assert.equal(host.querySelectorAll('.poll-card').length,4);
  online=true;host.querySelector('.poll-retry').click();
  await until(()=>host.querySelector('[role="status"]').textContent.includes('ready'));
  assert.equal(host.querySelectorAll('.poll-card').length,1);
});
