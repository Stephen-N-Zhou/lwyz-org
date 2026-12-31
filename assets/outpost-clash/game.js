'use strict';
const $ = id => document.getElementById(id);
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- icons ---------- */
const icons = {
  home:'M3 11 12 3l9 8M6 10v10h12V10M10 20v-6h4v6', map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
  army:'M12 3v4M7 7h10v9H7zM9.5 11h.1M14.5 11h.1M10 16v4M14 16v4M4 10v4M20 10v4', evolve:'M12 21V5M6 11l6-6 6 6M5 21h14',
  help:'M9 9a3 3 0 1 1 4 3c-1 .6-1 1.3-1 2M12 18h.1', sound:'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12',
  quiet:'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6', coin:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8v8M9.5 10h4M10.5 14h4',
  bolt:'M13 2 4 14h7l-1 8 9-12h-7z', swords:'M4 4l12 12M20 4 8 16M14 18l4-4M6 14l4 4M4 20l3-3M20 20l-3-3',
  reactor:'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6', pause:'M8 5v14M16 5v14', resume:'M7 4l13 8-13 8z',
  flag:'M5 21V4M5 4h12l-2 4 2 4H5', shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z', march:'M5 12h14M13 6l6 6-6 6', plus:'M12 5v14M5 12h14',
  heal:'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z', fire:'M12 3c1 5 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 0 2 1 3 2 3 1-3 0-5 1-8z',
  wave:'M3 9c3-4 6-4 9 0s6 4 9 0M3 16c3-4 6-4 9 0s6 4 9 0', rage:'M7 3 3 12h5l-1 9 7-11H9l2-7zM16 6l5 6-5 6',
  meteor:'M14 14a5 5 0 1 1-7 7 5 5 0 0 1 7-7M13 11l8-8M9 10l5-5M16 15l4-4', freeze:'M12 2v20M3 7l18 10M21 7 3 17M9 4l3 3 3-3M9 20l3-3 3 3'
};
const icon = name => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;

/* ---------- robots ---------- */
const U = (name, main, trim, glow, cost, hp, damage, speed, range, delay, size, price, note, more) =>
  ({name, main, trim, glow, cost, hp, damage, speed, range, delay, size, price, note, ...more});
const units = {
  spring: U('Spring Bot','#3f7f8c','#e08a32','#5ff6ff',20,40,7,8,4,.6,.8,0,'Fast attack hound.'),
  spear:  U('Spear Launcher','#77603f','#b8423a','#ffd27a',40,70,26,4.2,27,1.5,.92,0,'Long spears that punch through two rivals.',{chain:0,pierce:1,shot:'spear'}),
  roller: U('Gear Roller','#46536e','#c89a2f','#ffa62a',45,130,20,4.2,32,1.35,.95,0,'Battle tank that shells from far away.',{splash:3,shot:'shell'}),
  hopper: U('Hopper','#55703a','#c8b23a','#b8ff5a',30,60,7,9,13,.45,.85,80,'Twin-gun walker that leaps forward.',{}),
  gunner: U('Machine Gun','#4f5d4a','#c06a2a','#ffd86a',55,90,4.2,4,23,.14,.92,110,'Sprays bullets very fast.',{shot:'tracer'}),
  spark:  U('Spark Glider','#584488','#3b2c6a','#63f3ff',50,60,15,6,19,.75,.85,100,'Flies. Lightning jumps to a second rival.',{fly:true,chain:1}),
  medic:  U('Medic Drone','#2f8a62','#c9cfdd','#8dffb8',45,70,16,5,15,1,.75,150,'Repairs your damaged robots.',{fly:true,heals:true,shot:'plasma'}),
  buggy:  U('Rocket Buggy','#a85a2c','#d8b03a','#ffd23f',55,80,24,11,19,1.1,.85,180,'Very fast. Fires rockets.',{splash:5,shot:'rocket'}),
  shield: U('Bulwark','#97782f','#3a6a9e','#7fe0ff',60,280,10,3.5,5,1,1,200,'A walking wall that blocks damage.',{resist:.3}),
  bee:    U('Hornet Bomber','#a8821f','#2f2c48','#ff6a4a',65,75,30,5,9,1.4,.85,220,'Drops bombs on whole groups.',{fly:true,splash:8,shot:'bomb'}),
  thumper:U('Thumper','#86303a','#d8963a','#ff6a50',85,150,46,3,40,2,1.05,260,'Siege cannon with huge range. Needs a front line.',{splash:7,minRange:13}),
  drill:  U('Drill Mole','#6e5844','#c07424','#ffd23f',70,210,34,4.5,5,.9,1,240,'Double damage against fortresses.',{siege:2}),
  mech:   U('War Mech','#465f6c','#a8402f','#8fffe8',120,430,46,3,18,1.1,1.35,400,'A huge two-legged fighter.',{shot:'shell'}),
  dragon: U('Iron Dragon','#8e342c','#c8a032','#ffb020',110,280,42,5,17,1.2,1.2,0,'Breathes fire from the sky.',{fly:true,splash:8,need:1,shot:'plasma'}),
  carrier:U('Sky Carrier','#37517c','#7fb8e0','#7ff0ff',130,400,44,3.2,28,1.1,1.3,0,'A flying fortress.',{fly:true,splash:6,need:2,shot:'rocket'}),
  titan:  U('Titan','#846c2c','#6e2440','#fff07a',180,950,85,2.4,32,1.4,1.85,0,'The biggest machine of all.',{splash:9,need:3,shot:'shell'})
};
const keys = Object.keys(units);
const MAX_EVO = 3, TEAM = 4, GARRISON = 6;

/* who beats whom: every robot has a weapon type and a body type */
const ROLE = {spring:['bullet','light'], spear:['spear','light'], roller:['shell','armor'], hopper:['bullet','light'], gunner:['bullet','light'],
  spark:['zap','air'], medic:['bullet','air'], buggy:['rocket','light'], shield:['melee','armor'], bee:['bomb','air'], thumper:['shell','armor'],
  drill:['melee','armor'], mech:['shell','armor'], dragon:['flame','air'], carrier:['rocket','air'], titan:['shell','armor']};
const MATCH = {bullet:{light:1.3, armor:.35, air:1.3}, spear:{light:.6, armor:2, air:.7}, shell:{light:1.15, armor:1, air:0},
  rocket:{light:.8, armor:1.1, air:2}, bomb:{light:1.4, armor:.9, air:0}, melee:{light:1.1, armor:.9, air:0},
  flame:{light:1.2, armor:1, air:1}, zap:{light:1, armor:.6, air:1.7}};
const BEATS = {bullet:'Beats light robots and flyers. Bounces off armor.', spear:'Smashes armor. Poor against light robots.',
  shell:'Splashes groups on the ground. Cannot hit flyers.', rocket:'Shoots down flyers.', bomb:'Crushes ground groups. Cannot hit flyers.',
  melee:'Fights up close. Cannot hit flyers.', flame:'Burns everything.', zap:'Great against flyers, weak on armor.'};
const BODY = {light:'light', armor:'armored', air:'flying'};
/* where each weapon's muzzle is on its drawing */
const MUZZLE = {spring:[58,-47], spear:[88,-69], roller:[86,-68], hopper:[48,-45], gunner:[68,-62], spark:[64,-50], medic:[38,-34],
  buggy:[2,-60], shield:[30,-60], bee:[-4,-26], thumper:[82,-98], drill:[70,-46], mech:[38,-68], dragon:[66,-88], carrier:[82,-42], titan:[40,-104]};
const prefix = ['', 'Volt ', 'Nova ', 'Omega '];
const unitName = (k, evo = save.evo) => (units[k].need ? '' : prefix[Math.min(evo, 3)]) + units[k].name;
const tierOf = (k, evo = save.evo) => units[k].need ? 0 : Math.min(evo, 3);
function palette(k, side = 0, evo = save.evo) {
  const u = units[k], t = tierOf(k, evo);
  if (side) return {main:shade('#8e2a58', k.length % 3 * .12 - .12), trim:'#4a1848', glow:'#ff6ab0', crew:'#a8356a'};
  return [{main:u.main, trim:u.trim, glow:u.glow}, {main:shade(u.main, .12), trim:'#ffd23f', glow:u.glow},
    {main:shade(u.main, -.3), trim:'#ff5ad8', glow:'#ff9af0'}, {main:'#e9eefc', trim:'#e8a92f', glow:'#ffd23f'}][t];
}
const picture = (k, evo = save.evo) => portrait(k, palette(k, 0, evo), tierOf(k, evo));

/* ---------- world and abilities ---------- */
const abilities = {
  heal:  {name:'Healing Rain', cd:22, color:'#5dff9a', note:'Repairs your robots and fortress.'},
  fire:  {name:'Fire Bomb', cd:20, color:'#ff8a3d', icon:'fire', note:'Blows up the rival front line.'},
  wave:  {name:'Tidal Wave', cd:24, color:'#4fc8ff', note:'Damages every rival and pushes them back.'},
  rage:  {name:'Overdrive', cd:26, color:'#ffd23f', note:'Your robots move and attack faster.'},
  energy:{name:'Energy Surge', cd:30, color:'#ffe95a', icon:'bolt', note:'Instantly gives 100 energy.'},
  meteor:{name:'Meteor Storm', cd:30, color:'#ff5a4a', note:'Rocks fall on every rival.'},
  shield:{name:'Shield Dome', cd:32, color:'#7fe0ff', note:'Nothing can hurt your side for a moment.'},
  freeze:{name:'Time Freeze', cd:30, color:'#bfe8ff', note:'Rivals stop moving.'},
  bolt:  {name:'Lightning Strike', cd:20, color:'#c79bff', icon:'bolt', note:'Zaps the three strongest rivals.'},
  emp:   {name:'EMP Blast', cd:32, color:'#ff7ad9', icon:'reactor', note:'Shocks and stuns every rival.'}
};
const abilityIcon = k => icon(abilities[k].icon || k);
const C = (name, x, y, d, to, theme, gift, foe) => ({name, x, y, d, to, theme, gift, foe:(foe || 'spring').split(' ')});
const cities = [
  C('Home Outpost',7,55,0,[1,2],'home'), C('Riverbend',19,31,1,[3,4],'meadow','heal','spring spring hopper'), C('Copper Town',19,76,1,[4,5],'copper','fire','spring roller roller spring'),
  C('Fern Harbor',34,17,2,[7],'harbor','wave','spring hopper spear hopper'), C('Mistfall',34,51,2,[7,6],'mist','rage','roller roller spring shield'), C('Dust Market',36,83,3,[6,10],'desert','energy','spark spring spark hopper'),
  C('Ember Forge',50,68,4,[9,10],'forge','meteor','shield roller drill spring'), C('Skyreach',51,31,4,[8,9],'sky','shield','spark bee spark medic'), C('Moonwell',65,15,5,[11],'moon','freeze','shield thumper spring spring'),
  C('Stormgate',66,52,6,[11,12],'storm','bolt','gunner hopper buggy spring spring'), C('Lava Port',67,83,6,[12],'lava',null,'drill mech roller shield medic'), C('Violet Spire',80,29,8,[13],'crystal',null,'spark bee mech gunner spark'),
  C('Neon Bastion',80,72,8,[13],'neon','emp','buggy shield thumper gunner bee'), C('Pink Citadel',92,49,10,[],'citadel',null,'mech thumper shield bee spark gunner')
];
const CAPITAL = cities.length - 1, EMPIRE = 6;
const nextTo = i => cities.map((c, j) => j).filter(j => cities[i].to.includes(j) || cities[j].to.includes(i));

/* ---------- save ---------- */
const fresh = evo => ({evo, coins:0, won:{}, owned:['spring','roller','spear'], team:['spring','spear','roller'], rank:{}, armor:0, reactor:0,
  powers:[], troops:{0:{spring:2, roller:1}}, raid:null, battles:0, mute:false});
let save = fresh(0);
try { const old = JSON.parse(localStorage.getItem('outpost-clash-v4')); if (old) save = {...save, ...old}; } catch (e) {}
const persist = () => { try { localStorage.setItem('outpost-clash-v4', JSON.stringify(save)); } catch (e) {} };

const has = k => units[k].need ? save.evo >= units[k].need : !units[k].price || save.owned.includes(k);
const team = () => save.team.filter(has).slice(0, TEAM);
const rankOf = k => save.rank[k] || 1;
const boostOf = k => (1 + (rankOf(k) - 1) * .18) * (units[k].need ? 1 : Math.pow(1.35, save.evo));
const held = i => i === 0 || !!save.won[i];
const empire = () => cities.filter((c, i) => i && save.won[i]).length;
const reachable = i => !held(i) && nextTo(i).some(held) && (i !== CAPITAL || empire() >= EMPIRE);
const unlocked = () => [...new Set(cities.map((c, i) => held(i) && c.gift).filter(Boolean))];
const equipped = () => { const mine = unlocked(), chosen = save.powers.filter(p => mine.includes(p)); return (chosen.length ? chosen : mine).slice(0, 3); };
const garrison = i => save.troops[i] || {};
const count = g => Object.values(g).reduce((a, b) => a + b, 0);
const defense = i => 20 + Object.entries(garrison(i)).reduce((a, [k, n]) => a + units[k].cost * n, 0);
function addTroops(i, key, n) {
  const g = save.troops[i] = garrison(i), fit = Math.max(0, Math.min(n, GARRISON - count(g)));
  if (fit) g[key] = (g[key] || 0) + fit;
  return fit;
}
function takeTroop(i, key) {
  const g = garrison(i);
  if (!g[key]) return false;
  if (!--g[key]) delete g[key];
  return true;
}

/* ---------- sound effects ---------- */
let audio, noiseBuffer;
const lastPlayed = {};
function ready() {
  if (save.mute) return null;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    return audio;
  } catch (e) { return null; }
}
function tone(freq, len, type, vol, slide = 0, delay = 0) {
  const a = ready(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + delay;
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(25, freq + slide), t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + len);
}
function noise(len, vol, freq, delay = 0) {
  const a = ready(); if (!a) return;
  if (!noiseBuffer) {
    noiseBuffer = a.createBuffer(1, a.sampleRate, a.sampleRate);
    const d = noiseBuffer.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime + delay;
  s.buffer = noiseBuffer; f.type = 'lowpass'; f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(60, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
  s.connect(f).connect(g).connect(a.destination); s.start(t); s.stop(t + len);
}
const sounds = {
  click:() => tone(620, .07, 'triangle', .07, 260), coin:() => { tone(880, .1, 'square', .04); tone(1320, .18, 'square', .04, 0, .08); },
  spawn:() => tone(220, .2, 'square', .05, 520), zap:() => { tone(1500, .12, 'sawtooth', .025, -1200); noise(.08, .05, 6000); },
  laser:() => tone(760, .1, 'square', .025, -500),
  gun:() => { noise(.05, .09, 3200); tone(190, .05, 'square', .03, -100); },
  spear:() => { tone(330, .12, 'sawtooth', .04, -230); noise(.18, .06, 4500, .03); }, cannon:() => { noise(.4, .22, 900); tone(130, .3, 'sine', .12, -90); },
  punch:() => { noise(.07, .08, 1800); tone(180, .07, 'square', .03, -80); }, boom:() => { noise(.55, .2, 1400); tone(90, .4, 'sine', .1, -50); },
  step:() => tone(150 + Math.random() * 40, .04, 'square', .012, -60), tread:() => noise(.09, .025, 500),
  hop:() => tone(240, .16, 'sine', .03, 300), heal:() => [523, 659, 880].forEach((f, i) => tone(f, .3, 'sine', .06, 0, i * .08)),
  fire:() => { noise(.9, .25, 2600); tone(200, .5, 'sawtooth', .07, -160); }, wave:() => noise(1.3, .2, 1100),
  rage:() => [330, 440, 660].forEach((f, i) => tone(f, .18, 'sawtooth', .04, 200, i * .07)), energy:() => tone(300, .5, 'triangle', .1, 1400),
  meteor:() => { for (let i = 0; i < 6; i++) noise(.3, .16, 1200, i * .1); }, shield:() => tone(400, .8, 'sine', .09, 500),
  freeze:() => [1600, 1300, 1900, 1100].forEach((f, i) => tone(f, .25, 'sine', .04, -300, i * .07)),
  bolt:() => { noise(.6, .3, 7000); tone(60, .6, 'sawtooth', .08); }, emp:() => { tone(900, .7, 'sawtooth', .07, -860); noise(.4, .1, 3000); },
  alarm:() => [0, .25, .5].forEach(d => tone(700, .18, 'square', .04, -200, d)),
  win:() => [523, 659, 784, 1046].forEach((f, i) => tone(f, .26, 'triangle', .09, 0, i * .13)),
  lose:() => [392, 330, 262, 196].forEach((f, i) => tone(f, .3, 'triangle', .08, 0, i * .15))
};
function sfx(name) {
  const now = performance.now();
  if (now - (lastPlayed[name] || 0) < 70) return;
  lastPlayed[name] = now;
  sounds[name]();
}

/* ---------- music ---------- */
const music = {beat:0, next:0};
const note = n => 440 * Math.pow(2, (n - 69) / 12);
const chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
function playBeat(i, delay, fighting) {
  const bar = Math.floor(i / 16) % 4, beat = i % 16, chord = chords[bar];
  if (fighting) {
    if (beat === 0 || beat === 8 || beat === 10) tone(120, .18, 'sine', .11, -75, delay);
    if (beat === 4 || beat === 12) { noise(.13, .07, 3500, delay); tone(190, .08, 'triangle', .04, -60, delay); }
    if (beat % 2 === 0) noise(.03, .02, 9000, delay);
    if (beat % 2 === 0) tone(note(chord[0] - 24 + (beat % 8 === 6 ? 12 : 0)), .13, 'sawtooth', .032, 0, delay);
    const riff = [0, -1, 1, -1, 2, -1, 1, 3, 0, -1, 2, -1, 3, 2, 1, -1][beat];
    if (riff >= 0 && Math.floor(i / 64) % 2) tone(note(riff === 3 ? chord[0] + 24 : chord[riff] + 12), .14, 'square', .018, 0, delay);
  } else {
    if (beat === 0) for (const n of chord) tone(note(n), 2.3, 'triangle', .022, 0, delay);
    if (beat === 0 || beat === 8) tone(note(chord[0] - 12), .9, 'sine', .05, 0, delay);
    if (beat % 2 === 0) tone(note(chord[[0, 1, 2, 1, 2, 1, 0, 1][beat / 2]] + 12), .28, 'sine', .022, 0, delay);
  }
}
setInterval(() => {
  if (!audio || audio.state !== 'running' || save.mute || document.hidden || (game && game.paused)) return;
  const fighting = screen === 'battle' && game && !game.over, length = fighting ? .115 : .16;
  if (music.next < audio.currentTime) music.next = audio.currentTime + .05;
  while (music.next < audio.currentTime + .25) {
    playBeat(music.beat++, music.next - audio.currentTime, fighting);
    music.next += length;
  }
}, 90);
document.addEventListener('pointerdown', ready);
document.addEventListener('keydown', ready);

/* ---------- screens ---------- */
let screen = 'home', game = null, clock = 0, last = performance.now(), armyTab = 'units';
function ask(title, text, choices) {
  const el = $('dialog');
  el.innerHTML = `<div class="panel" role="dialog" aria-modal="true" aria-label="${title}"><h2>${title}</h2>${text}<div class="row"></div></div>`;
  for (const [label, cls, fn] of choices) {
    const b = document.createElement('button');
    b.className = 'plate ' + cls; b.innerHTML = label;
    b.onclick = () => { el.hidden = true; sfx('click'); if (fn) fn(); };
    el.querySelector('.row').append(b);
  }
  el.hidden = false;
}
function go(name) {
  if (screen === 'battle' && game && !game.over) {
    game.paused = true; refresh();
    return ask('Retreat?', '<p>You will lose this battle.</p>', [['Keep fighting', 'lime', () => pause(false)], ['Retreat', 'pink', () => { settle(false); game = null; persist(); show(name); }]]);
  }
  game = null;
  show(name);
}
function show(name) {
  screen = name; marching = null;
  for (const s of document.querySelectorAll('section')) s.hidden = s.id !== name;
  document.body.className = name === 'battle' ? 'fighting' : name === 'map' ? 'mapping' : '';
  $('hud').hidden = $('nav').hidden = name === 'battle';
  $('dialog').hidden = true;
  for (const b of document.querySelectorAll('nav button')) b.toggleAttribute('aria-current', b.dataset.go === name);
  wallet();
  if (name === 'home') drawHome();
  if (name === 'map') drawMapScreen();
  if (name === 'army') drawArmy();
  if (name === 'evolve') drawEvolve();
  window.scrollTo(0, 0);
}
function wallet() {
  $('mute2').innerHTML = icon(save.mute ? 'quiet' : 'sound');
  $('bank').textContent = save.coins;
  $('cities').textContent = empire();
  $('evo').textContent = save.evo;
  $('mute').innerHTML = icon(save.mute ? 'quiet' : 'sound');
}
function drawHome() {
  $('parade').replaceChildren(...['spring', 'roller', 'spark', 'thumper', 'mech'].map(k => { const i = new Image(); i.src = picture(k); i.alt = unitName(k); return i; }));
}

/* ---------- army ---------- */
function button(cls, html, disabled, fn) {
  const b = document.createElement('button');
  b.className = 'plate ' + cls; b.innerHTML = html; b.disabled = disabled; b.onclick = fn;
  return b;
}
function pay(price, apply) {
  if (save.coins < price) return;
  save.coins -= price; apply(); persist(); sfx('coin'); wallet(); drawArmy();
}
function card(color, art, title, note, extra, ...buttons) {
  const c = document.createElement('div');
  c.className = 'card'; c.style.setProperty('--c', color);
  c.innerHTML = `${art}<h3>${title}</h3><p>${note}</p>${extra}`;
  c.append(...buttons);
  return c;
}
const pips = (n, of) => `<div class="pips">${Array.from({length:of}, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>`;
function drawArmy() {
  for (const b of document.querySelectorAll('[data-tab]')) b.setAttribute('aria-pressed', b.dataset.tab === armyTab);
  let cards = [];
  if (armyTab === 'units') {
    $('army-note').textContent = `Battle team: ${team().length}/${TEAM}`;
    cards = keys.map(k => {
      const u = units[k], mine = has(k), rank = rankOf(k), inTeam = save.team.includes(k);
      const price = !mine ? u.price : 60 * rank;
      const main = !mine && u.need ? button('violet', `Evolution ${u.need}`, true) :
        mine && rank >= 5 ? button('lime', 'Maxed out', true) :
        button(mine ? 'lime' : 'pink', `${mine ? 'Upgrade' : 'Unlock'} ${icon('coin')}${price}`, save.coins < price,
          () => pay(price, () => { if (mine) save.rank[k] = rank + 1; else { save.owned.push(k); if (team().length < TEAM) save.team.push(k); } }));
      const extras = [main];
      if (mine) extras.push(button(inTeam ? 'gold' : 'violet', inTeam ? 'In team ✓' : 'Add to team', !inTeam && team().length >= TEAM || inTeam && team().length <= 1, () => {
        save.team = inTeam ? save.team.filter(x => x !== k) : [...team(), k]; persist(); sfx('click'); drawArmy();
      }));
      return card(u.main, `<img src="${picture(k, u.need ? 0 : save.evo)}" alt="">`, unitName(k), `${u.note} <b>${BEATS[ROLE[k][0]]}</b> Body: ${BODY[ROLE[k][1]]}.`,
        `<div class="numbers">❤ ${Math.round(u.hp * boostOf(k))} · ⚔ ${Math.round(u.damage * boostOf(k))} · ⚡ ${u.cost}</div>${pips(mine ? rank : 0, 5)}`, ...extras);
    });
  } else if (armyTab === 'powers') {
    const mine = unlocked(), on = equipped();
    $('army-note').textContent = `Capture cities to unlock abilities. Bring up to 3 into battle (${on.length}/3).`;
    cards = Object.entries(abilities).map(([k, a]) => {
      const where = cities.find(c => c.gift === k).name, got = mine.includes(k), active = on.includes(k);
      return card(a.color, `<div class="big" style="color:${a.color}">${abilityIcon(k)}</div>`, a.name, a.note, `<div class="numbers">${got ? 'Held in' : 'Capture'} ${where}</div>`,
        button(active ? 'gold' : got ? 'violet' : 'pink', active ? 'Equipped ✓' : got ? 'Equip' : 'Locked', !got || !active && on.length >= 3, () => {
          save.powers = active ? on.filter(x => x !== k) : [...on, k]; persist(); sfx('click'); drawArmy();
        }));
    });
  } else {
    $('army-note').textContent = 'Upgrades for every battle.';
    cards = [
      ...[['armor', 'shield', '#2fbf7a', 'Fortress Armor', '+60 health for your fortress.', 80], ['reactor', 'reactor', '#e8a92f', 'Super Reactor', '+1 energy every second.', 100]].map(([field, ic, col, title, note, base]) => {
        const level = save[field], price = base * (level + 1);
        return card(col, `<div class="big">${icon(ic)}</div>`, title, note, pips(level, 5),
          button('lime', level < 5 ? `Upgrade ${icon('coin')}${price}` : 'Maxed out', level >= 5 || save.coins < price, () => pay(price, () => save[field]++)));
      })
    ];
  }
  $('stock').replaceChildren(...cards);
}

/* ---------- evolve ---------- */
function drawEvolve() {
  const el = $('evolve-box'), next = save.evo + 1;
  if (save.evo >= MAX_EVO) { el.innerHTML = '<h3>Your army is fully evolved</h3><p>Every robot has its final form.</p>'; return; }
  const newcomer = keys.find(k => units[k].need === next);
  el.innerHTML = `<h3>Evolution ${next}</h3><div class="forms">
    ${['spring', 'roller', 'spark', 'thumper'].map(k => `<div class="form"><img src="${picture(k, next)}" alt=""><b>${unitName(k, next)}</b></div>`).join('')}
    <div class="form"><img src="${picture(newcomer, 0)}" alt=""><b style="color:var(--gold)">NEW: ${units[newcomer].name}</b></div></div>
    <p>Your robots get <b>35% stronger</b> with new colors and parts. Rivals get tougher too.</p>
    <p>Evolving <b>resets</b> cities, coins, troops and upgrades. To unlock it, grow your empire to ${EMPIRE} cities and capture Pink Citadel.</p>`;
  const ready = !!save.won[CAPITAL];
  el.append(button('gold', ready ? `${icon('evolve')} Evolve now` : `Empire ${empire()}/${EMPIRE} · Citadel not captured`, !ready, () =>
    ask('Evolve?', '<p>Your map, coins and upgrades start over.</p>', [['Not yet', 'violet'], ['Evolve', 'gold', () => {
      save = {...fresh(next), mute:save.mute}; persist(); picked = null; sfx('win');
      show('home');
      ask(`Evolution ${next}!`, `<img src="${picture(newcomer)}" alt="" style="width:70%"><p><b>${units[newcomer].name}</b> joined your army. Add it to your team.</p>`, [['Awesome', 'gold']]);
    }]])));
}

/* ---------- world map ---------- */
const mapCanvas = $('map-canvas'), mapCtx = mapCanvas.getContext('2d');
let MW = 0, MH = 0, land = null, tall = false, picked = null, marching = null, walkers = [];
const spot = c => tall ? [c.y, 100 - c.x] : [c.x, c.y];
const at = i => { const [x, y] = spot(cities[i]); return [x / 100 * MW, y / 100 * MH]; };
function paintLand() {
  const off = document.createElement('canvas');
  off.width = mapCanvas.width; off.height = mapCanvas.height;
  const x = off.getContext('2d'), r = off.width / MW, rand = seeded(7);
  x.scale(r, r);
  const u = Math.min(MW, MH) / 100;
  const place = (mx, my) => { const [a, b] = tall ? [my, 100 - mx] : [mx, my]; return [a / 100 * MW, b / 100 * MH]; };
  x.fillStyle = '#2d78c8'; x.fillRect(0, 0, MW, MH);
  const shore = [];
  for (let i = 0; i < 70; i++) {
    const a = i / 70 * TAU, wob = 1 + (rand() - .5) * .08 + Math.sin(a * 5) * .025, cos = Math.cos(a), sin = Math.sin(a);
    shore.push(place(50 + Math.sign(cos) * Math.pow(Math.abs(cos), .55) * 48 * wob, 50 + Math.sign(sin) * Math.pow(Math.abs(sin), .55) * 47 * wob));
  }
  path(x, shore.map(([a, b]) => [a, b + u * 2.4]), '#8a5a38');
  path(x, shore, '#72c850', 0);
  x.save(); path(x, shore, null, 0); x.clip();
  for (const [mx, my, rad, col] of [[20,80,26,'#eac46a'],[50,74,22,'#c8643c'],[68,86,18,'#8a3040'],[58,18,28,'#e6f4ff'],[34,48,20,'#3fa06a'],[68,52,20,'#7a80a8'],[82,28,18,'#9a6ad8'],[82,74,18,'#3b2a78'],[93,50,17,'#d8468a']]) {
    const [a, b] = place(mx, my), pts = [];
    for (let i = 0; i < 16; i++) { const g = i / 16 * TAU, q = rad * u * (.75 + rand() * .5); pts.push([a + Math.cos(g) * q, b + Math.sin(g) * q]); }
    path(x, pts, col, 0);
  }
  const river = [[42,0],[46,18],[40,34],[45,50],[57,56],[60,72],[56,100]].map(p => place(...p));
  stroke(x, river, INK, u * 3.6); stroke(x, river, '#4fc0f0', u * 2.8); stroke(x, river, '#b8ecff', u * .6);
  const clear = (a, b) => cities.every((c, i) => { const [p, q] = at(i); return Math.hypot(a - p, b - q) > u * 9; });
  const things = [];
  const scatter = (kind, mx, my, sx, sy, n) => { for (let i = 0; i < n; i++) { const [a, b] = place(mx + (rand() - .5) * sx, my + (rand() - .5) * sy); if (clear(a, b)) things.push([kind, a, b, .7 + rand() * .6]); } };
  scatter('tree', 15, 16, 28, 26, 45); scatter('tree', 34, 42, 18, 20, 26); scatter('tree', 9, 82, 12, 18, 10); scatter('cactus', 24, 88, 30, 18, 14);
  scatter('peak', 58, 6, 34, 14, 14); scatter('peak', 58, 41, 12, 14, 7); scatter('rock', 46, 90, 34, 18, 18);
  scatter('crystal', 82, 14, 22, 18, 18); scatter('crystal', 92, 72, 14, 24, 12); scatter('peak', 25, 58, 10, 10, 5);
  for (const [kind, a, b, s] of things.sort((p, q) => p[2] - q[2])) {
    const n = u * s;
    disc(x, a + n, b, n * 2, '#00000033', 0, n * .7);
    if (kind === 'tree') { box(x, a - n * .25, b - n * 1.4, n * .5, n * 1.4, 1, '#7a4a2a', 1); disc(x, a, b - n * 2.4, n * 1.5, '#2f9a48', 1.5); disc(x, a - n * .5, b - n * 2.9, n * .6, '#6ad468', 0); }
    if (kind === 'peak') { path(x, [[a - n * 3, b], [a, b - n * 4.6], [a + n * 3, b]], '#8a86a8', 1.5); path(x, [[a - n, b - n * 3.1], [a, b - n * 4.6], [a + n, b - n * 3.1], [a + n * .2, b - n * 3.5]], '#ffffff', 1); }
    if (kind === 'rock') path(x, [[a - n * 2, b], [a - n * .8, b - n * 2], [a + n, b - n * 1.8], [a + n * 2, b]], '#a84a30', 1.5);
    if (kind === 'cactus') { stroke(x, [[a, b], [a, b - n * 3]], '#2f8a50', n * .8); stroke(x, [[a, b - n * 1.4], [a + n, b - n * 1.4], [a + n, b - n * 2.4]], '#2f8a50', n * .6); }
    if (kind === 'crystal') { path(x, [[a - n, b], [a, b - n * 3.2], [a + n, b]], '#d98aff', 1.5); path(x, [[a, b], [a + n, b - n * 2], [a + n * 1.8, b]], '#ff8ade', 1.5); }
  }
  x.restore();
  x.lineWidth = 3; path(x, shore, null, 3);
  return off;
}
function sizeMap() {
  MW = mapCanvas.clientWidth; MH = mapCanvas.clientHeight;
  if (!MW || !MH) return;
  const r = Math.min(window.devicePixelRatio || 1, 2);
  mapCanvas.width = MW * r; mapCanvas.height = MH * r;
  mapCtx.setTransform(r, 0, 0, r, 0, 0);
  tall = MW < MH * .9;
  land = paintLand();
}
function drawMapLive(t, dt) {
  if (!land) return;
  mapCtx.drawImage(land, 0, 0, MW, MH);
  for (let i = 0; i < 40; i++) { const x = (i * 137 + t * 9) % MW, y = (i * 89) % MH; if (x < MW * .06 || x > MW * .94 || y < MH * .06 || y > MH * .94) stroke(mapCtx, [[x, y], [x + 6, y - 3], [x + 12, y]], '#ffffff88', 2); }
  cities.forEach((c, i) => c.to.forEach(j => {
    const a = at(i), b = at(j), taken = held(i) && held(j), open = held(i) || held(j);
    stroke(mapCtx, [a, b], INK, 8);
    mapCtx.setLineDash([9, 9]); mapCtx.lineDashOffset = open && !calm ? -t * 22 : 0;
    stroke(mapCtx, [a, b], taken ? '#5ff2ff' : open ? '#ffe060' : '#d8d8e8aa', 3.5);
    mapCtx.setLineDash([]);
  }));
  cities.forEach((c, i) => {
    const [a, b] = at(i);
    if (save.raid && save.raid.city === i) glow(mapCtx, a, b, 46 + Math.sin(t * 9) * 12, '#ff1f3f', .95);
    else if (marching && destinations(marching.from).includes(i)) glow(mapCtx, a, b, 40 + Math.sin(t * 6) * 8, '#8dff6a', .9);
    else if (reachable(i)) glow(mapCtx, a, b, 36 + Math.sin(t * 4 + i) * 9, '#ff3f8e', .7);
  });
  for (const w of walkers) {
    w.t += dt / 1.4;
    const a = at(w.from), b = at(w.to), x = a[0] + (b[0] - a[0]) * w.t, y = a[1] + (b[1] - a[1]) * w.t;
    mapCtx.save(); mapCtx.translate(x, y); mapCtx.scale((b[0] < a[0] ? -1 : 1) * .34, .34);
    rigs[w.key](mapCtx, {dist:t * 90, time:t, moving:true, kick:0, tier:tierOf(w.key)}, palette(w.key));
    mapCtx.restore();
  }
  walkers = walkers.filter(w => w.t < 1);
  for (let i = 0; i < 4; i++) {
    const x = (t * (10 + i * 4) + i * MW / 3) % (MW + 200) - 100, y = MH * (.1 + i * .24);
    mapCtx.globalAlpha = .55;
    for (const [dx, dy, r] of [[-18, 3, 11], [0, -4, 17], [20, 2, 12]]) disc(mapCtx, x + dx, y + dy, r, '#fff', 0);
    mapCtx.globalAlpha = 1;
  }
  mapCtx.save(); mapCtx.translate((t * 30) % (MW + 120) - 60, MH * .5 + Math.sin(t * .6) * MH * .34); mapCtx.scale(.35, .35);
  rigs.spark(mapCtx, {dist:0, time:t, moving:true, kick:0, tier:0}, palette('spark')); mapCtx.restore();
}
function citySvg(i) {
  const flag = held(i) ? '#35e6ff' : '#ff3f9e', capital = i === CAPITAL;
  const roof = i === 0 ? '#2aa7c9' : capital ? '#d92f86' : ['#ff8a4a', '#8b5cff', '#f0c23a', '#3bb873'][i % 4];
  return `<svg viewBox="0 -12 60 62" aria-hidden="true"><ellipse cx="30" cy="45" rx="29" ry="6" fill="#0d1226" opacity=".45"/>
    <g stroke="#171433" stroke-width="2.2" stroke-linejoin="round"><path d="M6 45V27h13v18M41 45V23h13v22" fill="#cdd8f4"/>
    <path d="M4 28l8.5-10 8.5 10zM39 24l8.5-11 8.5 11z" fill="${roof}"/><path d="M19 45V${capital ? 13 : 19}h22V45z" fill="#fff6e0"/>
    <path d="M15 ${capital ? 14 : 20}L30 ${capital ? 1 : 6}l15 ${capital ? 13 : 14}z" fill="${roof}"/>
    <path d="M26 45v-9a4 4 0 0 1 8 0v9" fill="#5a3a55"/><path d="M30 ${capital ? 1 : 6}v-10" fill="none"/>
    <path d="M30 ${capital ? -9 : -4}h14l-4 4 4 4h-14z" fill="${flag}"/></g>
    <path d="M23 25h4v5h-4zM33 25h4v5h-4zM10 33h4v4h-4zM46 29h4v4h-4zM46 37h4v4h-4z" fill="#ffd23f"/></svg>`;
}
function destinations(from) {
  const seen = [from];
  for (let i = 0; i < seen.length; i++) for (const j of nextTo(seen[i])) if (held(j) && !seen.includes(j)) seen.push(j);
  return seen.slice(1);
}
function march(to) {
  const {from, key} = marching;
  const list = key ? [key] : Object.entries(garrison(from)).flatMap(([k, n]) => Array(n).fill(k));
  let moved = 0;
  for (const k of list) if (count(garrison(to)) < GARRISON && takeTroop(from, k)) { addTroops(to, k, 1); walkers.push({from, to, key:k, t:-moved * .18}); moved++; }
  marching = null; picked = to; persist();
  if (moved) sfx('rage');
  drawMapScreen();
}
function recruit(i) {
  ask(`Recruit at ${cities[i].name}`, `<p>Troops wait here. They join attacks on nearby cities for free and defend against raids.</p><p><b>${icon('coin')} ${save.coins}</b> · ${count(garrison(i))}/${GARRISON} troops here</p><div class="picks"></div>`, [['Done', 'violet', drawMapScreen]]);
  const picks = $('dialog').querySelector('.picks');
  for (const k of keys.filter(has)) picks.append(button('', `<img src="${picture(k)}" alt="${unitName(k)}"><em>${icon('coin')}${units[k].cost}</em>`,
    save.coins < units[k].cost || count(garrison(i)) >= GARRISON, () => { if (addTroops(i, k, 1)) { save.coins -= units[k].cost; persist(); sfx('coin'); wallet(); recruit(i); } }));
}
function tip(i) {
  const foe = cities[i].foe, share = body => foe.filter(k => ROLE[k][1] === body).length / foe.length;
  if (share('air') >= .5) return 'Flyers! Bring bullets or rockets';
  if (share('armor') >= .5) return 'Heavy armor! Bring spears';
  if (share('armor') === 0 && share('air') === 0) return 'Light robots! Bring guns or cannons';
  return 'Mixed army! Bring a bit of everything';
}
function drawTarget() {
  const c = cities[picked], mine = held(picked), el = $('target');
  const raided = save.raid && save.raid.city === picked;
  const nearby = nextTo(picked).filter(held).reduce((a, j) => a + count(garrison(j)), 0);
  const gift = c.gift ? `Holds <b style="color:${abilities[c.gift].color}">${abilities[c.gift].name}</b>` : '';
  let line;
  if (marching) line = `<b style="color:var(--lime)">Tap a glowing city to send ${marching.key ? unitName(marching.key) : 'your troops'} there.</b>`;
  else if (raided) line = `<b style="color:#ff6a7a">Raid coming! Rival power ${save.raid.power}, your defense ${defense(picked)}.</b> Send troops or fight here.`;
  else if (picked === CAPITAL && !mine && empire() < EMPIRE) line = `Grow your empire to ${EMPIRE} cities first (${empire()}/${EMPIRE}).`;
  else if (mine) line = `${picked ? gift || 'Your city' : 'Your home base'} · defense ${defense(picked)}`;
  else line = `Danger ${'◆'.repeat(Math.ceil(c.d / 2))} ${gift ? '· ' + gift : ''} · <b>${tip(picked)}</b>${nearby ? ` · ${nearby} troops will help` : ''}`;
  el.innerHTML = `<div class="info"><h3>${c.name}</h3><p>${line}</p><div class="troops"></div></div><div class="orders"></div>`;
  const troops = el.querySelector('.troops'), orders = el.querySelector('.orders');
  if (mine) for (const [k, n] of Object.entries(garrison(picked))) troops.append(button('troop', `<img src="${picture(k)}" alt="Send one ${unitName(k)}">×${n}`, false, () => { marching = {from:picked, key:k}; sfx('click'); drawMapScreen(); }));
  if (!mine) for (const k of [...new Set(c.foe)]) { const i = new Image(); i.src = portrait(k, palette(k, 1), 0); i.alt = i.title = units[k].name; i.className = 'foe'; troops.append(i); }
  if (marching) orders.append(button('violet', 'Cancel', false, () => { marching = null; drawMapScreen(); }));
  else {
    if (mine) orders.append(
      button('lime', `${icon('plus')} Recruit`, false, () => recruit(picked)),
      button('gold', `${icon('march')} Send`, !count(garrison(picked)) || !destinations(picked).length, () => { marching = {from:picked}; sfx('click'); drawMapScreen(); }));
    if (!mine) orders.append(button('lime', 'Team', false, () => go('army')));
    if (picked && (mine || reachable(picked))) orders.append(button('pink', `${icon('swords')} ${mine ? 'Fight' : 'Attack'}`, false, () => startBattle(picked)));
  }
}
function drawMapScreen() {
  if (screen !== 'map') return;
  if (picked === null) { const i = cities.findIndex((c, j) => reachable(j)); picked = i < 0 ? 0 : i; }
  if (save.raid && !held(save.raid.city)) save.raid = null;
  drawTarget();
  sizeMap();
  $('city-layer').replaceChildren(...cities.map((c, i) => {
    const b = document.createElement('button'), [x, y] = spot(c);
    const state = held(i) ? 'mine' : reachable(i) ? 'attack' : 'locked';
    b.className = `city ${state}${i === picked ? ' picked' : ''}`;
    b.style.left = x + '%'; b.style.top = y + '%';
    b.setAttribute('aria-label', `${c.name}, ${state === 'mine' ? 'yours' : state === 'attack' ? 'ready to attack' : 'locked'}`);
    const troops = count(garrison(i)), badge = c.gift ? `<span class="gift" style="color:${abilities[c.gift].color}">${abilityIcon(c.gift)}</span>` : '';
    b.innerHTML = `${citySvg(i)}${badge}<b>${save.raid && save.raid.city === i ? '⚠ ' : ''}${c.name}${held(i) && troops ? ` <i>${troops}</i>` : ''}</b>`;
    b.onclick = () => {
      if (marching && destinations(marching.from).includes(i)) return march(i);
      marching = null; picked = i; sfx('click'); drawMapScreen();
    };
    return b;
  }));
}

/* ---------- battle ---------- */
const canvas = $('field'), ctx = canvas.getContext('2d');
let W = 800, H = 400;
const rates = [7, 10, 13, 17, 21], upPrices = [40, 70, 110, 160];
const scale = () => Math.min(H * .0021, Math.max(W * .0017, Math.min(W * .0024, .9)));
const px = x => x / 100 * W;
const floor = lane => H * (.77 + lane * .19);

function startBattle(city) {
  if (city === 0 || (!held(city) && !reachable(city))) return;
  const d = cities[city].d, baseHp = Math.round((300 + save.armor * 60) * Math.pow(1.25, save.evo));
  const foeHp = Math.round((190 + d * 55) * Math.pow(1.3, save.evo));
  const reserve = nextTo(city).filter(held).flatMap(from => Object.entries(garrison(from)).flatMap(([key, n]) => Array.from({length:n}, () => ({key, from}))));
  game = {city, d, energy:60, tier:0, hp:[baseHp, foeHp], max:[baseHp, foeHp], army:[], shots:[], bits:[], puffs:[], marks:[], words:[], rings:[], fx:[], wave:24,
    reserve, used:[], wait:4, gun:[0, 0], shake:0, rage:0, dome:0, freeze:0, paused:false, over:false,
    cool:Object.fromEntries(equipped().map(k => [k, 6]))};
  $('place').textContent = cities[city].name;
  $('deploy').replaceChildren(...team().map((k, i) => {
    const b = button('unit', `<img src="${picture(k)}" alt=""><b>${unitName(k)}</b><em>${icon('bolt')}${units[k].cost}</em>`, false, () => deploy(k));
    b.id = 'send-' + k; b.style.setProperty('--neon', units[k].glow); b.setAttribute('aria-label', `Send ${unitName(k)}, key ${i + 1}`);
    return b;
  }));
  const extra = $('powers');
  extra.replaceChildren(...equipped().map(k => {
    const b = button('power', '', false, () => cast(k)); b.id = 'cast-' + k; b.style.setProperty('--neon', abilities[k].color); return b;
  }));
  if (reserve.length) { const b = button('gold power', '', false, callTroop); b.id = 'reserve'; extra.append(b); }
  const up = button('lime power', '', false, upgrade); up.id = 'upgrade'; extra.append(up);
  show('battle');
  resize();
  refresh();
}
function spawn(key, side, from) {
  const u = units[key], g = game;
  const boost = side ? (.9 + g.d * .034) * Math.pow(1.25, save.evo) : boostOf(key);
  const x = side ? 87 : 13;
  g.army.push({key, side, from, x, lane:(g.spawned = (g.spawned || 0) + 1) * .382 % 1, reach:u.range < 6 ? u.range : u.range * (.8 + Math.random() * .3), hp:u.hp * boost, max:u.hp * boost, damage:u.damage * boost,
    cool:.3, flash:0, kick:0, age:0, moving:true, dist:Math.random() * 40, stun:0});
  burst(x, .12, side ? '#ff7ac8' : u.glow, 14);
  g.rings.push({x, up:.02, life:.5, color:side ? '#ff7ac8' : u.glow, size:60});
}
function deploy(key) {
  const g = game, u = units[key];
  if (!g || g.paused || g.over || !has(key) || g.energy < u.cost) return;
  g.energy -= u.cost; spawn(key, 0); sfx('spawn'); refresh();
}
function callTroop() {
  const g = game;
  if (!g || g.paused || g.over || !g.reserve.length) return;
  const troop = g.reserve.shift(); g.used.push(troop); spawn(troop.key, 0, troop.from); sfx('spawn'); refresh();
}
function upgrade() {
  const g = game;
  if (!g || g.paused || g.over || g.tier >= upPrices.length || g.energy < upPrices[g.tier]) return;
  g.energy -= upPrices[g.tier++]; sfx('energy'); refresh();
}
function cast(k) {
  const g = game;
  if (!g || g.paused || g.over || g.cool[k] === undefined || g.cool[k] > 0) return;
  const power = (1 + g.d * .07) * Math.pow(1.3, save.evo);
  const rivals = g.army.filter(t => t.side), allies = g.army.filter(t => !t.side);
  g.cool[k] = abilities[k].cd;
  g.fx.push({type:k, age:0, dur:k === 'shield' ? 6 : k === 'freeze' ? 5 : 1.4});
  if (k === 'heal') { for (const t of allies) { t.hp = Math.min(t.max, t.hp + t.max * .5); word(t.x, 100, '+', '#8dff9a'); } g.hp[0] = Math.min(g.max[0], g.hp[0] + g.max[0] * .12); }
  if (k === 'fire' && rivals.length) { const front = Math.min(...rivals.map(t => t.x)); for (const t of rivals.filter(t => t.x < front + 18)) hurt(t, 90 * power); burst(front + 6, .15, '#ffb020', 60); g.rings.push({x:front + 6, up:.05, life:.5, color:'#ff8a2a', size:200}); g.shake = .6; }
  if (k === 'wave') for (const t of rivals) { hurt(t, 32 * power); t.x = Math.min(87, t.x + 15); }
  if (k === 'rage') g.rage = 8;
  if (k === 'energy') g.energy = Math.min(999, g.energy + 100);
  if (k === 'meteor') { for (const t of rivals) { hurt(t, 65 * power); burst(t.x, .08, '#ffb020', 24); } g.shake = .8; }
  if (k === 'shield') g.dome = 6;
  if (k === 'freeze') g.freeze = 5;
  if (k === 'bolt') { for (const t of rivals.sort((a, b) => b.hp - a.hp).slice(0, 3)) { hurt(t, 140 * power); g.shots.push({sky:true, to:t.x, toLane:t.lane, t:0, dur:.45}); } g.shake = .4; }
  if (k === 'emp') { g.freeze = Math.max(g.freeze, 3); for (const t of rivals) hurt(t, 40 * power); g.shake = .4; }
  sfx(k); refresh();
}
function burst(x, up, color, n) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU, s = .1 + Math.random() * .45;
    game.bits.push({x, up, vx:Math.cos(a) * s * 14, vy:Math.sin(a) * s + .15, life:.4 + Math.random() * .5, color, r:3 + Math.random() * 6, chunk:Math.random() < .3});
  }
}
const casing = (x, up, dir) => game.bits.push({x, up, vx:-dir * (3 + Math.random() * 4), vy:.35 + Math.random() * .2, life:.55, color:'#d8a94a', r:2.6, chunk:true});
/* smoke, flashes and fire: x in field units, y as a share of the canvas height */
const puff = (kind, x, y, r, life, vx = 0, vy = 0) => game.puffs.push({kind, x, y, r, life, max:life, vx, vy});
function explode(x, y, size) {
  puff('fire', x, y, 34 * size, .28);
  for (let i = 0; i < 5; i++) puff('smoke', x + (Math.random() - .5) * 4 * size, y - Math.random() * .04, (12 + Math.random() * 14) * size, .7 + Math.random() * .7, (Math.random() - .5) * 4, -.03 - Math.random() * .05);
  for (let i = 0; i < 9; i++) game.bits.push({x, up:Math.max(0, .9 - y), vx:(Math.random() - .5) * 26, vy:.25 + Math.random() * .55, life:.45 + Math.random() * .4, color:i % 3 ? '#4a4550' : '#ffb020', r:1.8 + Math.random() * 3 * size, chunk:true});
  if (y > .72) game.marks.push({x, y:y + .03, r:26 * size, life:9});
}
const word = (x, up, text, color) => game.words.push({x, up, text, color, life:.8});
function hurt(t, amount, ammo) {
  if (!t.side && game.dome > 0) return;
  const match = ammo ? MATCH[ammo][ROLE[t.key][1]] : 1;
  if (!match) return;
  amount *= match * (1 - (units[t.key].resist || 0));
  t.hp -= amount; t.flash = .09;
  word(t.x, 105 * units[t.key].size, '-' + Math.max(1, Math.round(amount)) + (match >= 1.5 ? '!' : ''), match >= 1.5 ? '#ff9a2a' : match < .7 ? '#aab0c4' : t.side ? '#fff36b' : '#ff9ab0');
}
function hitFort(side, amount) {
  if (side === 0 && game.dome > 0) return;
  game.hp[side] = Math.max(0, game.hp[side] - amount);
  burst(side ? 92 : 8, .2, side ? '#ff7ac8' : '#5ff2ff', 6);
}
function enemyChoice() {
  const foe = cities[game.city].foe, pool = save.evo && game.d >= 8 ? [...foe, 'dragon'] : foe;
  return pool[Math.floor(Math.random() * pool.length)];
}
function fire(t, u, target, alive) {
  const g = game, dir = t.side ? -1 : 1, ammo = ROLE[t.key][0], melee = u.range < 6;
  const to = target ? target.x : t.side ? 8 : 92, toLane = target ? target.lane : .3;
  const shot = {key:t.key, ammo, side:t.side, from:t.x, fromLane:t.lane, to, toLane, t:0, target, damage:u.heals ? t.damage * .3 : t.damage,
    air:target && ROLE[target.key][1] === 'air', fly:!!u.fly, size:unitSize(t), spread:(Math.random() - .5)};
  if (melee) { impact(shot); sfx('punch'); return; }
  const far = Math.abs(to - t.x);
  shot.dur = {bullet:.05 + far * .0022, spear:.12 + far * .0075, shell:.16 + far * .011, rocket:.2 + far * .012, bomb:.5, flame:.14 + far * .006, zap:.12}[ammo];
  g.shots.push(shot);
  if (ammo === 'bullet') { casing(t.x, .09 * u.size, dir); sfx(t.key === 'gunner' || t.key === 'hopper' || t.key === 'spring' ? 'gun' : 'laser'); }
  else if (ammo === 'shell') { g.shake = Math.max(g.shake, u.size > 1.2 ? .22 : .12); sfx('cannon'); }
  else sfx(ammo === 'zap' ? 'zap' : ammo === 'spear' ? 'spear' : ammo === 'bomb' ? 'hop' : 'laser');
}
/* the shot arrives: only now does anything get hurt */
function impact(shot) {
  const g = game;
  if (g.over) return;
  if (shot.gun || shot.heal || shot.sky || shot.chain) return;
  const u = units[shot.key], {target, ammo, damage, side} = shot, dir = side ? -1 : 1;
  const foes = g.army.filter(o => o.side !== side && o.hp > 0);
  if (target) {
    if (target.hp > 0) hurt(target, damage, ammo);
    if (u.splash) for (const o of foes) if (o !== target && Math.abs(o.x - shot.to) < u.splash) hurt(o, damage * .6, ammo);
    if (u.pierce) for (const o of foes.filter(o => o !== target && (o.x - shot.to) * dir >= 0 && Math.abs(o.x - shot.to) < 14).slice(0, u.pierce)) hurt(o, damage * .7, ammo);
    if (u.chain) for (const o of foes.filter(o => o !== target && Math.abs(o.x - shot.to) < 16).slice(0, u.chain + tierOf(shot.key))) {
      hurt(o, damage * .55, ammo); g.shots.push({key:shot.key, ammo, side, chain:true, from:shot.to, fromLane:shot.toLane, to:o.x, toLane:o.lane, t:0, dur:.14});
    }
  } else hitFort(1 - side, damage * (u.siege || 1));
  const x = shot.to - dir * Math.random() * 1.5, y = (floor(shot.toLane) - (shot.air ? 80 : 30) * scale()) / H;
  if (ammo === 'shell' || ammo === 'rocket' || ammo === 'bomb') { explode(x, y, u.splash > 5 ? 1.3 : .9); g.shake = Math.max(g.shake, .2); sfx('boom'); }
  else if (ammo === 'flame') { for (let i = 0; i < 4; i++) puff('fire', x + (Math.random() - .5) * 6, y, 22, .3 + Math.random() * .2); }
  else if (ammo !== 'melee') {
    for (let i = 0; i < 4; i++) g.bits.push({x, up:Math.max(0, .9 - y), vx:-dir * (4 + Math.random() * 14), vy:(Math.random() - .3) * .5, life:.12 + Math.random() * .14, color:'#ffe9a0', r:1.6, chunk:false});
    puff('smoke', x, y, 7, .3);
  } else g.rings.push({x, up:.1, life:.2, color:'#ffffff', size:26});
}
function step(dt) {
  const g = game;
  g.energy = Math.min(999, g.energy + dt * (rates[g.tier] + save.reactor + save.evo));
  for (const k in g.cool) g.cool[k] = Math.max(0, g.cool[k] - dt);
  g.rage = Math.max(0, g.rage - dt); g.dome = Math.max(0, g.dome - dt); g.freeze = Math.max(0, g.freeze - dt);
  const enemyCap = Math.min(14, 3 + g.d);
  if (!g.freeze) g.wait -= dt;
  if (g.wait <= 0 && g.army.filter(t => t.side).length < enemyCap) {
    const key = enemyChoice();
    spawn(key, 1);
    g.wait = units[key].cost / (3.8 + g.d * 1.35) * (.8 + Math.random() * .4);
  }
  /* every so often the rival sends a whole squad at once */
  if (!g.freeze && g.d >= 3) g.wave -= dt;
  /* a hurt rival throws everything it has at you, once */
  if (!g.stand && g.d >= 3 && g.hp[1] < g.max[1] * .5) { g.stand = true; g.wave = 0; }
  if (g.wave <= 0) {
    for (let i = 0; i < Math.min(5, 2 + Math.floor(g.d / 3)); i++) { spawn(enemyChoice(), 1); const last = g.army[g.army.length - 1]; last.x = Math.min(92, 87 + i * 1.6); }
    g.wave = 26; sfx('alarm');
  }
  /* each fortress has a small gun so a short team can still hold the gate */
  for (const side of [0, 1]) {
    g.gun[side] -= dt;
    const near = g.army.filter(t => t.side !== side && Math.abs(t.x - (side ? 88 : 12)) < 17 && t.hp > 0)[0];
    if (!near || g.gun[side] > 0 || (side && g.freeze)) continue;
    g.gun[side] = 1.6;
    hurt(near, (10 + (side ? g.d * 1.5 : save.armor * 4)) * Math.pow(1.3, save.evo));
    g.shots.push({gun:true, side, to:near.x, toLane:near.lane, t:0, dur:.12}); sfx('gun');
  }
  const alive = g.army.filter(t => t.hp > 0);
  for (const t of alive) {
    const u = units[t.key], dir = t.side ? -1 : 1;
    t.flash -= dt; t.kick = Math.max(0, t.kick - dt * 6);
    if (t.side && g.freeze) continue;
    const haste = !t.side && g.rage ? 1.8 : 1;
    t.age += dt; t.cool -= dt * haste;
    if (u.heals) {
      const hurtOne = alive.filter(o => o.side === t.side && o !== t && o.hp < o.max && Math.abs(o.x - t.x) < u.range + 6).sort((a, b) => a.hp / a.max - b.hp / b.max)[0];
      if (hurtOne && t.cool <= 0) { t.cool = u.delay; hurtOne.hp = Math.min(hurtOne.max, hurtOne.hp + t.damage); word(hurtOne.x, 100, '+' + Math.round(t.damage), '#8dff9a'); g.shots.push({heal:true, from:t.x, fromLane:t.lane, to:hurtOne.x, toLane:hurtOne.lane, t:0, dur:.25}); }
    }
    let target = null, gap = Math.abs((t.side ? 12 : 88) - t.x);
    const ammo = ROLE[t.key][0];
    for (const o of alive) {
      if (o.side === t.side || o.hp <= 0 || !MATCH[ammo][ROLE[o.key][1]]) continue;
      const d = Math.abs(o.x - t.x);
      if (d < (u.minRange || 0)) continue;
      if (d <= gap) { target = o; gap = d; }
    }
    /* healers stay behind the front fighter */
    const leading = u.heals && alive.some(o => o.side === t.side && !units[o.key].heals && (o.x - t.x) * dir > 6);
    const lonely = u.heals && !leading && alive.some(o => o.side === t.side && !units[o.key].heals);
    t.moving = gap > t.reach && !lonely;
    if (t.moving) {
      const go = Math.min(dt * u.speed * haste, gap - t.reach), before = Math.floor(t.dist / 36);
      t.x += (target ? Math.sign(target.x - t.x) || dir : dir) * go;
      t.dist += go / 100 * W / (scale() * u.size);
      if (Math.floor(t.dist / 36) !== before && !u.fly) sfx(['roller', 'drill', 'thumper', 'buggy'].includes(t.key) ? 'tread' : t.key === 'hopper' ? 'hop' : 'step');
      continue;
    }
    if (lonely || gap > t.reach || t.cool > 0 || (u.heals && !target)) continue;
    t.cool = u.delay; t.kick = 1;
    fire(t, u, target, alive);
  }
  for (const t of g.army) if (t.hp <= 0) {
    const u = units[t.key];
    burst(t.x, .1 * u.size, t.side ? '#ff7ac8' : u.glow, 26); burst(t.x, .06, '#ffb020', 14);
    g.rings.push({x:t.x, up:.08, life:.45, color:'#ffd23f', size:90 * u.size});
    g.shake = Math.max(g.shake, .15); sfx('boom');
  }
  g.army = g.army.filter(t => t.hp > 0);
  if (g.hp[0] <= 0 || g.hp[1] <= 0) finish();
}
function effects(dt) {
  const g = game;
  g.shake = Math.max(0, g.shake - dt);
  for (const s of [...g.shots]) {
    s.t += dt;
    if (s.t >= s.dur) impact(s);
    else if (s.ammo === 'rocket' && !s.chain) { const p = s.t / s.dur, m = muzzle(s); puff('smoke', (m[0] + (px(s.to) - m[0]) * p * p) / W * 100, (m[1] + (floor(s.toLane) - 35 * scale() - m[1]) * p * p) / H, 6, .45, 0, -.02); }
  }
  g.shots = g.shots.filter(s => s.t < s.dur);
  for (const p of g.puffs) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; }
  g.puffs = g.puffs.filter(p => p.life > 0);
  for (const m of g.marks) m.life -= dt;
  g.marks = g.marks.filter(m => m.life > 0).slice(-25);
  for (const b of g.bits) { b.life -= dt; b.x += b.vx * dt; b.up += b.vy * dt; b.vy -= 1.1 * dt; if (b.up < 0) { b.up = 0; b.vy *= -.4; } }
  g.bits = g.bits.filter(b => b.life > 0);
  for (const w of g.words) { w.life -= dt; w.up += dt * 40; }
  g.words = g.words.filter(w => w.life > 0);
  for (const r of g.rings) r.life -= dt;
  g.rings = g.rings.filter(r => r.life > 0);
  for (const f of g.fx) f.age += dt;
  g.fx = g.fx.filter(f => f.age < f.dur);
  for (const side of [0, 1]) if (g.hp[side] < g.max[side] * .5 && Math.random() < dt * 14) burst(side ? 93 : 7, .2 + Math.random() * .2, Math.random() < .5 ? '#ff7a1f' : '#8a7f99', 2);
}
/* troops that marched into this battle come home, move into the captured city, or are gone */
function settle(won) {
  const g = game, alive = g.army.filter(t => !t.side && t.from !== undefined && t.hp > 0);
  for (const t of g.used) takeTroop(t.from, t.key);
  if (won) {
    for (const t of g.reserve) if (count(garrison(g.city)) < GARRISON && takeTroop(t.from, t.key)) addTroops(g.city, t.key, 1);
    for (const t of alive) addTroops(g.city, t.key, 1);
  } else for (const t of alive) addTroops(t.from, t.key, 1);
  g.used = []; g.reserve = [];
}
function raids(fought, won) {
  const notes = [], raid = save.raid;
  if (raid && held(raid.city)) {
    const name = cities[raid.city].name;
    if (raid.city === fought && won) { save.raid = null; notes.push(`You stopped the raid on ${name}.`); }
    else if (raid.city !== fought) {
      save.raid = null;
      if (defense(raid.city) >= raid.power) {
        const loot = 30 + cities[raid.city].d * 8, first = Object.keys(garrison(raid.city))[0];
        save.coins += loot; if (first) takeTroop(raid.city, first);
        notes.push(`${name} held off a raid! +${loot} coins.`);
      } else { delete save.won[raid.city]; delete save.troops[raid.city]; notes.push(`<b style="color:#ff8a9a">The rival took back ${name}.</b>`); }
    }
  } else save.raid = null;
  save.battles++;
  if (!save.raid && save.battles % 2 === 0 && empire() >= 3) {
    const edge = cities.map((c, i) => i).filter(i => i && i !== CAPITAL && held(i) && nextTo(i).some(j => !held(j)));
    if (edge.length) {
      const city = edge[Math.floor(Math.random() * edge.length)];
      save.raid = {city, power:50 + cities[city].d * 16};
      notes.push(`<b style="color:#ffb86a">Warning: a raid is heading to ${cities[city].name} (power ${save.raid.power}). Send troops before your next battle ends!</b>`);
    }
  }
  return notes;
}
function finish() {
  const g = game, won = g.hp[1] <= 0 && g.hp[0] > 0, city = g.city, d = g.d;
  g.over = true;
  const first = won && !held(city), prize = won ? (first ? 70 + d * 22 : 25 + d * 6) : 30 + d * 8;
  const gift = first && cities[city].gift;
  save.coins += prize;
  if (won) save.won[city] = 1;
  settle(won);
  const notes = raids(city, won);
  persist(); wallet(); refresh();
  sfx(won ? 'win' : 'lose');
  if (save.raid) setTimeout(() => sfx('alarm'), 900);
  const capital = first && city === CAPITAL;
  const leave = name => () => { game = null; picked = won ? city : null; show(name); };
  ask(!won ? 'Base destroyed' : capital ? 'Capital taken!' : first ? 'City captured!' : 'Victory!',
    `<p class="prize">${icon('coin')} +${prize}</p>${first ? `<p>Your empire is now <b>${empire()}</b> ${empire() === 1 ? 'city' : 'cities'}.</p>` : ''}
     ${gift ? `<p>New ability: <b style="color:${abilities[gift].color}">${abilityIcon(gift)} ${abilities[gift].name}</b></p>` : ''}
     ${won ? '' : `<p><b>${tip(city)}.</b></p><p>Press Reactor early for faster energy, upgrade your army, then try again.</p>`}${notes.map(n => `<p>${n}</p>`).join('')}`,
    [capital && save.evo < MAX_EVO ? ['Evolve', 'gold', leave('evolve')] : ['World map', 'gold', leave('map')],
      ['Army', 'lime', leave('army')], ...(won ? [] : [['Try again', 'pink', () => startBattle(city)]])]);
}
function refresh() {
  const g = game;
  if (!g) return;
  const live = !g.paused && !g.over;
  const set = (el, html) => { if (el && el.dataset.html !== html) el.innerHTML = el.dataset.html = html; };
  set($('energy'), String(Math.floor(g.energy)));
  set($('rate'), `+${rates[g.tier] + save.reactor + save.evo}/s`);
  for (const k of team()) { const b = $('send-' + k); if (b) b.disabled = !live || g.energy < units[k].cost; }
  for (const k in g.cool) {
    const b = $('cast-' + k), left = Math.ceil(g.cool[k]);
    set(b, `${abilityIcon(k)}<span>${left ? left + 's' : abilities[k].name}</span>`);
    if (b) b.disabled = !live || left > 0;
  }
  const troop = $('reserve');
  if (troop) { set(troop, `${icon('march')}<span>Troops ${g.reserve.length}</span>`); troop.disabled = !live || !g.reserve.length; }
  const price = upPrices[g.tier], up = $('upgrade');
  set(up, `${icon('reactor')}<span>${price ? `Reactor ⚡${price}` : 'Maxed'}</span>`);
  if (up) up.disabled = !live || !price || g.energy < price;
  set($('pause'), icon(g.paused ? 'resume' : 'pause'));
  $('pause').disabled = g.over;
}
function pause(on) {
  if (!game || game.over) return;
  game.paused = on === undefined ? !game.paused : on;
  refresh();
}

/* ---------- battle drawing ---------- */
function resize() {
  W = canvas.clientWidth || W; H = canvas.clientHeight || H;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * ratio; canvas.height = H * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
function bar(x, y, w, h, part, color) {
  box(ctx, x - w / 2 - 1, y - 1, w + 2, h + 2, h / 2 + 1, '#0b0620', 2);
  if (part > 0) box(ctx, x - w / 2, y, Math.max(h, w * part), h, h / 2, color, 0);
}
function label(text, x, y, color) {
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.textAlign = 'center';
  ctx.strokeText(text, x, y); ctx.fillStyle = color; ctx.fillText(text, x, y);
}
const unitSize = t => units[t.key].size * (.9 + t.lane * .16) * Math.max(.74, 1 - Math.max(0, game.army.filter(o => o.side === t.side).length - 4) * .045);
function muzzle(shot) {
  const s = scale() * shot.size, [mx, my] = MUZZLE[shot.key];
  return [px(shot.from + (shot.fromLane - .5) * 7) + (shot.side ? -1 : 1) * mx * s, floor(shot.fromLane) + my * s];
}
function drawShot(shot) {
  const s = scale(), p = Math.min(1, shot.t / shot.dur);
  if (shot.sky) { zigzag(px(shot.to) + 40, 0, px(shot.to), floor(shot.toLane) - 40 * s, '#b06bff', 44); glow(ctx, px(shot.to), floor(shot.toLane) - 40 * s, 80 * s, '#d8b0ff', 1); return; }
  if (shot.heal) { stroke(ctx, [[px(shot.from), floor(shot.fromLane) - 70 * s], [px(shot.to), floor(shot.toLane) - 45 * s]], '#7dffa8aa', 6); return; }
  const ammo = shot.gun ? 'bullet' : shot.ammo;
  const [x0, y0] = shot.gun ? [shot.side ? W - 80 * s : 80 * s, H * .815 - 100 * s] : shot.chain ? [px(shot.from), floor(shot.fromLane) - 40 * s] : muzzle(shot);
  const x1 = px(shot.to), y1 = floor(shot.toLane) - (shot.air ? 80 : 35) * s + (shot.spread || 0) * 16 * s;
  if (ammo === 'zap') { zigzag(x0, y0, x1, y1, units[shot.key].glow, 22 * s); glow(ctx, x1, y1, 30 * s, units[shot.key].glow, 1); return; }
  const angle = Math.atan2(y1 - y0, x1 - x0), flash = 1 - shot.t / .07;
  if (flash > 0 && !shot.chain && ammo !== 'bomb' && ammo !== 'spear') {
    const big = ammo === 'bullet' ? .55 : 1.25;
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(ammo === 'shell' ? Math.atan2(y1 - y0 - H * .18, x1 - x0) : angle); ctx.scale(s * big, s * big);
    glow(ctx, 8, 0, 30, '#ffb43a', flash);
    path(ctx, [[0, -5], [14, -7], [34 * flash + 8, 0], [14, 7], [0, 5]], '#ffe08a', 0);
    path(ctx, [[0, -2.5], [20 * flash + 6, 0], [0, 2.5]], '#ffffff', 0);
    ctx.restore();
  }
  if (flash > .5 && ammo === 'shell' && !shot.smoked) { shot.smoked = true; for (let i = 0; i < 3; i++) puff('smoke', x0 / W * 100 + (shot.side ? -i : i), y0 / H, 8 + i * 4, .5 + i * .15, shot.side ? -5 : 5, -.04); }
  /* each round flies its own way: flat bullets, lobbed shells, falling bombs, rockets that pick up speed */
  const lift = ammo === 'shell' ? H * (shot.key === 'thumper' ? .2 : .09) : ammo === 'spear' ? H * .05 : ammo === 'flame' ? H * .03 : 0;
  const along = q => {
    const e = ammo === 'rocket' ? q * q : q;
    return [x0 + (x1 - x0) * e, y0 + (y1 - y0) * (ammo === 'bomb' ? q * q : e) - Math.sin(e * Math.PI) * lift];
  };
  const [x, y] = along(p), [bx, by] = along(Math.max(0, p - .05)), [ax, ay] = along(Math.min(1, p + .05));
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(ay - by, ax - bx)); ctx.scale(s, s);
  if (ammo === 'flame') for (let i = 0; i < 6; i++) glow(ctx, -i * 11, Math.sin(clock * 40 + i * 2) * i, 18 - i * 2, i < 2 ? '#fff0a0' : i < 4 ? '#ff9a20' : '#d0401c', 1 - i * .12);
  else projectile(ctx, ammo === 'bullet' ? 'tracer' : ammo, shot.side ? '#ff8ab8' : '#ffd86a', clock + shot.to);
  ctx.restore();
}
function drawPuffs() {
  const s = scale();
  for (const p of game.puffs) {
    const k = p.life / p.max, x = px(p.x), y = p.y * H;
    if (p.kind === 'fire') { const r = p.r * s * (1.5 - k * .8); glow(ctx, x, y, r * 1.8, '#ff7a1a', k); disc(ctx, x, y, r * k, '#ffd23f', 0); disc(ctx, x, y, r * k * .5, '#ffffff', 0); }
    else { ctx.globalAlpha = k * .55; disc(ctx, x, y, p.r * s * (2 - k), '#5d5866', 0); ctx.globalAlpha = 1; }
  }
}
function drawUnit(t) {
  const g = game, u = units[t.key], s = scale() * unitSize(t), face = t.side ? -1 : 1;
  const x = px(t.x + (t.lane - .5) * 7), y = floor(t.lane), grow = Math.min(1, .35 + t.age * 3);
  disc(ctx, x, y, 44 * s, '#00000055', 0, 9 * s);
  disc(ctx, x, y, 46 * s, null, 0, 9 * s); ctx.lineWidth = 1.5; ctx.strokeStyle = t.side ? '#ff5aa8' : '#5ff2ff'; ctx.stroke();
  const frozen = t.side && g.freeze > 0;
  ctx.save(); ctx.translate(x - face * t.kick * 4 * s, y); ctx.scale(face * s * grow, s * grow);
  if (tierOf(t.key) && !t.side) glow(ctx, 0, -48, 80, palette(t.key).glow, .35);
  rigs[t.key](ctx, {dist:t.dist, time:frozen ? t.lane * 9 : clock + t.lane * 9, moving:t.moving && !frozen, kick:t.kick, tier:t.side ? 0 : tierOf(t.key)}, palette(t.key, t.side));
  ctx.restore();
  if (t.flash > 0) glow(ctx, x, y - 50 * s, 55 * s, '#ffffff', .85);
  if (frozen) { glow(ctx, x, y - 45 * s, 70 * s, '#bfe8ff', .55); box(ctx, x - 44 * s, y - 96 * s, 88 * s, 98 * s, 10, '#cdefff55', 2); }
  if (t.hp < t.max) bar(x, y - (u.fly ? 135 : 118) * s, Math.max(26, 54 * s), 5, t.hp / t.max, t.side ? '#ff4f8e' : '#6dff7a');
}
function drawFx(f) {
  const p = f.age / f.dur, a = 1 - p;
  if (f.type === 'heal') for (let i = 0; i < 40; i++) { const x = (i * 97) % (W * .7), y = ((i * 53 + f.age * 420) % H); stroke(ctx, [[x - 6, y], [x + 6, y]], '#7dffa8', 4); stroke(ctx, [[x, y - 6], [x, y + 6]], '#7dffa8', 4); }
  if (f.type === 'fire') { ctx.fillStyle = `rgba(255,120,20,${a * .35})`; ctx.fillRect(0, 0, W, H); }
  if (f.type === 'wave') { const x = p * (W + 200) - 100; path(ctx, [[x - 160, H], [x - 80, H * .6], [x, H * .42], [x + 45, H * .5], [x + 10, H * .53], [x + 30, H * .7], [x + 70, H]], '#4fc8ffbb', 4); for (let i = 0; i < 14; i++) disc(ctx, x + 30 - (i * 17) % 90, H * .45 + (i * 29) % 90, 3 + i % 4 * 2, '#fff', 0); }
  if (f.type === 'rage' || f.type === 'energy') for (let i = 0; i < 16; i++) glow(ctx, (i + .5) * W / 16, H * (.95 - p * .7 - (i % 3) * .06), 18, f.type === 'rage' ? '#ff9a2a' : '#ffe95a', a);
  if (f.type === 'meteor') for (let i = 0; i < 18; i++) { const q = p * 1.6 - (i % 6) * .1; if (q < 0 || q > 1) continue; const x = W * (.35 + (i * 37 % 60) / 100) - (1 - q) * H * .4, y = q * H * .85; stroke(ctx, [[x - H * .1, y - H * .16], [x, y]], '#ff8a1f', 7); disc(ctx, x, y, 11, '#8a4a3a'); glow(ctx, x, y, 34, '#ffd23f', .8); }
  if (f.type === 'shield') { const r = W * .2; ctx.beginPath(); ctx.ellipse(W * .08, H * .9, r, H * .7, 0, Math.PI, 0); ctx.fillStyle = '#7fe0ff33'; ctx.fill(); ctx.strokeStyle = `rgba(190,245,255,${.5 + .4 * Math.sin(f.age * 8)})`; ctx.lineWidth = 4; ctx.stroke(); }
  if (f.type === 'freeze') { ctx.fillStyle = '#bfe8ff22'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 24; i++) { const x = (i * 131) % W, y = (i * 61 + f.age * 40) % H; for (let k = 0; k < 3; k++) { const g2 = k * Math.PI / 3; stroke(ctx, [[x - Math.cos(g2) * 7, y - Math.sin(g2) * 7], [x + Math.cos(g2) * 7, y + Math.sin(g2) * 7]], '#ffffffcc', 2); } } }
  if (f.type === 'emp') { ctx.lineWidth = 12 * a; ctx.strokeStyle = '#ff7ad9'; ctx.beginPath(); ctx.arc(W * .1, H * .8, p * W * 1.2, 0, TAU); ctx.stroke(); }
}
function zigzag(x0, y0, x1, y1, color, spread) {
  const pts = [[x0, y0]];
  for (let i = 1; i < 7; i++) pts.push([x0 + (x1 - x0) * i / 7 + (Math.random() - .5) * spread, y0 + (y1 - y0) * i / 7 + (Math.random() - .5) * spread]);
  pts.push([x1, y1]);
  stroke(ctx, pts, color, 9); stroke(ctx, pts, '#ffffff', 3);
}
function draw() {
  const g = game, s = scale();
  ctx.save();
  if (g.shake > 0 && !calm) { ctx.translate((Math.random() - .5) * g.shake * 14, (Math.random() - .5) * g.shake * 10); ctx.scale(1.01, 1.01); }
  backdrop(ctx, W, H, cities[g.city].theme, calm ? 1 : clock);
  for (const side of [0, 1]) {
    ctx.save(); ctx.translate(side ? W - 14 * s : 14 * s, H * .815); ctx.scale(s, s); fortress(ctx, side, 1 - g.hp[side] / g.max[side], clock); ctx.restore();
  }
  for (const m of g.marks) { ctx.globalAlpha = Math.min(.45, m.life / 6); disc(ctx, px(m.x), m.y * H, m.r * s, '#120c10', 0, m.r * s * .28); ctx.globalAlpha = 1; }
  for (const t of [...g.army].sort((a, b) => a.lane - b.lane)) drawUnit(t);
  for (const r of g.rings) {
    const p = 1 - r.life / .5;
    ctx.globalAlpha = Math.max(0, Math.min(1, r.life * 3)); ctx.strokeStyle = r.color; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(px(r.x), H * .88 - r.up * H, r.size * s * (.2 + p), r.size * s * (.2 + p) * .42, 0, 0, TAU); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  for (const shot of g.shots) drawShot(shot);
  drawPuffs();
  for (const b of g.bits) {
    const x = px(b.x), y = H * .9 - b.up * H, r = b.r * s * Math.min(1, b.life * 2.5);
    if (b.chunk) { ctx.save(); ctx.translate(x, y); ctx.rotate(b.life * 14); box(ctx, -r, -r, r * 2, r * 2, 1.5, b.color, 1.5); ctx.restore(); }
    else disc(ctx, x, y, r, b.color, 0);
  }
  for (const f of g.fx) drawFx(f);
  ctx.font = `900 ${Math.max(13, 17 * s)}px "Arial Black",system-ui,sans-serif`;
  for (const w of g.words) { ctx.globalAlpha = Math.min(1, w.life * 2); label(w.text, px(w.x), H * .815 - w.up * s, w.color); }
  ctx.globalAlpha = 1;
  ctx.restore();
  const bw = Math.min(W * .36, 250);
  ctx.font = '900 12px "Arial Black",system-ui,sans-serif';
  [[bw / 2 + 10, '#4ff0ff', 'YOU'], [W - bw / 2 - 10, '#ff5ab0', 'RIVAL']].forEach(([x, color, name], i) => {
    bar(x, 22, bw, 11, g.hp[i] / g.max[i], color);
    label(`${name} ${Math.ceil(g.hp[i])}`, x, 16, '#fff');
  });
  label(tip(g.city), W / 2, 56, '#ffe9a0');
  if (g.wave < 5 && !g.over) label(`SQUAD INCOMING ${Math.ceil(g.wave)}`, W / 2, 78, Math.floor(clock * 4) % 2 ? '#ff5a6a' : '#ffffff');
}

/* ---------- menu background and main loop ---------- */
const sky = $('sky'), skyCtx = sky.getContext('2d');
let SW = 0, SH = 0;
function sizeSky() { SW = sky.width = sky.clientWidth; SH = sky.height = sky.clientHeight; }
function frame(now) {
  requestAnimationFrame(frame); /* first, so one bad frame cannot freeze the game */
  const dt = Math.max(0, Math.min((now - last) / 1000, .1));
  last = now;
  if (screen === 'battle' && game) {
    if (!game.paused) {
      clock += dt;
      if (!game.over) step(dt);
      effects(dt);
      refresh();
    }
    draw();
  } else {
    clock += dt;
    if (SW && SH) backdrop(skyCtx, SW, SH, screen === 'evolve' ? 'crystal' : screen === 'army' ? 'neon' : 'home', calm ? 1 : clock);
    if (screen === 'map') drawMapLive(clock, dt);
  }
}

/* ---------- wiring ---------- */
for (const el of document.querySelectorAll('[data-icon]')) el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon));
for (const b of document.querySelectorAll('[data-go]')) b.onclick = () => { sfx('click'); go(b.dataset.go); };
for (const b of document.querySelectorAll('[data-tab]')) b.onclick = () => { armyTab = b.dataset.tab; sfx('click'); drawArmy(); };
$('mute').onclick = $('mute2').onclick = () => { save.mute = !save.mute; persist(); wallet(); sfx('click'); };
$('pause').onclick = () => pause();
$('retreat').onclick = () => go('map');
document.addEventListener('keydown', e => {
  if (screen !== 'battle' || !$('dialog').hidden || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase(), squad = team(), powers = equipped();
  if (squad[k - 1]) deploy(squad[k - 1]);
  else if ('qwe'.includes(k) && powers['qwe'.indexOf(k)]) cast(powers['qwe'.indexOf(k)]);
  else if (k === 't') callTroop();
  else if (k === 'u') upgrade();
  else if (k === 'p') pause();
});
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });
window.addEventListener('resize', () => { sizeSky(); if (screen === 'battle') resize(); if (screen === 'map') drawMapScreen(); });
sizeSky();
show('home');
requestAnimationFrame(frame);
