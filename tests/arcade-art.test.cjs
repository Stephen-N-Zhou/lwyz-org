const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..'),assets=path.join(root,'assets/forbidden_bite');
const modes=['noodle','match','roadster','trailblazer','ace','wok','lantern','teatoss','sugar','mooncake'];
test('every arcade theme has a real WebP scene and matching thumbnail',()=>{
  for(const name of [...modes,'sugar-village','sugar-mountain','wok-night','dash']){
    const image=fs.readFileSync(path.join(assets,`arcade-scene-${name}-v1.webp`));
    assert.equal(image.toString('ascii',0,4),'RIFF');
    assert.equal(image.toString('ascii',8,12),'WEBP');
    assert.ok(image.length>5000);
  }
  const css=fs.readFileSync(path.join(assets,'arcade-art.css'),'utf8');
  const html=fs.readFileSync(path.join(root,'projects/restaurant-arcade.html'),'utf8');
  const game=fs.readFileSync(path.join(assets,'avatar-arcade.js'),'utf8');
  for(const name of modes){
    const thumb=fs.readFileSync(path.join(assets,`arcade-thumb-${name}-v1.webp`));
    assert.equal(thumb.toString('ascii',8,12),'WEBP');
    assert.ok(css.includes(`arcade-thumb-${name}-v1.webp`));
    assert.ok(html.includes(`data-mode="${name}"`));
    assert.ok(game.includes(`arcade-scene-${name}-v1.webp`));
  }
  assert.ok(html.indexOf('arcade-scenery.js')<html.indexOf('avatar-arcade.js'));
});
test('decorative effects draw for every game and respect reduced motion',()=>{
  const window={};vm.runInNewContext(fs.readFileSync(path.join(assets,'arcade-scenery.js'),'utf8'),{window});
  const scenery=window.ForbiddenBiteScenery;
  assert.deepEqual(Array.from(scenery.modes).sort(),[...modes].sort());
  function render(mode,time,reduced){
    const calls=[];let depth=0;
    const context=new Proxy({},{
      get:(_,key)=> (...args)=>{if(key==='save')depth++;if(key==='restore')depth--;calls.push([key,...args])},
      set:(_,key,value)=>{calls.push([key,value]);return true}
    });
    scenery.draw(context,mode,time,reduced);assert.equal(depth,0);return calls;
  }
  for(const mode of modes){
    assert.ok(render(mode,1,false).length>20);
    assert.deepEqual(render(mode,1,true),render(mode,9,true));
  }
  assert.deepEqual(render('unknown',1,false),[]);
});
