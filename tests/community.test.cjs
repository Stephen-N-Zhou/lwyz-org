const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const asset=n=>read('assets/forbidden_bite/'+n);
async function until(fn){for(let i=0;i<100;i++){if(fn())return;await new Promise(r=>setTimeout(r,20))}assert.fail('Timed out')}
function setup(){
  const dom=new JSDOM(read('projects/restaurant.html'),{url:'https://www.lwyz.org/projects/restaurant.html',runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window;
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
  return {dom,w,d:w.document};
}
test('checkout sends only a summary, preserves cart on failure and retries idempotently',async t=>{
  const {dom,w,d}=setup();t.after(()=>dom.window.close());
  const calls=[];let fail=true;
  w.fetch=async (url,opts)=>{calls.push({url,body:JSON.parse(opts.body)});return {ok:!fail,json:async()=>fail?{error:'Unavailable'}:{ok:true}}};
  w.eval(asset('order.js'));
  w.dispatchEvent(new w.CustomEvent('forbidden-bite:add-item',{detail:{name:'Smashed Cucumbers',price:7,quantity:2}}));
  d.querySelector('.order-celebration').close();d.querySelector('.cart-open').click();d.querySelector('.checkout-start').click();
  const form=d.querySelector('.checkout-form');assert.equal(form.querySelector('[name="email"]'),null);
  form.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
  await until(()=>d.querySelector('.submission-status').textContent.includes('Retry'));
  assert.equal(JSON.parse(w.localStorage.getItem('forbidden-bite-demo-cart-v1')).length,1);
  fail=false;form.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
  await until(()=>!d.querySelector('.checkout-success').hidden);
  assert.equal(calls.length,2);assert.equal(calls[0].body.id,calls[1].body.id);
  assert.deepEqual(Object.keys(calls[1].body).sort(),['fulfillment','id','items']);
  assert.equal(calls[1].body.items[0].quantity,2);
  assert.equal(JSON.parse(w.localStorage.getItem('forbidden-bite-demo-cart-v1')).length,0);
});
test('recommendations load and submit without GitHub and render safely',async t=>{
  const {dom,w,d}=setup();t.after(()=>dom.window.close());
  const calls=[];
  w.fetch=async (url,opts)=>{calls.push({url,opts});return {ok:true,json:async()=>opts?.method==='POST'?{votes:[{dish:'Smashed Cucumbers',votes:1}]}:{options:[{name:'Smashed Cucumbers',section:'Small Bites'}],votes:[]}}};
  w.eval(asset('recommendation-poll.js'));
  const poll=d.getElementById('recommendation-poll');poll.open=true;poll.dispatchEvent(new w.Event('toggle'));
  await until(()=>poll.querySelector('select').options.length===2);
  poll.querySelector('select').value='Smashed Cucumbers';poll.querySelector('textarea').value='Crisp and refreshing';
  poll.querySelector('form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
  await until(()=>poll.querySelector('[role="status"]').textContent.includes('sent'));
  assert.ok(calls.every(c=>c.url.startsWith('https://forbidden-bite-orders.localmonkey1.chatgpt.site/')));
  assert.equal(JSON.parse(calls.at(-1).opts.body).note,'Crisp and refreshing');
  assert.match(poll.querySelector('.poll-results').textContent,/Smashed Cucumbers/);
});
