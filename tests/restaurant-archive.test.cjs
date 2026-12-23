const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
test('each poll has five generated choice photos and a cover',()=>{
  for(const id of ['broth','sauce','seasonal','table'])for(let i=0;i<6;i++){
    const data=fs.readFileSync(path.join(root,'assets/forbidden_bite/poll-photos',id+'-'+i+'.webp'));
    assert.equal(data.toString('ascii',0,4),'RIFF');assert.equal(data.toString('ascii',8,12),'WEBP');
  }
});
test('the hidden archive displays every shared discovery and can replay',t=>{
  const dom=new JSDOM(read('projects/restaurant-archivist-ink.html'),{url:'https://www.lwyz.org/projects/restaurant-archivist-ink.html',runScripts:'outside-only',pretendToBeVisual:true});
  t.after(()=>dom.window.close());const w=dom.window;
  w.matchMedia=()=>({matches:false});w.eval(read('assets/forbidden_bite/restaurant-secrets.js'));
  w.localStorage.setItem('forbidden-bite-achievements-v1',JSON.stringify({surprises:{[w.ForbiddenBiteSecrets[0].title]:true}}));
  w.eval(read('assets/forbidden_bite/restaurant-archive.js'));
  assert.equal(w.document.querySelectorAll('.archive-entry').length,w.ForbiddenBiteSecrets.length);
  assert.ok(w.document.querySelector('.archive-entry small').textContent.includes('Unlocked'));
  w.document.querySelector('.archive-replay').click();assert.ok(w.document.querySelector('.scroll-frame.is-unrolling'));
  for(const secret of w.ForbiddenBiteSecrets){assert.ok(secret.recipe);assert.equal(typeof secret.matches,'function')}
});
