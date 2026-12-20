const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..'),origin='https://www.lwyz.org';
const source=fs.readFileSync(path.join(root,'service-worker-v93.js'),'utf8');
function setup(){
  const handlers={},stores=new Map(),calls=[];
  let network='online',claimed=false,skipped=false;
  const urlOf=req=>new URL(typeof req==='string'?req:req.url,origin).href;
  const clean=(url,ignore)=>{const u=new URL(url);if(ignore)u.search='';return u.href};
  function cacheFor(name){
    if(!stores.has(name))stores.set(name,new Map());
    const data=stores.get(name);
    return {
      async put(req,res){data.set(urlOf(req),res.clone())},
      async match(req,opts={}){const key=clean(urlOf(req),opts.ignoreSearch);for(const [url,res] of data)if(clean(url,opts.ignoreSearch)===key)return res.clone()},
      async keys(){return [...data.keys()].map(url=>({url}))}
    };
  }
  const caches={open:async name=>cacheFor(name),keys:async()=>[...stores.keys()],delete:async name=>stores.delete(name)};
  const self={location:{origin},addEventListener:(type,fn)=>handlers[type]=fn,skipWaiting:async()=>{skipped=true},clients:{claim:async()=>{claimed=true}}};
  const fetch=async req=>{
    const url=urlOf(req);calls.push(url);
    if(network==='offline')throw new Error('Offline');
    if(network==='unavailable')return new Response('Unavailable',{status:503});
    return new Response('Network '+url,{status:200});
  };
  const context=vm.createContext({self,caches,fetch,URL,Response,AbortController,setTimeout,clearTimeout});
  vm.runInContext(source,context);
  async function lifetime(type,extra={}){
    let promise;handlers[type]({...extra,waitUntil:p=>promise=p});await promise;
  }
  async function request(url,mode='cors',method='GET'){
    let promise;
    handlers.fetch({request:{url:new URL(url,origin).href,mode,method},respondWith:p=>promise=p});
    return promise?await promise:null;
  }
  return {context,handlers,caches,calls,lifetime,request,setNetwork:n=>network=n,state:()=>({claimed,skipped})};
}
test('worker precaches existing critical files and ignores unrelated traffic',async()=>{
  const env=setup();
  const files=vm.runInContext('criticalAssets',env.context);
  for(const file of files)assert.ok(fs.existsSync(path.join(root,file.split('?')[0])),'Missing offline file '+file);
  await env.lifetime('install');await env.lifetime('activate');
  assert.deepEqual(env.state(),{claimed:true,skipped:true});
  assert.equal(await env.request('/projects/other.html','navigate'),null);
  assert.equal(await env.request('https://example.org/assets/forbidden_bite/menu.json'),null);
  assert.equal(await env.request('/assets/forbidden_bite/menu.json','cors','POST'),null);
});
test('navigation and menu data use network when available and cached copies when offline',async()=>{
  const env=setup();
  await env.lifetime('install');
  const first=await env.request('/projects/restaurant.html?visit=1','navigate');
  assert.match(await first.text(),/Network/);
  env.setNetwork('offline');
  const offline=await env.request('/projects/restaurant.html?visit=2','navigate');
  assert.match(await offline.text(),/restaurant.html/);
  const menu=await env.request('/assets/forbidden_bite/menu.json?v=other');
  assert.equal(menu.status,200);
  env.setNetwork('unavailable');
  assert.equal((await env.request('/projects/restaurant.html','navigate')).status,200);
  assert.equal((await env.request('/assets/forbidden_bite/menu.json')).status,200);
  const missing=await env.request('/projects/restaurant-never-visited.html','navigate');
  assert.equal(missing.status,503);
});
test('offline save only accepts restaurant images and reports failures',async()=>{
  const env=setup(),messages=[];
  await env.lifetime('message',{data:{type:'SAVE_MENU_OFFLINE',urls:[
    '/assets/forbidden_bite/recipe-dumplings-01.webp',
    'https://evil.example/asset.jpg','/private.jpg','/assets/forbidden_bite/../private.jpg',
    '/assets/forbidden_bite/order.js'
  ]},ports:[{postMessage:m=>messages.push(m)}]});
  assert.equal(messages.at(-1).type,'complete');assert.equal(messages.at(-1).failed,0);
  assert.ok(env.calls.every(url=>url.startsWith(origin+'/')));
  assert.ok(!env.calls.some(url=>url.includes('private')||url.includes('evil.example')));
  env.setNetwork('offline');
  await env.lifetime('message',{data:{type:'SAVE_MENU_OFFLINE',urls:[]},ports:[{postMessage:m=>messages.push(m)}]});
  assert.ok(messages.at(-1).coreFailed>0);
});
