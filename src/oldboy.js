// oldboy.js — shared world, cast and props for 老男孩 MV.
// Everything here is a pure function of time/params: no global state may be written (frames render out of order).

const OC = {
  wall: '#3B3557', wallDk: '#2B2743', wallLt: '#4C4469',
  floor: '#6E4E3A', floorDk: '#4C3324', floorLt: '#8A6547',
  wood: '#B4885A', woodDk: '#8A6039', woodLt: '#D7AE7E',
  brass: '#C9A053', moon: '#F6E9C4', night: '#161B33', city: '#FFB86B',
  warm: '#F2C15B', amber: '#E39A4E', cream: '#FFF3DC', ink: '#2A2233',
  rose: '#E27A92', roseLt: '#F4AABB', peach: '#F0B79C', teal: '#3A9C98',
  sky: '#8EC3E6', sap: '#6E9F58', dusk: '#4A3E72', gold: '#F5D07A',
  school: '#E8D3AE', schoolDk: '#C9AC83', sun: '#FFD08A'
};

// ---------- the room ----------
const RM = { wx: 1210, wy: 150, ww: 480, wh: 470, deskX: 700, deskW: 640, deskY: 626, floorY: 770, doorX: 210, doorW: 300 };

// The wall only cares whether the room is lit or dark; anything in between lands on the nearer one, so
// every shot in the same state shares one plate.
const roomDim = o => ((o.dim || 0) >= .5 ? 1 : 0);
function roomShell(t, o = {}) {
  if (!plate('room:bg:' + roomDim(o) + (o.cool || ''), -560, -640, W + 1120, H + 1280, () => roomBody(o))) roomBody(o);
  moonglow(t, o);
}

// wall, wainscot, cracks and floor: everything in the room that never moves
function roomBody(o = {}) {
  const dim = roomDim(o);
  // wall
  paint(rectPts(-600, -680, 3200, 1460, 4), { wash: mixCol(OC.wall, o.cool || '#1A1730', dim), tex: .6, border: .25, ink: null });
  paint(rectPts(-600, 480, 3200, 300, 3), { wash: OC.wallDk, washOp: 120 + 60 * dim, tex: .5, ink: null, bleed: .05 });
  // wainscot line
  inkLine([[80, 700], [1840, 700]], 2.2, '#241F33', 'inkfine', .2);
  // wall cracks + a few hanging marks
  inkLine([[420, 120], [446, 196], [430, 258], [462, 330]], 2, '#241F33', 'inkfine', .6);
  inkLine([[1580, 96], [1556, 168]], 2, '#241F33', 'inkfine', .6);
  // floor
  paint(rectPts(-600, 768, 3200, 1000, 4), { wash: OC.floor, tex: .75, border: .3, ink: null });
  for (let y = 792; y < 1720; y += 36) {
    inkLine([[-620, y], [2600, y + jit(2)]], 1.5, '#432B1D', 'inkfine', .25);
  }
  for (let i = 0; i < 12; i++) {
    const x = 120 + i * 150;
    inkLine([[x, 782], [x - 40, 820]], 1.1, '#4A3122', 'inkfine', 0);
  }
}

function moonglow(t, o = {}) {
  const lx = o.light ?? 1;
  // the patch of moonlight on the floor under the window
  const patch = [[1170, 930], [1760, 900], [1840, 1120], [1080, 1120]];
  paint(patch, { fill: OC.moon, fillOp: 26 * lx, bleed: .35, tex: .2, ink: null });
  glow(1460, 940, 420, '#CFE0FF', .22 * lx);
}

function windowNight(t, o = {}) {
  const { wx, wy, ww, wh } = RM, lx = o.light ?? 1;
  // the glass and frame never change: sky, moon, city, sill and curtains are one plate
  if (!plate('room:win' + (o.curtain || '') + (lx < .8 ? ':dim' : ''), 1110, 80, 680, 600, () => windowBody(o))) windowBody(o);
  // the stars twinkle, so they stay live: fewer of them, bigger and dimmer, keeps the same density.
  // The mullions live in the plate, so a star that would sit on one is left out (the positions are
  // hashed, so it is always the same stars that are dropped).
  const mx = wx + ww / 2, my = wy + wh * .42;
  for (let i = 0; i < 10; i++) {
    const x = wx + 20 + hash(i * 7.3) * (ww - 40), y = wy + 12 + hash(i * 3.1) * 210;
    if (Math.abs(x - mx) < 10 || Math.abs(y - my) < 10) continue;
    const tw = .55 + .45 * Math.sin(t * 1.7 + i * 2.2), r = 1.9 + hash(i * 5.7) * 2.7;
    paint(ellPts(x, y, r, r, 6), { fill: OC.cream, fillOp: 200 * tw * lx, ink: null });
  }
  // moon and city light: one flush for both
  const base = wy + wh - 8;
  glowAll([[wx + ww * .7, wy + 80, 130, '#FFF6D8', .5 * lx], [wx + ww / 2, base - 60, 320, '#FF9E4A', .12 * lx]]);
}

// night outside the glass: sky, moon, city block with its lit windows, frame, sill and curtains
function windowBody(o = {}) {
  const { wx, wy, ww, wh } = RM, lx = o.light ?? 1;
  // night outside
  paint(rectPts(wx, wy, ww, wh, 3), { wash: '#141830', tex: .3, ink: null });
  // moon
  paint(ellPts(wx + ww * .7, wy + 80, 44, 44, 24), { wash: OC.moon, fill: '#FFFBEA', fillOp: 120, ink: null });
  // city
  const base = wy + wh - 8;
  const cityCols = ['#1B2140', '#242B4E', '#1A2038'];
  let x = wx - 10;
  for (let i = 0; i < 9; i++) {
    const bw = ww / 7 * (.6 + hash(i * 11.1) * .8), bh = 40 + hash(i * 4.4) * 150;
    paint(rectPts(x, base - bh, bw, bh, 1), { wash: cityCols[i % 3], tex: .3, ink: null });
    for (let k = 0; k < 10; k++) {
      if (hash(i * 31 + k * 7) < .55) continue;
      const gx = x + 6 + hash(k * 3.7 + i) * (bw - 14), gy = base - bh + 10 + hash(k * 9.1 + i * 2) * (bh - 20);
      paint(rectPts(gx, gy, 5, 7, 0), { fill: OC.city, fillOp: 170 * lx, ink: null });
    }
    x += bw + 4;
  }
  // frame
  const fr = 14;
  paint([[...rectPts(wx - fr, wy - fr, ww + fr * 2, fr, 1)], ...[rectPts(wx - fr, wy + wh, ww + fr * 2, fr, 1)]].flat(), { wash: OC.woodDk, tex: .4, ink: null });
  paint(rectPts(wx - fr, wy - fr, fr, wh + fr * 2, 1), { wash: OC.woodDk, tex: .4, ink: null });
  paint(rectPts(wx + ww, wy - fr, fr, wh + fr * 2, 1), { wash: OC.woodDk, tex: .4, ink: null });
  inkLine([[wx - fr, wy - fr], [wx + ww + fr, wy - fr]], 6, '#241F33', 'ink', .2);
  inkLine([[wx - fr, wy + wh + fr], [wx + ww + fr, wy + wh + fr]], 6, '#241F33', 'ink', .2);
  inkLine([[wx - fr, wy - fr], [wx - fr, wy + wh + fr]], 6, '#241F33', 'ink', .2);
  inkLine([[wx + ww + fr, wy - fr], [wx + ww + fr, wy + wh + fr]], 6, '#241F33', 'ink', .2);
  // sill
  paint(rectPts(wx - fr - 16, wy + wh + fr, ww + fr * 2 + 32, 20, 1), { wash: OC.wood, tex: .4, ink: null });
  // mullions
  inkLine([[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], 5, '#2E2740', 'ink', .2);
  inkLine([[wx, wy + wh * .42], [wx + ww, wy + wh * .42]], 5, '#2E2740', 'ink', .2);
  // curtains
  for (const s of [-1, 1]) {
    const cx = s < 0 ? wx - 40 : wx + ww + 40, bx = s < 0 ? wx + 34 : wx + ww - 34;
    const P = [[cx, wy - 60], [bx + s * 12, wy - 30], [bx + s * 6, wy + 120], [bx - s * 10, wy + wh * .7], [bx + s * 30, wy + wh + 30], [cx + s * 46, wy + wh + 50], [cx + s * 30, wy + wh * .4], [cx + s * 6, wy - 20]];
    paint(P, { wash: o.curtain || '#5A3F63', tex: .6, border: .3, ink: null, bleed: .1 });
    inkLine(through(P.slice(0, 5), 5), 2, '#3A2740', 'inkfine', .3);
  }
}

// a soft beam of moonlight / morning sun through the window (world space)
function windowBeam(t, o = {}) {
  const { wx, wy, ww, wh } = RM, a = o.a ?? .1, col = o.col || '#CFE0FF';
  const P = [[wx + 10, wy + 40], [wx + ww - 10, wy + 70], [wx + ww + 190, 1120], [wx - 300, 1120]];
  paint(P, { fill: col, fillOp: 150 * a, bleed: .4, tex: .2, border: .1, ink: null });
}

function deskProp(t, o = {}) {
  if (!plate('room:desk', 690, 600, 670, 396, roomDeskBody)) roomDeskBody();
}

// the desk never moves: one plate
function roomDeskBody() {
  const { deskX: x, deskW: w, deskY: y } = RM;
  const top = [[x, y], [x + w, y - 6], [x + w + 8, y + 26], [x + 6, y + 32]];
  paint(top, { wash: OC.wood, tex: .5, border: .3, ink: null });
  inkLine([[x, y], [x + w, y - 6]], 5, '#3A2A1E', 'ink', .2);
  // drawers / apron
  paint(rectPts(x + 30, y + 32, w - 20, 120, 2), { wash: OC.woodDk, tex: .5, ink: null });
  for (const s of [0, 1]) {
    const dx = x + 60 + s * 300;
    paint(rectPts(dx, y + 48, 240, 86, 2), { wash: OC.wood, tex: .5, border: .3, ink: '#2E2418', sw: 2 });
    paint(ellPts(dx + 120, y + 91, 16, 7, 12), { fill: OC.brass, fillOp: 220, ink: '#3A2A18', sw: 1.4 });
  }
  // legs
  for (const lx of [x + 26, x + w - 34]) {
    paint(rectPts(lx, y + 150, 26, 200, 1), { wash: OC.woodDk, tex: .4, ink: null });
    paint(rectPts(lx - 6, y + 330, 38, 16, 1), { wash: OC.woodDk, ink: null });
  }
}

function guitarProp(t, x, y, s, rot, o = {}) {
  push(); translate(x, y); rotate(rot); scale(s);
  // the guitar itself is one plate, drawn in the guitar's own coordinates; only the flower sticker moves
  if (!plate('room:guitar' + (o.wood || ''), -115, -308, 230, 386, () => guitarBody(o))) guitarBody(o);
  // flower sticker left by her
  if (o.flower !== false) flowerPin(58, -40, 12 + 1.2 * Math.sin(t * 2 + 1), '#FFF0D8', OC.roseLt);
  pop();
}

function guitarBody(o = {}) {
  // body: two lobes
  const body = through([[-96, 0], [-70, -66], [0, -58], [70, -66], [96, 0], [72, 60], [0, 66], [-72, 60]], 5);
  paint(body, { wash: o.wood || '#C98B4E', fill: '#A96A35', fillOp: 40, tex: .4, border: .25, ink: '#2E2217', sw: 3 });
  paint(ellPts(0, -4, 26, 26, 18), { wash: '#3A2A1E', ink: '#20180F', sw: 2 });
  paint(ellPts(0, 38, 30, 9, 12), { wash: OC.woodDk, ink: null });
  // neck
  paint([[-13, -58], [11, -58], [8, -232], [-10, -232]], { wash: '#4A3424', tex: .3, ink: '#20180F', sw: 2 });
  // head
  paint([[-12, -232], [10, -232], [14, -292], [-16, -292]], { wash: '#3A2A1E', ink: '#20180F', sw: 2 });
  for (let i = 0; i < 6; i++) inkLine([[-14 + i * 5 + (i > 2 ? 6 : 0), -246], [-16 + i * 5 + (i > 2 ? 6 : 0), -282]], 1.4, OC.brass, 'inkfine', 0);
  // strings
  for (let i = 0; i < 5; i++) inkLine([[-8 + i * 4, -58], [-6 + i * 4, -230]], .7, '#F6E4B8', 'inkfine', 0);
}

function flowerPin(x, y, r, c1, c2) {
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * TAU - .4;
    paint(ellPts(x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78, r * .62, r * .62, 10), { wash: c1, ink: '#4A2A34', sw: 1.2 });
  }
  paint(ellPts(x, y, r * .46, r * .46, 10), { wash: c2, ink: '#4A2A34', sw: 1.2 });
}

function boxesProp(t) {
  if (!plate('room:boxes', 135, 475, 515, 345, boxesBody)) boxesBody();
}

// three stacked cartons by the door: they never move. The tilt is applied to the points, not with
// rotate(), because a plate bake has to stay in world coordinates.
function boxesBody() {
  const bs = [[150, 600, 250, 190, -.05], [230, 500, 180, 130, .06], [420, 640, 210, 160, .03]];
  for (const [x, y, w, h, r] of bs) {
    const cx = x + w / 2, cy = y + h / 2, co = Math.cos(r), si = Math.sin(r);
    const T = pts => pts.map(([px, py]) => [cx + px * co - py * si, cy + px * si + py * co]);
    paint(T(rectPts(-w / 2, -h / 2, w, h, 2)), { wash: '#B08A5E', tex: .6, border: .3, ink: '#3A2A18', sw: 2 });
    inkLine(T([[-w / 2, -h / 2 + 16], [w / 2, -h / 2 + 16]]), 2, '#4A3320', 'inkfine', .2);
    paint(T(rectPts(-16, -h / 2 - 8, 32, 16, 1)), { fill: '#8A6A46', fillOp: 120, ink: null });
  }
}

// ---------- props ----------
function tinBox(t, x, y, w, lid = 0, o = {}) {
  // an old biscuit tin; lid = 0..1 open
  const h = w * .62;
  paint(rectPts(x, y, w, h, 2), { wash: '#7E8A78', tex: .5, border: .3, ink: '#20241E', sw: 2.4 });
  paint(rectPts(x + 8, y + 10, w - 16, h * .3, 1), { wash: '#E8D6A8', washOp: 60, ink: null });
  // contents
  const inside = clamp(lid * 1.2);
  if (inside > 0) {
    paint(rectPts(x + 16, y + 6, w - 32, h - 12, 2), { wash: '#3A3026', ink: null });
    for (let i = 0; i < 3; i++) paint(rectPts(x + 24 + i * 6, y + 14 + i * 10, w - 56, 44, 2), { wash: '#F1E3C4', washOp: 220, ink: null });
  }
  // lid hinged at back: swings up
  push(); translate(x, y); rotate(-lid * 1.9);
  paint(rectPts(0, -12, w, 16, 2), { wash: '#8E9A86', tex: .4, border: .3, ink: '#20241E', sw: 2.4 });
  paint(rectPts(w * .3, -9, w * .4, 8, 1), { wash: '#D8C48C', washOp: 120, ink: null });
  pop();
  // dust when opening
  if (o.dust && lid > .1) dustPuff(t, x + w / 2, y, o.dust);
}

function letterProp(t, x, y, s, rot, o = {}) {
  push(); translate(x, y); rotate(rot); scale(s);
  const w = 150, h = 96;
  paint(rectPts(-w / 2, -h / 2, w, h, 1.5), { wash: '#F3E6C8', tex: .35, border: .2, ink: '#4A3A28', sw: 2 });
  inkLine([[-w / 2, -h / 2], [0, 6], [w / 2, -h / 2]], 2.2, '#6A5138', 'inkfine', .2);
  // a flower and a few bars of music, drawn (no words)
  flowerPin(-38, 12, 13, '#F7EBD2', OC.rose);
  for (let i = 0; i < 4; i++) inkLine([[2 + i * 13, 26], [8 + i * 13, 8]], 2, '#40342A', 'inkfine', 0);
  inkLine([[-4, 26], [52, 26]], 1.6, '#40342A', 'inkfine', 0);
  if (o.glow) glow(0, 0, 150 * s, '#FFCB6B', o.glow);
  pop();
}

function photoProp(t, x, y, s, rot, o = {}) {
  push(); translate(x, y); rotate(rot); scale(s);
  paint(rectPts(-58, -74, 116, 148, 1.5), { wash: '#F7EFD8', tex: .3, border: .15, ink: '#4A3A28', sw: 2.2 });
  paint(rectPts(-46, -62, 92, 100, 1), { wash: o.sky || '#C9D8E2', tex: .3, ink: null });
  // two small figures, far apart
  const gy = 30;
  paint(rectPts(-34, gy - 34, 26, 34, 1), { wash: o.a || '#C97C5E', ink: '#3A2A22', sw: 1.2 });
  paint(rectPts(8, gy - 30, 24, 30, 1), { wash: o.b || '#F0C8A8', ink: '#3A2A22', sw: 1.2 });
  inkLine([[-46, gy], [46, gy]], 2, '#7A6A4E', 'inkfine', .2);
  inkLine([[-46, 38], [46, 38]], 1.4, '#7A6A4E', 'inkfine', .2);
  if (o.dim) paint(rectPts(-58, -74, 116, 148, 1.5), { wash: '#3A3040', washOp: 90 * o.dim, ink: null });
  pop();
}

function dustPuff(t, x, y, k = 1) {
  for (let i = 0; i < 8; i++) {
    const ph = frac(t * .9 + hash(i * 3.3)), a = (1 - ph) * 200 * k;
    const px = x + (hash(i * 7.1) - .5) * 240 * ph, py = y - 30 - ph * 130 + Math.sin(ph * 6 + i) * 14;
    paint(ellPts(px, py, 6 + 16 * ph, 5 + 12 * ph, 8), { fill: '#E8DEBE', fillOp: a * .5, ink: null });
  }
}

function dustMotes(t, n, x0, y0, x1, y1, seed = 0) {
  n = Math.min(n, 16);   // motes are 2px specks; the eye reads a dozen as a roomful of dust
  for (let i = 0; i < n; i++) {
    const h1 = hash(i * 3.71 + seed), h2 = hash(i * 8.17 + seed * 2), h3 = hash(i * 1.93 + seed * 3);
    const px = lerp(x0, x1, frac(h1 + t * .006 * (.4 + h3))) + Math.sin(t * .7 + i) * 18;
    const py = lerp(y0, y1, frac(h2 + t * .012 * (.3 + h3)));
    paint(ellPts(px, py, 2 + h3 * 2.6, 2 + h3 * 2.6, 6), { fill: OC.cream, fillOp: 90 + 80 * Math.sin(t * 1.3 + i), ink: null });
  }
}

// ---------- cast ----------
// Adult Clawd: worn clay, a scarf, a chipped shoulder.
function scarf(u, sw, t) {
  const P = [[-4.7 * u, -7.5 * u], [-1.6 * u, -7.0 * u], [1.6 * u, -7.05 * u], [4.7 * u, -7.55 * u]];
  paint(ribbon(P, 1.15 * u), { wash: '#7E3B4A', tex: .35, border: .2, ink: '#2A1C24', sw: sw * .9 });
  const tail = [[4.3 * u, -7.4 * u], [5.4 * u, -5.6 * u], [5.0 * u, -4.0 * u]];
  const sw2 = Math.sin(t * 1.1) * .18 * u;
  paint(ribbon([[4.2 * u, -6.7 * u], [5.3 * u + sw2, -5.0 * u], [5.0 * u + sw2 * 1.4, -3.4 * u]], 1.1 * u, .8 * u), { wash: '#7E3B4A', tex: .35, border: .2, ink: '#2A1C24', sw: sw * .8 });
}

function himAdult(x, y, u, t, o = {}) {
  const base = Object.assign({ view: 'q', boilKey: 'himA' + (o.key || '') }, o.pose || {});
  return clawd(x, y, u, Object.assign({}, feel(o.emo || 'sad', t, o.face || {}), {
    col: '#B96A52', dk: '#8A4A38', lt: '#D08A6E', tintK: 0,
    draw: (uu, sw) => { scarf(uu, sw, t); },
    boilKey: 'himA' + (o.key || '')
  }, base));
}

function himTeen(x, y, u, t, o = {}) {
  const base = Object.assign({ view: 'q', boilKey: 'himT' + (o.key || '') }, o.pose || {});
  return clawd(x, y, u, Object.assign({}, feel(o.emo || 'happy', t, o.face || {}), {
    col: '#CE7C5E', dk: '#9C563F', lt: '#E09A7C',
    draw: (uu, sw) => {
      // white collar + tie
      paint([[-3.4 * uu, -8.1 * uu], [-1.4 * uu, -6.6 * uu], [-3.9 * uu, -6.2 * uu]], { wash: OC.cream, ink: '#3A2A22', sw: sw * .6 });
      paint([[3.4 * uu, -8.1 * uu], [1.4 * uu, -6.6 * uu], [3.9 * uu, -6.2 * uu]], { wash: OC.cream, ink: '#3A2A22', sw: sw * .6 });
      paint([[0, -6.9 * uu], [1.1 * uu, -6.2 * uu], [0, -4.6 * uu], [-1.1 * uu, -6.2 * uu]], { wash: '#C8324A', ink: '#3A1A22', sw: sw * .6 });
    },
    boilKey: 'himT' + (o.key || '')
  }, base));
}

// Her: peach block, a bow, soft eyes, always a little warm.
function her(x, y, u, t, o = {}) {
  const base = Object.assign({ view: 'q', boilKey: 'her' + (o.key || ''), hat: 'bow' }, o.pose || {});
  return clawd(x, y, u, Object.assign({}, feel(o.emo || 'happy', t, o.face || {}), {
    col: '#F0BE9E', dk: '#C98872', lt: '#FBDCC6', blush: o.blush ?? .5,
    draw: (uu, sw) => {
      // hair tufts at the top corners + a small ribbon tail
      inkLine([[-4.4 * uu, -8.1 * uu], [-3.2 * uu, -9.3 * uu], [-2.6 * uu, -8.6 * uu]], sw * 1.2, '#5A3A2E', 'ink', .5);
      inkLine([[4.4 * uu, -8.1 * uu], [3.2 * uu, -9.3 * uu], [2.6 * uu, -8.6 * uu]], sw * 1.2, '#5A3A2E', 'ink', .5);
      paint([[-3.2 * uu, -7.9 * uu], [-4.6 * uu, -6.9 * uu], [-3.1 * uu, -6.5 * uu]], { wash: '#5A3A2E', ink: null });
    },
    boilKey: 'her' + (o.key || '')
  }, base));
}

function friendClawd(x, y, u, t, o = {}) {
  return clawd(x, y, u, Object.assign({}, feel(o.emo || 'happy', t, o.face || {}), {
    col: o.col || '#9FB0A6', dk: '#6F8078', lt: '#C2D2C8', view: 'q',
    boilKey: 'fr' + (o.key || '') + (x | 0)
  }, o.pose || {}));
}
