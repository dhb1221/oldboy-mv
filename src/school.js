// school.js — the high-school world (暖琥珀色的旧照片色调): classroom, corridor, school gate, the flower tree.

const SC = {
  wall: '#E9D5AE', wallDk: '#D2B489', board: '#4E6B55', boardDk: '#3C5443',
  floor: '#C79A63', floorDk: '#A87B49', wood: '#D8A96F', woodDk: '#B0803F',
  sun: '#FFD79A', sunHot: '#FFE9C0', sky: '#BFD9E8', leaf: '#7FA05C', leafDk: '#5C7C42',
  petal: '#FBE6E6', petalDk: '#F3C6C8', chalk: '#F6EEDC', bell: '#C9A053'
};

function classRoom(t, o = {}) {
  const k = o.k ?? 1, wx = 980, wy = 70, ww = 880, wh = 620;
  // the room itself (wall, board, window, trees, floor, light pool) is baked once
  if (!plate('school:class:' + k, 0, 0, W, H, () => classBody(o))) classBody(o);
  // light is added, never painted, so the sun flare stays live — and it costs no flush here
  glow(wx + ww * .72, wy + 120, 320, '#FFE0A8', .55 * k);
  // dust in the light: fewer motes, same spread
  for (let i = 0; i < 14; i++) {
    const px = 1040 + hash(i * 3.9) * 800 + Math.sin(t * .6 + i) * 14;
    const py = 120 + hash(i * 7.3) * 560 + Math.sin(t * .45 + i * 2) * 10;
    paint(ellPts(px, py, 2 + hash(i) * 2.4, 2 + hash(i) * 2.4, 6), { fill: '#FFF8E0', fillOp: 110 + 60 * Math.sin(t * 1.6 + i), ink: null });
  }
}

// everything in the classroom that never moves
function classBody(o = {}) {
  const k = o.k ?? 1;
  // wall
  paint(rectPts(60, 20, 1800, 700, 4), { wash: SC.wall, tex: .6, border: .2, ink: null });
  paint(rectPts(60, 560, 1800, 160, 3), { wash: SC.wallDk, washOp: 120, tex: .5, ink: null, bleed: .05 });
  // blackboard (no words — just chalk dust and old streaks)
  paint(rectPts(120, 150, 720, 330, 3), { wash: SC.board, tex: .5, border: .3, ink: '#3A2E22', sw: 6 });
  paint(rectPts(120, 150, 720, 26, 2), { wash: SC.woodDk, tex: .4, ink: null });
  paint(rectPts(120, 456, 720, 24, 2), { wash: SC.woodDk, tex: .4, ink: null });
  for (let i = 0; i < 9; i++) {
    const x = 160 + hash(i * 3.3) * 640, y = 220 + hash(i * 7.7) * 190;
    inkLine([[x, y], [x + 60 + hash(i) * 120, y + jit(20)]], 1.2, '#DCEAD8', 'inkfine', .4);
  }
  // window wall (right)
  const wx = 980, wy = 70, ww = 880, wh = 620;
  paint(rectPts(wx, wy, ww, wh, 3), { wash: '#CFE6EE', tex: .3, ink: null });
  // sky + distant trees
  paint(rectPts(wx, wy, ww, wh * .62, 3), { wash: SC.sky, tex: .25, ink: null });
  for (let i = 0; i < 6; i++) {
    const cx = wx + 80 + i * 150, cy = wy + wh * .62 - 30 - hash(i * 5.1) * 40;
    paint(ellPts(cx, cy, 90 + hash(i) * 40, 60 + hash(i * 2) * 30, 18), { wash: mixCol(SC.leaf, SC.leafDk, hash(i * 3)), washOp: 210, tex: .5, ink: null });
  }
  paint(rectPts(wx, wy + wh * .62, ww, wh * .38, 3), { wash: '#B7CFA0', tex: .5, ink: null });
  // mullions
  for (let i = 1; i < 4; i++) inkLine([[wx + ww * i / 4, wy], [wx + ww * i / 4, wy + wh]], 6, '#8A6A48', 'ink', .2);
  inkLine([[wx, wy + wh * .5], [wx + ww, wy + wh * .5]], 5, '#8A6A48', 'ink', .2);
  inkLine([[wx, wy], [wx + ww, wy]], 8, '#7A5C3C', 'ink', .2);
  inkLine([[wx, wy + wh], [wx + ww, wy + wh]], 8, '#7A5C3C', 'ink', .2);
  inkLine([[wx, wy], [wx, wy + wh]], 8, '#7A5C3C', 'ink', .2);
  inkLine([[wx + ww, wy], [wx + ww, wy + wh]], 8, '#7A5C3C', 'ink', .2);
  // floor
  paint(rectPts(60, 700, 1800, 420, 4), { wash: SC.floor, tex: .7, border: .25, ink: null });
  for (let y = 720; y < 1140; y += 40) inkLine([[-40, y], [1960, y]], 1.4, '#8A6437', 'inkfine', .2);
  // light pool from the window across the floor
  paint([[1030, 700], [1700, 700], [1860, 1130], [980, 1130]], { fill: SC.sunHot, fillOp: 70 * k, bleed: .4, ink: null });
}

// the joined desks they share, front view
function classDesk(t, x, y, w, o = {}) {
  const h = o.h || 150;
  if (!plate('school:desk:' + x + ',' + y + ',' + w + ',' + h + ',' + (o.line !== false), x - 30, y - 60, w + 60, h + 80, () => classDeskBody(x, y, w, o))) classDeskBody(x, y, w, o);
}

// the desk never moves: one small plate
function classDeskBody(x, y, w, o = {}) {
  const h = o.h || 150;
  paint(rectPts(x, y, w, h, 3), { wash: SC.wood, tex: .55, border: .3, ink: '#5A3F22', sw: 3 });
  paint(rectPts(x + 10, y + 10, w - 20, h * .5, 2), { wash: SC.woodDk, washOp: 60, ink: null });
  // the chalk line down the middle, drawn crooked
  if (o.line !== false) inkLine([[x + w / 2, y + 6], [x + w / 2 + 6, y + h - 8]], 2.4, '#FBF3DE', 'inkfine', .3);
  // books stacked, pencil case
  paint(rectPts(x + 40, y - 22, 120, 26, 2), { wash: '#E8DFC6', tex: .3, border: .2, ink: '#5A4A32', sw: 2 });
  paint(rectPts(x + 52, y - 40, 108, 22, 2), { wash: '#D9C7A6', tex: .3, border: .2, ink: '#5A4A32', sw: 2 });
  paint(rectPts(x + w - 210, y - 18, 130, 20, 2), { wash: '#C9A15E', tex: .3, border: .2, ink: '#5A3F22', sw: 2 });
}

// a rubber half pushed across the line
function rubber(t, x, y, s = 1) {
  push(); translate(x, y); scale(s); rotate(-.12);
  paint(rectPts(-22, -14, 44, 28, 3), { wash: '#F2A0AE', tex: .3, border: .25, ink: '#7A3A44', sw: 2 });
  paint(rectPts(-22, -14, 44, 8, 2), { wash: '#FFF1F3', washOp: 160, ink: null });
  pop();
}

// shared earphones: one cord from her head to his
function earphoneCord(t, x0, y0, x1, y1, k = 1) {
  const P = [];
  for (let i = 0; i <= 8; i++) {
    const u = i / 8, sag = Math.sin(u * Math.PI) * 64 * (1 + .06 * Math.sin(t * 2));
    P.push([lerp(x0, x1, u), lerp(y0, y1, u) + sag]);
  }
  inkLine(through(P, 4), 2, '#3E3328', 'inkfine', .45);
  paint(ellPts(x0, y0, 9, 11, 10), { wash: '#3E3328', ink: null });
  paint(ellPts(x1, y1, 9, 11, 10), { wash: '#3E3328', ink: null });
  for (let i = 0; i < 3; i++) {
    const ph = frac(t * .5 + i / 3), px = lerp(x0, x1, .5) + Math.sin(t * 1.6 + i) * 60, py = (y0 + y1) / 2 - 40 - ph * 90;
    paint(ellPts(px, py, 9, 7, 8), { fill: SC.sun, fillOp: 200 * (1 - ph), ink: null });
    inkLine([[px - 6, py], [px - 6, py + 16]], 2, '#8A6A48', 'inkfine', 0);
  }
}

// the old flower tree by the school gate
function flowerTree(t, x, y, s = 1, o = {}) {
  push(); translate(x, y); scale(s);
  // baked at 1.5x because the two shots paste it at s = 1.3 and s = 1.5; the falling petals are separate
  if (!plate('school:tree', -270, -575, 540, 600, treeBody, 1.5)) treeBody();
  pop();
}

// the tree in its own coordinates: trunk, six blobs of blossom and the small flowers over them
function treeBody() {
  paint([[-16, 0], [-10, -220], [8, -300], [26, -220], [20, 0]], { wash: '#8A6A48', tex: .6, ink: '#4A3322', sw: 4 });
  const blobs = [[-120, -330, 130], [-30, -400, 150], [80, -350, 120], [10, -300, 110], [140, -300, 90], [-160, -270, 90]];
  for (const [bx, by, r] of blobs) paint(ellPts(bx, by, r, r * .8, 20), { wash: mixCol(SC.petal, SC.petalDk, hash(bx * .1 + by)), washOp: 235, tex: .5, border: .25, ink: null });
  for (let i = 0; i < 26; i++) {
    const a = hash(i * 3.3) * TAU, rr = hash(i * 7.1) * 140, px = -30 + Math.cos(a) * rr, py = -350 + Math.sin(a) * rr * .8;
    paint(ellPts(px, py, 14, 12, 8), { wash: '#FFF3F2', washOp: 220, ink: null });
  }
}

// falling petals, screen-space-ish but in world coords
function petals(t, n, x0, y0, x1, y1, seed = 0, k = 1) {
  for (let i = 0; i < n; i++) {
    const sp = .18 + hash(i * 2.7 + seed) * .16, ph = frac(hash(i * 5.3 + seed) + t * sp);
    const px = lerp(x0, x1, hash(i * 9.1 + seed)) + Math.sin(t * .9 + i) * 60;
    const py = lerp(y0, y1, ph);
    const r = 6 + hash(i * 3.1 + seed) * 8;
    push(); translate(px, py); rotate(Math.sin(t * 1.3 + i) * .8);
    paint(ellPts(0, 0, r, r * .62, 8), { wash: '#FFF0EE', fill: SC.petalDk, fillOp: 90 * k, ink: null });
    pop();
  }
}

// ---------- corridor / school gate ----------
function corridor(t, o = {}) {
  if (!plate('school:corridor', 0, 0, W, H, corridorBody)) corridorBody();
  // window light and doorway light are additive, so they cannot be baked — but all six go in one pass
  const glows = [];
  for (let i = 0; i < 5; i++) { const x = 120 + i * 330, w = 240, h = 300 + i * 20, y = 150 + i * 10; glows.push([x + w * .7, y + 90 + i * 20, 170, '#FFE3B0', .3]); }
  glows.push([1630, 420, 420, '#FFF2CC', .5]);
  glowAll(glows);
}

function corridorBody() {
  paint(rectPts(40, 20, 1840, 760, 4), { wash: '#D8C49B', tex: .6, border: .2, ink: null });
  // rows of windows on the left wall, receding
  for (let i = 0; i < 5; i++) {
    const x = 120 + i * 330, w = 240, h = 300 + i * 20, y = 150 + i * 10;
    paint(rectPts(x, y, w, h, 2), { wash: '#E8F2F4', tex: .2, ink: '#8A6A48', sw: 5 });
  }
  // floor
  paint(rectPts(40, 760, 1840, 360, 4), { wash: '#B89468', tex: .7, ink: null });
  for (let y = 780; y < 1140; y += 42) inkLine([[-40, y], [1960, y]], 1.3, '#8A6437', 'inkfine', .2);
  // far doorway light
  paint(rectPts(1480, 150, 300, 620, 3), { wash: '#FFF6DF', tex: .2, ink: null });
}
