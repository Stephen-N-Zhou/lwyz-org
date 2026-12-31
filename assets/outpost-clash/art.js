'use strict';
/* All artwork is drawn here as 2D vector shapes. Robots stand on (0,0), face right and are about 100 tall. */
const TAU = Math.PI * 2;
const INK = '#171433';

function seeded(n) { return () => (n = (n * 16807) % 2147483647) / 2147483647; }
function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16), to = amount > 0 ? 255 : 0, a = Math.abs(amount);
  const mix = v => Math.round(v + (to - v) * a);
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => mix(v).toString(16).padStart(2, '0')).join('');
}
function path(c, points, fill, line = 3) {
  c.beginPath();
  points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (line) { c.lineWidth = line; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke(); }
}
function box(c, x, y, w, h, r, fill, line = 3) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  c.fillStyle = fill; c.fill();
  if (line) { c.lineWidth = line; c.strokeStyle = INK; c.stroke(); }
}
function disc(c, x, y, r, fill, line = 3, ry = r) {
  c.beginPath(); c.ellipse(x, y, Math.max(0, r), Math.max(0, ry), 0, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (line) { c.lineWidth = line; c.strokeStyle = INK; c.stroke(); }
}
function stroke(c, points, color, width) {
  c.beginPath(); points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke();
}
function glow(c, x, y, r, color, alpha) {
  if (!(r > 0) || alpha <= 0) return;
  if (color.length === 4) color = color.replace(/[0-9a-f]/gi, '$&$&'); /* #fff -> #ffffff */
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, color + '00');
  const before = c.globalAlpha;
  c.globalAlpha = before * Math.min(1, alpha); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = before;
}
/* an armor plate: metal gradient, hard highlight edge, shaded belly and a panel seam */
function panel(c, x, y, w, h, r, color) {
  r = Math.min(r, 7);
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, shade(color, .34)); g.addColorStop(.18, color); g.addColorStop(.7, shade(color, -.18)); g.addColorStop(1, shade(color, -.45));
  box(c, x, y, w, h, r, g, 2.6);
  stroke(c, [[x + r, y + 2.5], [x + w - r, y + 2.5]], '#ffffff55', 1.4);
  if (w > 26 && h > 18) { stroke(c, [[x + w * .62, y + 3], [x + w * .56, y + h - 3]], '#00000055', 1.3); stroke(c, [[x + 4, y + h * .68], [x + w * .3, y + h * .68]], '#00000055', 1.3); }
}
function bolt(c, x, y) { disc(c, x, y, 1.8, '#e9efff', 1.2); }
function lamp(c, x, y, r, color) { glow(c, x, y, r * 3, color, .7); disc(c, x, y, r, color, 2); disc(c, x - r * .3, y - r * .3, r * .3, '#fff', 0); }

/* ---------- moving parts ---------- */
/* A foot stays planted while the body passes over it, then swings forward, so walking never slides. */
function footfall(cycle, stride, lift) {
  const p = ((cycle % 1) + 1) % 1;
  return p < .5 ? [stride / 2 - p * 2 * stride, 0] : [-stride / 2 + (p - .5) * 2 * stride, -Math.sin((p - .5) * TAU) * lift];
}
function leg(c, hipX, hipY, footX, footY, a, b, bend, color, width) {
  let dx = footX - hipX, dy = footY - hipY, d = Math.hypot(dx, dy);
  d = Math.min(d, a + b - .1);
  const aim = Math.atan2(dy, dx), open = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  const kx = hipX + Math.cos(aim + open * bend) * a, ky = hipY + Math.sin(aim + open * bend) * a;
  for (const [w, col] of [[width + 5, INK], [width, color]]) stroke(c, [[hipX, hipY], [kx, ky], [footX, footY - 4]], col, w);
  disc(c, kx, ky, width * .55, '#c9d3ea', 2.5);
  box(c, footX - width * .7, footY - 7, width * 1.9, 8, 4, shade(color, -.3), 2.5);
}
function wheel(c, x, y, r, turn, rim) {
  disc(c, x, y, r, '#2b2947');
  for (let i = 0; i < 10; i++) {
    const a = turn + i / 10 * TAU;
    stroke(c, [[x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78], [x + Math.cos(a) * r, y + Math.sin(a) * r]], '#55527a', 3);
  }
  disc(c, x, y, r * .58, rim, 2.5);
  for (let i = 0; i < 4; i++) {
    const a = turn + i / 4 * TAU;
    stroke(c, [[x, y], [x + Math.cos(a) * r * .5, y + Math.sin(a) * r * .5]], INK, 3);
  }
  disc(c, x, y, r * .18, '#e9efff', 2);
}
function treads(c, x0, x1, r, dist, color) {
  const cy = -r - 2, straight = x1 - x0, around = 2 * straight + TAU * r;
  c.beginPath(); c.arc(x0, cy, r, Math.PI / 2, Math.PI * 1.5); c.arc(x1, cy, r, -Math.PI / 2, Math.PI / 2); c.closePath();
  c.fillStyle = '#35325a'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  const n = 4;
  for (let i = 0; i < n; i++) wheel(c, x0 + straight * i / (n - 1), cy, r * (i % (n - 1) ? .55 : .7), dist / (r * .7), color);
  const links = Math.round(around / 11);
  for (let i = 0; i < links; i++) {
    /* the belt runs: forward along the top, backward along the ground */
    let s = ((i * around / links + dist) % around + around) % around, x, y, a;
    if (s < straight) { x = x0 + s; y = cy - r; a = 0; }
    else if ((s -= straight) < Math.PI * r) { a = s / r; x = x1 + Math.sin(a) * r; y = cy - Math.cos(a) * r; }
    else if ((s -= Math.PI * r) < straight) { x = x1 - s; y = cy + r; a = Math.PI; }
    else { a = Math.PI + (s - straight) / r; x = x0 + Math.sin(a) * r; y = cy - Math.cos(a) * r; }
    c.save(); c.translate(x, y); c.rotate(a); box(c, -4.5, -4, 9, 8, 2, '#77739c', 2); c.restore();
  }
}
function barrel(c, x, y, len, wide, angle, kick, color, light) {
  c.save(); c.translate(x, y); c.rotate(angle); c.translate(-kick * 9, 0);
  panel(c, 0, -wide / 2, len, wide, 4, '#6a6795');
  box(c, len * .3, -wide / 2 - 2, len * .16, wide + 4, 3, color, 2.5);
  box(c, len - 10, -wide / 2 - 3, 12, wide + 6, 3, color);
  stroke(c, [[len * .52, 0], [len * .8, 0]], light, 3);
  if (kick > .5) { glow(c, len + 12, 0, wide * 2.4, '#ffe27a', 1); path(c, [[len + 3, -wide * .6], [len + 26, -2], [len + 14, 0], [len + 30, 3], [len + 3, wide * .6]], '#fff2a0', 2); }
  c.restore();
}
function visor(c, x, y, color) {
  path(c, [[x - 18, y - 8], [x + 17, y - 6], [x + 14, y + 5], [x - 15, y + 4]], '#10101c', 2.2);
  stroke(c, [[x - 10, y - 2], [x + 11, y - 1]], color, 3.4); glow(c, x + 4, y - 1, 14, color, .8);
}
/* the little Bulwark-style operator who runs every machine; (x, y) is where it sits */
function crew(c, x, y, size, p, time) {
  const armor = p.crew || '#b8902f', nod = Math.sin(time * 2.2) * .6;
  c.save(); c.translate(x, y); c.scale(size, size);
  stroke(c, [[-4, -4], [2, 1], [3, 8]], INK, 7); stroke(c, [[-4, -4], [2, 1], [3, 8]], '#55566e', 3.5);
  panel(c, -11, -22, 19, 20, 5, armor);
  box(c, -15, -19, 6, 12, 2, '#4a4c66', 2);
  panel(c, -8, -35 + nod, 16, 13, 5, armor); stroke(c, [[-2, -29 + nod], [8, -29 + nod]], p.glow, 2.8);
  stroke(c, [[0, -17], [10, -12], [17, -15]], INK, 7); stroke(c, [[0, -17], [10, -12], [17, -15]], '#8b8da8', 3.4);
  path(c, [[-6, -21], [5, -19], [4, -8], [-1, -3], [-6, -9]], '#3f6fb0', 2);
  c.restore();
}
function antenna(c, x, y, len, sway, color) {
  stroke(c, [[x, y], [x + sway, y - len]], INK, 4); lamp(c, x + sway, y - len - 2, 3.5, color);
}

/* ---------- the robots ---------- */
/* s: {dist, time, moving, kick, tier}   p: {main, trim, glow, crew} */
const rigs = {
  spring(c, s, p) {
    const bob = s.moving ? Math.sin(s.dist / 36 * TAU * 2) * 1.2 : 0;
    const gait = (off, x, col) => { const [fx, fy] = footfall(s.dist / 36 + off, s.moving ? 18 : 0, 9); leg(c, x, -38 + bob, x + fx + 3, fy, 21, 22, 1, col, 7); };
    gait(.5, -18, shade(p.main, -.45)); gait(0, 20, shade(p.main, -.45));
    crew(c, -8, -56 + bob, .9, p, s.time);
    path(c, [[-40, -52 + bob], [-28, -64 + bob], [24, -62 + bob], [34, -48 + bob], [18, -34 + bob], [-30, -36 + bob]], p.main, 2.6);
    stroke(c, [[-24, -52 + bob], [16, -51 + bob]], p.trim, 4);
    gait(0, -15, p.main); gait(.5, 17, p.main);
    path(c, [[22, -68 + bob], [36, -80 + bob], [62, -68 + bob], [58, -56 + bob], [30, -52 + bob]], p.main, 2.6);
    stroke(c, [[40, -69 + bob], [56, -65 + bob]], p.glow, 3.5);
    path(c, [[34, -78 + bob], [30, -96 - s.tier * 3 + bob], [44, -76 + bob]], p.trim, 2);
    stroke(c, [[-38, -54 + bob], [-52, -64 + bob], [-60, -58 + bob]], INK, 7); stroke(c, [[-38, -54 + bob], [-52, -64 + bob], [-60, -58 + bob]], '#8b8da8', 3);
    barrel(c, 26, -48 + bob, 30, 7, .05, s.kick, p.trim, p.glow);
  },
  roller(c, s, p) {
    const shake = s.moving ? Math.sin(s.dist * .5) * .6 : 0;
    treads(c, -46, 44, 17, s.dist, p.trim);
    c.translate(0, shake);
    path(c, [[-58, -34], [-48, -54], [38, -54], [62, -40], [54, -34]], p.main);
    stroke(c, [[-46, -51], [38, -51]], '#ffffff44', 1.6);
    for (let x = -46; x < 40; x += 14) bolt(c, x, -39);
    crew(c, -30, -62, .95, p, s.time);
    path(c, [[-24, -54], [-16, -76], [22, -76], [36, -54]], p.main);
    path(c, [[-12, -73], [2, -73], [8, -58], [-16, -58]], shade(p.main, -.3), 2);
    stroke(c, [[10, -72], [24, -60]], p.trim, 4);
    barrel(c, 18, -66, 66, 11, -.03, s.kick, p.trim, p.glow);
    if (s.tier > 1) barrel(c, 16, -52, 42, 7, 0, s.kick, p.trim, p.glow);
    box(c, -6, -85, 18, 10, 3, '#55566e'); lamp(c, 9, -80, 2.6, p.glow);
    antenna(c, -18, -76, 26, Math.sin(s.time * 3) * 2 - (s.moving ? 4 : 0), p.glow);
    if (s.tier > 0) for (const x of [-42, 30]) path(c, [[x, -54], [x + 6, -66], [x + 12, -54]], p.trim, 2);
  },
  spark(c, s, p) {
    c.translate(0, -28 + Math.sin(s.time * 4) * 2.5); c.rotate(s.moving ? .08 : 0);
    glow(c, -6, 4, 34, p.glow, .55);
    for (const x of [-26, 6]) { box(c, x - 8, -2, 16, 9, 3, '#4a4c66'); path(c, [[x - 5, 7], [x + 5, 7], [x, 17 + Math.sin(s.time * 40 + x) * 4]], p.glow, 0); }
    path(c, [[-34, -34], [-58, -58 - s.tier * 3], [-42, -28]], p.main);
    crew(c, -10, -36, .85, p, s.time);
    path(c, [[-52, -26], [-30, -40], [24, -38], [60, -22], [26, -4], [-32, -6]], p.main);
    stroke(c, [[-28, -37], [22, -35], [50, -23]], '#ffffff55', 1.8);
    path(c, [[-4, -40], [14, -48], [30, -36]], '#8fe4f0', 2);
    stroke(c, [[-40, -20], [34, -18]], p.trim, 5);
    for (let i = 0; i < 4; i++) lamp(c, -30 + i * 16, -13, 2, (i + Math.floor(s.time * 6)) % 2 ? p.glow : '#fff');
    path(c, [[-30, -16], [-52, 0], [-20, -8]], shade(p.main, -.3));
    disc(c, 60, -22, 8, '#4a4c66'); lamp(c, 63, -22, 3.5 + s.kick * 4, p.glow);
    if (s.tier > 1) barrel(c, -8, -6, 40, 6, .1, s.kick, p.trim, p.glow);
  },
  thumper(c, s, p) {
    for (const x of [-38, -4, 30]) wheel(c, x, -17, 17, s.dist / 17, p.trim);
    path(c, [[-58, -28], [-50, -46], [44, -46], [58, -28]], p.main);
    stroke(c, [[-48, -43], [42, -43]], '#ffffff44', 1.6);
    stroke(c, [[46, -30], [62, -4]], INK, 9); stroke(c, [[46, -30], [62, -4]], '#8b8da8', 4);
    lamp(c, 50, -35, 2.6, '#ffe27a');
    for (let i = 0; i < 3; i++) { box(c, -54 + i * 9, -62, 7, 17, 3, '#c8a040', 2); disc(c, -50.5 + i * 9, -62, 3.5, '#8b8da8', 1.5); }
    crew(c, -24, -52, 1, p, s.time);
    stroke(c, [[10, -46], [-2, -66]], INK, 12); stroke(c, [[10, -46], [-2, -66]], '#b89040', 5);
    c.save(); c.translate(-4, -66); c.rotate(-.36);
    panel(c, -12, -13, 40, 27, 6, p.main);
    barrel(c, 26, 0, 68 + s.tier * 4, 15, 0, s.kick, p.trim, p.glow);
    box(c, 40, -11, 8, 22, 2, '#4a4c66');
    if (s.tier > 1) barrel(c, 24, -16, 46, 8, 0, s.kick, p.trim, p.glow);
    c.restore();
    antenna(c, -46, -58, 30 + s.tier * 3, Math.sin(s.time * 3) * 2, p.glow);
  },
  spear(c, s, p) {
    for (const x of [-30, 28]) wheel(c, x, -18, 18, s.dist / 18, p.main);
    crew(c, -36, -42, 1, p, s.time);
    path(c, [[-34, -26], [-22, -44], [26, -44], [40, -26]], p.main);
    stroke(c, [[0, -44], [6, -60]], INK, 12); stroke(c, [[0, -44], [6, -60]], '#8b8da8', 5);
    c.save(); c.translate(4, -62); c.rotate(-.08);
    panel(c, -36, -5, 84, 10, 3, '#6b5a48');
    const draw = s.kick > .35 ? 24 : -18;
    for (const d of [-1, 1]) { stroke(c, [[30, 0], [36, d * 20], [24, d * 30]], INK, 9); stroke(c, [[30, 0], [36, d * 20], [24, d * 30]], p.trim, 4.5); }
    stroke(c, [[24, -30], [draw, 0], [24, 30]], '#e8e2c8', 2);
    if (s.kick < .35) { stroke(c, [[-18, -5], [66, -5]], INK, 6); stroke(c, [[-18, -5], [66, -5]], '#b98a54', 3); path(c, [[64, -11], [88, -5], [64, 1], [69, -5]], '#d7def0', 2); path(c, [[-18, -5], [-28, -12], [-12, -5], [-28, 2]], p.trim, 1.6); }
    c.restore();
    disc(c, -18, -40, 9, '#55566e'); stroke(c, [[-18, -40], [-18 + Math.cos(s.kick * 9) * 9, -40 + Math.sin(s.kick * 9) * 9]], '#d7def0', 3);
    if (s.tier > 0) path(c, [[-34, -44], [-30, -64], [-22, -44]], p.trim, 2);
  },
  gunner(c, s, p) {
    treads(c, -30, 30, 14, s.dist, p.trim);
    crew(c, -30, -44, 1.05, p, s.time);
    panel(c, -26, -46, 48, 16, 4, p.main);
    stroke(c, [[-2, -46], [2, -62]], INK, 11); stroke(c, [[-2, -46], [2, -62]], '#8b8da8', 5);
    c.save(); c.translate(-s.kick * 2 * Math.abs(Math.sin(s.time * 60)), 0);
    panel(c, -18, -72, 34, 20, 5, '#55566e');
    const spin = s.time * (s.kick > 0 ? 34 : 2);
    for (let i = 0; i < 4; i++) { const y = -62 + Math.sin(spin + i * TAU / 4) * 6; box(c, 14, y - 2.2, 50 + s.tier * 3, 4.4, 1.5, '#8b8da8', 1.6); }
    for (const x of [28, 52]) box(c, x, -71, 5, 18, 2, '#4a4c66', 2);
    if (s.kick > .3) { const f = 10 + Math.sin(s.time * 90) * 6; glow(c, 70, -62, 24, '#ffd86a', 1); path(c, [[66, -67], [68 + f * 1.6, -63], [72, -62], [68 + f, -58], [66, -57]], '#fff2a0', 1.5); }
    c.restore();
    for (let i = 0; i < 7; i++) box(c, -20 + i * 3.4, -52 + Math.sin(i * .7 + (s.kick > 0 ? s.time * 30 : 0)) * 2 + i * .5, 2.6, 9, 1, '#d8a94a', 1);
    box(c, -36, -46, 16, 14, 3, '#4f5a3a');
    path(c, [[8, -78], [16, -76], [19, -48], [10, -44]], p.main, 2.4);
  },
  hopper(c, s, p) {
    const t = (s.dist / 90) % 1, air = s.moving ? Math.sin(Math.max(0, (t - .28) / .72) * Math.PI) : 0;
    const crouch = s.moving && t < .28 ? Math.sin(t / .28 * Math.PI) * 12 : 0;
    const y = -air * 38 + crouch;
    const limb = (dx, col) => {
      const hip = [-6 + dx, -48 + y], knee = [-30 + dx + air * 10, -32 + y * .5 + air * 4], ankle = [-12 + dx - air * 16, -16 - air * 26], toe = [2 + dx - air * 20, -3 - air * 22];
      for (const [w, color] of [[13, INK], [8, col]]) stroke(c, [hip, knee, ankle], color, w);
      stroke(c, [ankle, toe], INK, 11); stroke(c, [ankle, toe], '#8b8da8', 6);
      path(c, [[toe[0] - 7, toe[1] + 3], [toe[0] + 13, toe[1] + 3], [toe[0] + 4, toe[1] - 5]], '#4a4c66', 2);
      disc(c, knee[0], knee[1], 5.5, '#c3c9dc', 2);
    };
    limb(10, shade(p.main, -.45));
    crew(c, -12, -62 + y, .9, p, s.time);
    path(c, [[-34, -58 + y], [-18, -70 + y], [20, -68 + y], [44, -54 + y], [30, -40 + y], [-20, -38 + y]], p.main);
    stroke(c, [[-18, -67 + y], [18, -65 + y], [38, -54 + y]], '#ffffff55', 1.8);
    path(c, [[16, -63 + y], [38, -54 + y], [20, -52 + y]], '#10101c', 2); stroke(c, [[22, -58 + y], [32, -54 + y]], p.glow, 3);
    path(c, [[-34, -58 + y], [-50, -72 - s.tier * 4 + y], [-26, -62 + y]], p.trim, 2.2);
    for (const dy of [0, 9]) barrel(c, 8, -46 + dy + y, 40, 6, .04, s.kick, p.trim, p.glow);
    limb(-4, p.main);
  },
  medic(c, s, p) {
    c.translate(0, -36 + Math.sin(s.time * 3.4) * 3);
    for (const x of [-34, 34]) { stroke(c, [[x * .5, -34], [x, -46]], INK, 5); disc(c, x, -48, 20 * Math.abs(Math.cos(s.time * 30)) + 3, '#dff6ff77', 1.5, 3); }
    crew(c, -12, -38, .85, p, s.time);
    path(c, [[-30, -34], [-14, -44], [20, -42], [34, -26], [18, -10], [-22, -12]], '#c9cfdd');
    stroke(c, [[-26, -20], [26, -20]], p.main, 6);
    box(c, -4, -38, 8, 22, 2, '#c8343c', 2); box(c, -11, -31, 22, 8, 2, '#c8343c', 2);
    stroke(c, [[14, -10], [26, 4], [36, 2]], INK, 6); stroke(c, [[14, -10], [26, 4], [36, 2]], '#8b8da8', 3);
    lamp(c, 38, 2, 3.5, p.glow); lamp(c, 28, -28, 3, p.glow);
  },
  buggy(c, s, p) {
    const tilt = s.moving ? Math.sin(s.dist * .09) * .02 : 0;
    for (const x of [-34, 34]) wheel(c, x, -17, 17, s.dist / 17, p.trim);
    c.translate(0, -2); c.rotate(tilt);
    crew(c, -2, -42, .9, p, s.time);
    path(c, [[-54, -26], [-40, -42], [4, -40], [18, -36], [54, -30], [60, -20], [-48, -20]], p.main);
    stroke(c, [[-40, -38], [10, -36], [48, -28]], '#ffffff44', 1.6);
    stroke(c, [[-24, -40], [-14, -64], [14, -38]], INK, 4);
    for (let i = 0; i < 2; i++) { c.save(); c.translate(-36, -54 - i * 10); c.rotate(-.16); panel(c, -16, -5, 40, 10, 4, '#55566e'); path(c, [[24, -4.5], [36 - s.kick * 6, 0], [24, 4.5]], '#c8343c', 2); c.restore(); }
    if (s.moving) for (let i = 0; i < 3; i++) disc(c, -58 - ((s.time * 3 + i / 3) % 1) * 24, -14 - i * 3, 7 - ((s.time * 3 + i / 3) % 1) * 4, '#cfcfd855', 0);
    lamp(c, 54, -26, 3, '#ffe27a');
  },
  shield(c, s, p) {
    const gait = (off, col) => { const [fx, fy] = footfall(s.dist / 36 + off, s.moving ? 18 : 0, 8); leg(c, -8, -36, -6 + fx, fy, 20, 20, -1, col, 12); };
    gait(.5, shade(p.main, -.45));
    panel(c, -36, -80, 46, 48, 7, p.main); box(c, -30, -70, 14, 24, 3, '#4a4c66'); lamp(c, -23, -58, 3.5, p.glow);
    gait(0, p.main);
    panel(c, -28, -101, 34, 24, 7, p.main); stroke(c, [[-14, -90], [8, -89]], p.glow, 4);
    panel(c, -44, -86, 20, 20, 6, shade(p.main, -.15));
    const push = s.kick * 8;
    path(c, [[8 + push, -96], [34 + push, -86], [36 + push, -34], [22 + push, -8], [6 + push, -34]], p.trim);
    path(c, [[13 + push, -82], [27 + push, -76], [28 + push, -40], [22 + push, -27], [13 + push, -40]], shade(p.trim, .2), 2);
    for (const [x, y] of [[13, -88], [30, -81], [31, -40], [13, -36]]) bolt(c, x + push, y);
    stroke(c, [[22 + push, -74], [22 + push, -34]], p.glow, 3);
  },
  bee(c, s, p) {
    c.translate(0, -50 + Math.sin(s.time * 6) * 2.5);
    const flap = Math.sin(s.time * 42) * 9;
    for (const x of [-14, 10]) { stroke(c, [[x, -28], [x, -38]], INK, 5); disc(c, x, -40, 24 * Math.abs(Math.cos(s.time * 34 + x)) + 3, '#dff6ff88', 1.5, 3); }
    crew(c, -18, -24, .85, p, s.time);
    path(c, [[-42, -20], [-24, -30], [24, -28], [50, -12], [28, 6], [-26, 4]], p.main);
    for (const x of [-20, -2]) path(c, [[x, -28], [x + 9, -28], [x + 3, 4], [x - 6, 4]], '#22223a', 0);
    path(c, [[-42, -20], [-24, -30], [24, -28], [50, -12], [28, 6], [-26, 4]], null, 2.6);
    path(c, [[22, -24], [44, -13], [24, -10]], '#10101c', 2); stroke(c, [[28, -18], [38, -13]], p.glow, 2.6);
    path(c, [[-42, -18], [-60, -28], [-52, -10], [-40, -6]], p.trim, 2);
    box(c, -14, 5, 20, 10, 3, '#4a4c66');
    if (s.kick < .5) { disc(c, -4, 22, 9, '#2c2d44', 2.4, 11); path(c, [[-10, 12], [-4, 16], [2, 12]], '#c8343c', 1.5); }
  },
  drill(c, s, p) {
    treads(c, -38, 18, 17, s.dist, p.trim);
    path(c, [[-52, -34], [-46, -66], [-24, -72], [20, -62], [22, -34]], p.main);
    stroke(c, [[-42, -62], [-22, -68], [14, -60]], '#ffffff44', 1.6);
    crew(c, -20, -64, .95, p, s.time);
    for (let i = 0; i < 3; i++) stroke(c, [[-44 + i * 8, -52], [-40 + i * 8, -40]], INK, 3);
    box(c, -46, -80, 8, 14, 2, '#55566e'); disc(c, -42 - ((s.time * 2) % 1) * 8, -86 - ((s.time * 2) % 1) * 16, 4 + ((s.time * 2) % 1) * 5, '#b8b8c855', 0);
    c.save(); c.translate(18, -46);
    const jab = s.kick * 8;
    path(c, [[jab, -24], [58 + jab, 0], [jab, 24]], '#aeb6cc');
    c.save(); c.beginPath(); c.moveTo(jab, -24); c.lineTo(58 + jab, 0); c.lineTo(jab, 24); c.clip();
    const spin = (s.time * (s.kick > 0 ? 70 : 34)) % 12;
    for (let x = -26 + spin; x < 66; x += 12) stroke(c, [[x + jab, -28], [x + 13 + jab, 28]], '#5a5c78', 4);
    c.restore();
    box(c, -9, -27, 12, 54, 3, p.trim); c.restore();
  },
  mech(c, s, p) {
    const bob = s.moving ? Math.abs(Math.sin(s.dist / 56 * TAU)) * 2.5 : 0;
    const gait = (off, col) => { const [fx, fy] = footfall(s.dist / 56 + off, s.moving ? 28 : 0, 12); leg(c, -4, -46 - bob, fx, fy, 25, 26, -1, col, 14); };
    gait(.5, shade(p.main, -.45));
    barrel(c, -10, -80 - bob, 46, 10, .1, s.kick, p.trim, p.glow);
    gait(0, p.main);
    path(c, [[-34, -88 - bob], [-18, -96 - bob], [28, -90 - bob], [30, -56 - bob], [8, -44 - bob], [-28, -48 - bob]], p.main);
    path(c, [[-8, -88 - bob], [22, -86 - bob], [22, -66 - bob], [-8, -66 - bob]], '#10101c', 2.4);
    crew(c, 2, -64 - bob, .65, p, s.time);
    stroke(c, [[-5, -84 - bob], [18, -82 - bob]], '#ffffff33', 3);
    lamp(c, 14, -56 - bob, 4, p.glow);
    path(c, [[-18, -95 - bob], [-30, -116 - bob - s.tier * 3], [-4, -96 - bob]], p.trim, 2.2);
    panel(c, -46, -94 - bob, 24, 22, 5, p.trim);
    for (let i = 0; i < 3; i++) disc(c, -40 + i * 7, -96 - bob, 3, '#10101c', 1.5);
    barrel(c, -26, -68 - bob, 62, 15, 0, s.kick, p.trim, p.glow);
  },
  dragon(c, s, p) {
    c.translate(0, -46 + Math.sin(s.time * 3) * 3);
    const flap = Math.sin(s.time * 8);
    path(c, [[-8, -28], [-46, -66 - flap * 26], [-34, -38 - flap * 8], [-58, -40 - flap * 18], [-24, -14]], shade(p.main, -.4));
    stroke(c, [[-24, -10], [-46, 4], [-66, -4 + flap * 6]], INK, 13); stroke(c, [[-24, -10], [-46, 4], [-66, -4 + flap * 6]], p.main, 8);
    path(c, [[-66, -4 + flap * 6], [-82, -14 + flap * 6], [-72, 4 + flap * 6]], p.trim, 2);
    crew(c, -12, -32, .95, p, s.time);
    path(c, [[-34, -26], [-20, -36], [20, -34], [30, -16], [8, 2], [-24, -2]], p.main);
    for (let i = 0; i < 4; i++) path(c, [[-22 + i * 11, -2], [-17 + i * 11, -14], [-12 + i * 11, -1]], shade(p.main, .25), 1.2);
    stroke(c, [[20, -24], [34, -46]], INK, 17); stroke(c, [[20, -24], [34, -46]], p.main, 12);
    path(c, [[24, -54], [34, -66], [68, -56], [66, -48], [40, -40], [26, -44]], p.main);
    stroke(c, [[42, -56], [52, -54]], p.glow, 3.5);
    path(c, [[34, -64], [20, -86], [42, -63]], p.trim, 2);
    path(c, [[40, -42], [64, -44], [60, -34 + s.kick * 8], [42, -36]], shade(p.main, -.2), 2.2);
    for (let i = 0; i < 4; i++) path(c, [[44 + i * 5, -43], [46 + i * 5, -37], [48 + i * 5, -43]], '#e8e8f0', .8);
    path(c, [[-4, -28], [-22, -74 - flap * 30], [-2, -48 - flap * 10], [10, -78 - flap * 26], [20, -30]], p.trim);
    stroke(c, [[-4, -28], [-22, -74 - flap * 30]], INK, 2); stroke(c, [[6, -34], [10, -78 - flap * 26]], INK, 2);
  },
  carrier(c, s, p) {
    c.translate(0, -28 + Math.sin(s.time * 2.4) * 2.5);
    for (const x of [-46, 0, 40]) { glow(c, x, 6, 22, p.glow, .8); box(c, x - 9, -8, 18, 9, 3, '#4a4c66'); path(c, [[x - 6, 1], [x + 6, 1], [x, 16 + Math.sin(s.time * 30 + x) * 4]], p.glow, 0); }
    crew(c, -48, -50, .9, p, s.time);
    path(c, [[-72, -34], [-48, -54], [28, -56], [78, -30], [44, -6], [-52, -6]], p.main);
    stroke(c, [[-46, -51], [26, -53], [68, -30]], '#ffffff44', 2);
    panel(c, -30, -80, 40, 26, 5, p.main);
    for (let i = 0; i < 3; i++) box(c, -24 + i * 11, -72, 8, 8, 1.5, '#ffd86a', 1.5);
    antenna(c, -16, -80, 20, 0, '#ff5a7a');
    for (let i = 0; i < 6; i++) lamp(c, -40 + i * 15, -22, 2.2, (i + Math.floor(s.time * 6)) % 2 ? p.trim : '#fff');
    stroke(c, [[-60, -28], [56, -28]], p.trim, 4);
    barrel(c, 34, -18, 48, 12, .08, s.kick, p.trim, p.glow);
    barrel(c, 8, -46, 36, 9, -.06, s.kick, p.trim, p.glow);
  },
  titan(c, s, p) {
    rigs.mech(c, s, p);
    const bob = s.moving ? Math.abs(Math.sin(s.dist / 56 * TAU)) * 2.5 : 0;
    crew(c, -30, -104 - bob, .75, p, s.time);
    barrel(c, -22, -102 - bob, 60, 14, -.18, s.kick, p.trim, p.glow);
    path(c, [[0, -94 - bob], [4, -116 - bob], [12, -100 - bob], [20, -118 - bob], [24, -92 - bob]], '#d8b03a', 2.2);
  }
};

/* ---------- projectiles ---------- */
/* drawn pointing right from (0,0) at the tip; the caller rotates them toward the target */
function projectile(c, kind, color, time) {
  if (kind === 'shell') {
    for (let i = 4; i; i--) disc(c, -18 - i * 9, Math.sin(time * 20 + i) * 2, 3 + i, `rgba(190,190,205,${.5 - i * .09})`, 0);
    glow(c, -18, 0, 16, '#ff9a2a', 1);
    path(c, [[-18, -5], [-4, -5], [4, -3], [10, 0], [4, 3], [-4, 5], [-18, 5]], '#8b8da8', 1.8);
    box(c, -18, -5.5, 6, 11, 1, '#c8a040', 1.6); stroke(c, [[-8, -3], [0, -3]], '#ffffffaa', 1.2);
  } else if (kind === 'rocket') {
    for (let i = 5; i; i--) disc(c, -24 - i * 8, Math.sin(time * 26 + i) * 2.5, 2.5 + i, `rgba(200,200,210,${.55 - i * .09})`, 0);
    path(c, [[-18, -3], [-30 - Math.random() * 8, 0], [-18, 3]], '#ffd23f', 0); glow(c, -20, 0, 18, '#ff6a1f', 1);
    path(c, [[-16, -10], [-8, -4], [-8, 4], [-16, 10]], '#c8343c', 1.6);
    box(c, -18, -4.5, 24, 9, 3, '#d7def0', 1.8); path(c, [[5, -4.5], [14, 0], [5, 4.5]], '#c8343c', 1.8); stroke(c, [[-6, -4], [-6, 4]], '#4a4c66', 2);
  } else if (kind === 'spear') {
    stroke(c, [[-74, 0], [-40, 0]], '#ffffff55', 2);
    stroke(c, [[-52, 0], [0, 0]], INK, 6); stroke(c, [[-52, 0], [0, 0]], '#b98a54', 3);
    path(c, [[-4, -7], [18, 0], [-4, 7], [2, 0]], '#e3e9f8', 1.8);
    path(c, [[-52, 0], [-62, -7], [-46, 0], [-62, 7]], color, 1.4);
    stroke(c, [[-8, -4], [-8, 4]], '#c8a040', 3);
  } else if (kind === 'tracer') {
    const g = c.createLinearGradient(-46, 0, 4, 0);
    g.addColorStop(0, 'rgba(255,150,60,0)'); g.addColorStop(.7, color); g.addColorStop(1, '#fffbe0');
    c.strokeStyle = g; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-46, 0); c.lineTo(3, 0); c.stroke();
    disc(c, 3, 0, 2.2, '#fffbe0', 0);
  } else if (kind === 'bomb') {
    disc(c, 0, 0, 9, '#2c2d44', 2, 7); path(c, [[-7, -4], [-15, -8], [-13, 0], [-15, 8], [-7, 4]], '#c8343c', 1.6); lamp(c, 6, 0, 2.2, Math.sin(time * 30) > 0 ? '#ff4a4a' : '#ffe27a');
  } else {
    glow(c, 0, 0, 22, color, 1);
    for (let i = 0; i < 2; i++) { c.save(); c.rotate(time * (i ? -14 : 11)); disc(c, 0, 0, 10, null, 0, 4); c.strokeStyle = color; c.lineWidth = 2; c.stroke(); c.restore(); }
    disc(c, 0, 0, 5, '#ffffff', 1.4);
    stroke(c, [[-26, 0], [-8, 0]], color, 4);
  }
}

/* a still picture of a robot for buttons and cards */
const portraits = {};
function portrait(kind, palette, tier) {
  const id = kind + palette.main + tier;
  if (!portraits[id]) {
    const c = document.createElement('canvas');
    c.width = 240; c.height = 200;
    const x = c.getContext('2d');
    x.translate(114, 184); x.scale(1.28, 1.28);
    rigs[kind](x, {dist:8, time:1, moving:false, kick:0, tier}, palette);
    portraits[id] = c.toDataURL();
  }
  return portraits[id];
}

/* ---------- fortresses ---------- */
function fortress(c, side, hurt, time) {
  const main = side ? '#d8367e' : '#1fa8c9', light = side ? '#ff7ac0' : '#5ff2ff';
  c.save(); if (side) c.scale(-1, 1);
  panel(c, -6, -150, 42, 150, 5, '#8d89b8'); panel(c, 36, -92, 34, 92, 5, '#a5a1cc');
  for (const [x, y, w] of [[-10, -168, 50], [34, -108, 38]]) {
    panel(c, x, y, w, 20, 4, main);
    for (let i = 0; i < 3; i++) box(c, x + 3 + i * (w - 14) / 2, y - 9, 9, 10, 2, main);
  }
  for (let i = 0; i < 4; i++) box(c, 6, -130 + i * 26, 16, 14, 7, hurt > i / 4 + .2 ? '#2a2745' : '#ffe27a', 2.5);
  box(c, 42, -44, 22, 44, 11, '#2a2745'); glow(c, 53, -20, 34, light, .7);
  barrel(c, 56, -100, 30, 11, 0, 0, main, light);
  path(c, [[-2, -140], [8, -140], [8, -12], [-2, -12]], '#ffffff22', 0);
  stroke(c, [[15, -176], [15, -224]], INK, 5);
  const wave = i => Math.sin(time * 5 + i) * 4;
  path(c, [[15, -224], [40, -220 + wave(1)], [62, -224 + wave(2)], [58, -208 + wave(2)], [38, -204 + wave(1)], [15, -206]], light);
  lamp(c, 15, -228, 4, light);
  if (hurt > .35) { stroke(c, [[4, -110], [16, -96], [8, -84], [22, -70]], INK, 3); stroke(c, [[48, -84], [58, -70], [50, -58]], INK, 3); }
  if (hurt > .65) path(c, [[-6, -150], [14, -150], [6, -132], [-6, -136]], '#2a2745');
  c.restore();
}

/* ---------- battlefields ---------- */
const themes = {
  home:    {sky:['#2a3d8f','#ff8f70','#ffd39a'], far:'#6b5a9e', near:'#3f7d6a', land:'#4a5478', deck:'#39415f', sun:'#fff0b0', props:'towers', air:'spark', extra:'falls'},
  meadow:  {sky:['#3f9bff','#8fd4ff','#e6fbff'], far:'#7fbf8f', near:'#3f9a55', land:'#66b845', deck:'#8a6a45', sun:'#fff6b0', props:'trees', air:'leaf', extra:'windmill'},
  copper:  {sky:['#ff9d5c','#ffc47a','#ffe9b8'], far:'#c4764e', near:'#a35536', land:'#d9954e', deck:'#8d5230', sun:'#fff1c0', props:'mesas', air:'dust', extra:'windmill'},
  harbor:  {sky:['#2f7fd0','#76c8ee','#d8f6ff'], far:'#5c8fb8', near:'#3f6f8f', land:'#c9a46a', deck:'#86633f', sun:'#ffffe0', props:'ships', air:'bubble', extra:'sea'},
  mist:    {sky:['#16344a','#2f6a70','#9ad1bd'], far:'#35606a', near:'#1d4550', land:'#2f6b4f', deck:'#35473f', sun:'#dffff0', props:'pines', air:'firefly', extra:'fog'},
  desert:  {sky:['#7b4fb0','#ff8a6a','#ffd27a'], far:'#b5607a', near:'#c9793f', land:'#e8b45c', deck:'#a8743c', sun:'#fff0a8', props:'domes', air:'dust', extra:'dunes'},
  forge:   {sky:['#2a0f24','#8a2432','#ff8a3d'], far:'#4a2036', near:'#321628', land:'#5a3038', deck:'#3a2230', sun:'#ffb35c', props:'chimneys', air:'ember', extra:'lava'},
  sky:     {sky:['#2157c4','#63a8ff','#cfe9ff'], far:'#a9c8f4', near:'#86a9e0', land:'#e9f2ff', deck:'#7f8fc0', sun:'#fffbe0', props:'islands', air:'leaf', extra:'clouds'},
  moon:    {sky:['#070a2a','#1c2463','#4a4f9e'], far:'#2c3270', near:'#1b2154', land:'#3b4585', deck:'#262d5c', sun:'#e8ecff', props:'pines', air:'snow', extra:'aurora'},
  storm:   {sky:['#171a33','#353c63','#6d759c'], far:'#3b4062', near:'#272b47', land:'#454c70', deck:'#30344f', sun:'#c9d0ff', props:'towers', air:'rain', extra:'lightning'},
  lava:    {sky:['#180a18','#6a1c2a','#e2552f'], far:'#431a2b', near:'#2a101e', land:'#47222a', deck:'#2b1822', sun:'#ff9a55', props:'volcano', air:'ember', extra:'lava'},
  crystal: {sky:['#1b0b45','#5b2a9e','#c478e8'], far:'#4b2a86', near:'#321a66', land:'#5f3aa0', deck:'#3b2470', sun:'#ffd6ff', props:'crystals', air:'firefly', extra:'aurora'},
  neon:    {sky:['#0a0620','#2a0f55','#8a1f7a'], far:'#24104a', near:'#170a36', land:'#2d1b5c', deck:'#1d1240', sun:'#ff6ad5', props:'city', air:'spark', extra:'grid'},
  citadel: {sky:['#2a0624','#a2185f','#ff7aa8'], far:'#6a1150', near:'#440a38', land:'#7a1f55', deck:'#4a1038', sun:'#ffe0f0', props:'castle', air:'ember', extra:'lightning'}
};

function ridge(c, W, base, height, color, seed, jag) {
  const r = seeded(seed), pts = [[0, base]];
  for (let i = 0; i <= jag; i++) pts.push([W * i / jag, base - height * (.35 + r() * .65)]);
  pts.push([W, base]);
  path(c, pts, color, 0);
  for (let i = 1; i <= jag; i++) path(c, [pts[i], pts[i + 1], [pts[i][0] + W / jag * .35, base]], shade(color, -.12), 0);
}
function prop(c, kind, x, y, s, t, r) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (kind === 'trees') { box(c, -5, -28, 10, 28, 3, '#7a4a2a'); for (const [dx, dy, rad] of [[-16, -38, 18], [16, -38, 18], [0, -56, 24]]) disc(c, dx, dy, rad, '#3fae52'); disc(c, -8, -62, 9, '#7fe07a', 0); disc(c, 10, -40, 3.5, '#ff6a6a', 1.5); }
  else if (kind === 'pines') { box(c, -4, -16, 8, 16, 2, '#5a3a2a'); for (let i = 0; i < 3; i++) path(c, [[-26 + i * 5, -14 - i * 22], [0, -48 - i * 22], [26 - i * 5, -14 - i * 22]], shade('#1f7a5a', i * .1)); }
  else if (kind === 'mesas') { path(c, [[-48, 0], [-34, -52], [-28, -70], [26, -70], [32, -50], [50, 0]], '#c4663c'); path(c, [[-36, -46], [34, -46], [37, -36], [-39, -36]], '#e08a4e', 0); if (r > .5) { stroke(c, [[58, 0], [58, -38]], '#2f7d4a', 10); stroke(c, [[58, -20], [70, -20], [70, -32]], '#2f7d4a', 7); } }
  else if (kind === 'ships') { path(c, [[-46, -16], [46, -16], [32, 2], [-32, 2]], '#8a4a35'); stroke(c, [[0, -16], [0, -76]], INK, 4); path(c, [[3, -72], [36, -28], [3, -28]], '#fff2d8'); path(c, [[-3, -64], [-28, -28], [-3, -28]], '#ff8a7a'); }
  else if (kind === 'domes') { box(c, -30, -34, 60, 34, 4, '#f0c98a'); disc(c, 0, -34, 24, '#3fb8b0', 3, 22); box(c, -30, -36, 60, 6, 2, '#d9a860'); stroke(c, [[0, -56], [0, -72]], INK, 3); lamp(c, 0, -74, 3, '#ffd23f'); box(c, -8, -20, 16, 20, 8, '#6a3f55'); }
  else if (kind === 'chimneys') { panel(c, -34, -40, 68, 40, 4, '#6a3a4a'); panel(c, -20, -86, 16, 48, 3, '#8a4a52'); panel(c, 8, -70, 14, 32, 3, '#8a4a52'); for (let i = 0; i < 4; i++) disc(c, -12 + Math.sin(t + i) * 6 + i * 5, -92 - ((t * .3 + i / 4 + r) % 1) * 50, 7 + ((t * .3 + i / 4 + r) % 1) * 12, '#d8a0a044', 0); for (let i = 0; i < 3; i++) box(c, -26 + i * 20, -26, 10, 12, 2, '#ffb020', 2); }
  else if (kind === 'islands') { const f = Math.sin(t * .8 + r * 9) * 5; c.translate(0, -60 - r * 40 + f); path(c, [[-42, 0], [42, 0], [16, 24], [4, 44], [-18, 22]], '#8a6aa8'); box(c, -44, -8, 88, 12, 6, '#6fd46a'); disc(c, -14, -24, 15, '#3fae52'); box(c, 8, -30, 18, 24, 3, '#f4f0ff'); path(c, [[5, -30], [17, -44], [29, -30]], '#ff8a5c'); }
  else if (kind === 'volcano') { path(c, [[-90, 0], [-22, -100], [22, -100], [90, 0]], '#3a1c2c'); path(c, [[-22, -100], [22, -100], [12, -84], [6, -58], [-4, -80], [-14, -66]], '#ff6a1f'); glow(c, 0, -104, 50, '#ff8a2a', .8); for (let i = 0; i < 5; i++) { const q = (t * .5 + i / 5) % 1; disc(c, Math.sin(i * 7) * 40 * q, -100 - q * 60 + q * q * 50, 3.5 * (1 - q) + 1, '#ffb020', 0); } }
  else if (kind === 'crystals') { glow(c, 0, -30, 60, '#d98aff', .45 + .25 * Math.sin(t * 2 + r * 9)); for (const [dx, h, w, col] of [[-20, 48, 11, '#a86bff'], [16, 36, 9, '#ff7ad9'], [0, 72, 14, '#c79bff']]) { path(c, [[dx - w, 0], [dx - w * .6, -h * .7], [dx, -h], [dx + w * .7, -h * .7], [dx + w, 0]], col); path(c, [[dx - w * .4, -h * .65], [dx, -h * .92], [dx, -4]], '#ffffff55', 0); } }
  else if (kind === 'city') { const h = 60 + r * 90; panel(c, -20, -h, 40, h, 3, '#3a2470'); for (let i = 0; i < h / 16 - 1; i++) for (let j = 0; j < 3; j++) box(c, -14 + j * 11, -h + 8 + i * 16, 6, 8, 1, Math.sin(i * 7 + j * 3 + Math.floor(t * 1.4 + r * 9)) > 0 ? ['#4ff0ff', '#ff6ad5', '#ffd23f'][(i + j) % 3] : '#1a1038', 0); antenna(c, 0, -h, 14, 0, '#ff5a8a'); }
  else if (kind === 'castle') { panel(c, -34, -70, 68, 70, 3, '#8a2462'); for (const x2 of [-42, 26]) { panel(c, x2, -104, 18, 104, 3, '#a02c70'); path(c, [[x2 - 4, -104], [x2 + 9, -130], [x2 + 22, -104]], '#ff4fb8'); lamp(c, x2 + 9, -82, 4, '#ffe27a'); } box(c, -10, -30, 20, 30, 10, '#2a0624'); lamp(c, 0, -52, 7, '#ff6ad5'); }
  else { panel(c, -16, -90, 32, 90, 4, '#56608f'); panel(c, -24, -100, 48, 16, 4, '#7a84b8'); lamp(c, 0, -112, 5, (t * 1.5 + r) % 1 < .5 ? '#4ff0ff' : '#ffd23f'); for (let i = 0; i < 4; i++) box(c, -7, -76 + i * 18, 14, 8, 3, '#ffe27a', 2); }
  c.restore();
}
const layers = {};
function backdrop(c, W, H, name, t) {
  const th = themes[name], k = H / 500, ground = H * .76, id = name + Math.round(W) + 'x' + Math.round(H);
  if (!layers[id]) {
    const off = document.createElement('canvas'); off.width = Math.max(1, W); off.height = Math.max(1, H);
    const x = off.getContext('2d'), g = x.createLinearGradient(0, 0, 0, ground);
    th.sky.forEach((col, i) => g.addColorStop(i / (th.sky.length - 1), col));
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    glow(x, W * .68, H * .22, 150 * k, th.sun, .7); disc(x, W * .68, H * .22, 38 * k, th.sun, 0);
    if (name === 'moon') { disc(x, W * .68 + 14 * k, H * .22 - 8 * k, 32 * k, '#1c2463', 0); const r = seeded(5); for (let i = 0; i < 90; i++) disc(x, r() * W, r() * H * .5, r() * 1.6, '#fff', 0); }
    ridge(x, W, ground, H * .42, th.far, 11, Math.max(5, Math.round(W / 140)));
    ridge(x, W, ground, H * .22, th.near, 29, Math.max(6, Math.round(W / 100)));
    layers[id] = off;
  }
  c.drawImage(layers[id], 0, 0, W, H);
  if (th.extra === 'aurora') for (let i = 0; i < 3; i++) { c.beginPath(); for (let x = 0; x <= W; x += 30) c.lineTo(x, H * (.12 + i * .08) + Math.sin(x * .008 + t * .6 + i * 2) * 26 * k); c.strokeStyle = ['#5fffc433', '#6ad5ff33', '#d98aff33'][i]; c.lineWidth = 24 * k; c.stroke(); }
  const clouds = th.extra === 'clouds' ? 8 : ['storm', 'lava', 'forge', 'citadel'].includes(name) ? 6 : 4;
  for (let i = 0; i < clouds; i++) {
    const x = ((i * 397 + t * (9 + i % 3 * 7)) % (W + 300)) - 150, y = H * (.08 + (i * 37 % 30) / 100), col = ['storm', 'lava', 'forge'].includes(name) ? '#2a233f99' : '#ffffffaa';
    c.fillStyle = col; c.beginPath();
    for (const [dx, dy, r] of [[-34, 4, 18], [-8, -6, 27], [24, 2, 20], [44, 8, 12]]) { c.moveTo(x + (dx + r) * k, y + dy * k); c.arc(x + dx * k, y + dy * k, r * k, 0, TAU); }
    c.fill();
  }
  if (th.extra === 'lightning' && t % 4.5 < .16) { c.fillStyle = '#ffffff30'; c.fillRect(0, 0, W, H); const bx = W * (.25 + (Math.floor(t / 4.5) % 5) * .13); stroke(c, [[bx, 0], [bx - 22 * k, H * .18], [bx + 10 * k, H * .24], [bx - 18 * k, H * .46]], '#fff', 4 * k); }
  /* flying ships and birds */
  for (let i = 0; i < 3; i++) {
    const way = i % 2 ? -1 : 1, x = way > 0 ? (t * (34 + i * 17) + i * 500) % (W + 200) - 100 : W + 100 - (t * (34 + i * 17) + i * 500) % (W + 200);
    const y = H * (.16 + i * .09) + Math.sin(t * 1.5 + i) * 6 * k;
    if (['meadow', 'harbor', 'copper', 'mist'].includes(name)) for (let b = 0; b < 3; b++) { const bx = x + b * 22 * k * way, by = y + (b % 2) * 12 * k, f = Math.sin(t * 9 + b) * 5 * k; stroke(c, [[bx - 8 * k, by - f], [bx, by], [bx + 8 * k, by - f]], '#20305a', 2.2 * k); }
    else { c.save(); c.translate(x, y); c.scale(way * k * .42, k * .42); rigs.spark(c, {dist:0, time:t + i, moving:true, kick:0, tier:0}, {main:'#7a6ac8', trim:'#4a3f8a', glow:'#7ff6ff'}); c.restore(); }
  }
  /* the places behind the battle */
  const spots = Math.max(4, Math.round(W / 190)), r = seeded(name.length * 97 + 13);
  for (let i = 0; i < spots; i++) {
    const roll = r(), x = W * (i + .25 + r() * .5) / spots;
    if (th.props === 'volcano' && i !== Math.floor(spots / 2)) { prop(c, 'pines', x, ground, k * .5, t, roll); continue; }
    prop(c, th.props, x, th.props === 'ships' ? ground - 26 * k + Math.sin(t * 1.6 + i) * 4 : ground, k * (th.props === 'volcano' ? 1.7 : .8 + roll * .5), t, roll);
  }
  if (th.extra === 'windmill') for (const fx of [.2, .79]) { const x = W * fx; path(c, [[x - 14 * k, ground], [x - 6 * k, ground - 100 * k], [x + 6 * k, ground - 100 * k], [x + 14 * k, ground]], '#f4ead8'); for (let i = 0; i < 4; i++) { c.save(); c.translate(x, ground - 100 * k); c.rotate(t * 1.3 + i * TAU / 4); box(c, 0, -5 * k, 58 * k, 12 * k, 3, '#ff8a5c'); c.restore(); } disc(c, x, ground - 100 * k, 7 * k, '#ffd23f'); }
  if (th.extra === 'falls') for (const fx of [.3, .72]) { const x = W * fx; box(c, x - 18 * k, ground - 150 * k, 36 * k, 150 * k, 8, '#59d6f0'); for (let i = 0; i < 9; i++) { const q = (t * .7 + i / 9) % 1; box(c, x - 14 * k + (i % 4) * 8 * k, ground - 150 * k + q * 134 * k, 4 * k, 16 * k, 2, '#e8ffff', 0); } glow(c, x, ground, 46 * k, '#dffcff', .9); }
  if (th.extra === 'fog') for (let i = 0; i < 5; i++) { c.save(); c.translate((i * 260 + t * (12 + i * 4)) % (W + 300) - 150, ground - (20 + i % 3 * 30) * k); c.scale(3.4, 1); glow(c, 0, 0, 38 * k, '#dffff0', .3); c.restore(); }
  /* ground */
  c.fillStyle = th.land; c.fillRect(0, ground, W, H - ground);
  c.fillStyle = shade(th.land, .25); c.fillRect(0, ground, W, 5 * k);
  stroke(c, [[0, ground], [W, ground]], INK, 3);
  const road = ground + (H - ground) * .2, wide = (H - ground) * .62;
  c.fillStyle = th.deck; c.fillRect(0, road, W, wide);
  stroke(c, [[0, road], [W, road]], INK, 3); stroke(c, [[0, road + wide], [W, road + wide]], INK, 3);
  for (let x = 20; x < W; x += 74 * k) { box(c, x, road + wide / 2 - 2 * k, 30 * k, 4 * k, 2, '#ffffff55', 0); lamp(c, x + 45 * k, road + wide + 7 * k, 2.6 * k, (Math.floor(t * 3) + Math.round(x / 50)) % 3 ? '#ffb020' : '#fff1b0'); }
  if (th.extra === 'sea' || th.extra === 'lava') {
    const hot = th.extra === 'lava', top = road + wide + 12 * k;
    for (let i = 0; i < 3; i++) { const pts = [[0, H]]; for (let x = 0; x <= W + 20; x += 20) pts.push([x, top + i * 10 * k + Math.sin(x * .03 + t * (hot ? 1.2 : 2.4) + i * 2) * 4 * k]); pts.push([W, H]); path(c, pts, (hot ? ['#ff5a1f', '#ff8a2a', '#ffc23f'] : ['#2a86c8', '#3fa8e0', '#8fe0ff'])[i], 0); }
    if (hot) for (let i = 0; i < 9; i++) { const q = (t * .6 + i * .37) % 1; disc(c, (i * 211) % W, H - 12 * k - q * 16 * k, q * 6 * k, '#ffe27a', 1.5); }
  }
  if (th.extra === 'grid') { for (let i = 0; i < 16; i++) { const x = ((i * W / 14 - t * 30) % W + W) % W; stroke(c, [[x, road + wide], [(x - W / 2) * 1.6 + W / 2, H]], '#ff4fd855', 2); } for (let i = 0; i < 3; i++) stroke(c, [[0, road + wide + (i + 1) * 13 * k], [W, road + wide + (i + 1) * 13 * k]], '#4ff0ff55', 2); }
  /* things drifting in the air */
  const count = th.air === 'rain' ? 90 : 34;
  for (let i = 0; i < count; i++) {
    const rx = (i * 211.7) % W, ry = (i * 97.3) % H;
    if (th.air === 'rain') { const y = (ry + t * 560) % H, x = (rx - t * 90 % W + W) % W; stroke(c, [[x, y], [x - 4 * k, y + 16 * k]], '#cfe0ff77', 1.5); }
    else if (th.air === 'snow') disc(c, (rx + Math.sin(t + i) * 20) % W, (ry + t * (26 + i % 4 * 9)) % H, (1.5 + i % 3) * k, '#fff', 0);
    else if (th.air === 'ember') disc(c, (rx + Math.sin(t * 2 + i) * 16), H - (ry + t * (40 + i % 5 * 14)) % H, (1.2 + i % 3) * k, i % 2 ? '#ffb020' : '#ff5a3d', 0);
    else if (th.air === 'leaf') { c.save(); c.translate((rx + t * (50 + i % 4 * 16)) % W, (ry + t * 18 + Math.sin(t * 2 + i) * 14) % (ground)); c.rotate(t * 3 + i); disc(c, 0, 0, 5 * k, i % 3 ? '#9be05a' : '#ffd23f', 1, 2.5 * k); c.restore(); }
    else if (th.air === 'bubble') disc(c, (rx + Math.sin(t + i) * 12), H - (ry + t * 24) % H, (2 + i % 4) * k, null, 1);
    else if (th.air === 'dust') disc(c, (rx + t * (90 + i % 5 * 30)) % W, ground - (ry % (H * .3)), (1 + i % 3) * k, '#fff2c088', 0);
    else glow(c, (rx + t * (8 + i % 5 * 5)) % W, ry + Math.sin(t * 1.4 + i) * 12, (6 + i % 4 * 2) * k, ['#7ff8ff', '#ff7ac8', '#ffd86a', '#a8ff7a'][i % 4], .5 + .45 * Math.sin(t * 3 + i));
  }
}
