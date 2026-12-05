// S5 95.81–121.50 · the city at night: the footbridge, the photo, the platform, the geese.

function cityFar(t, o = {}) {
  const base = o.y ?? 700;
  paint(rectPts(-80, -80, 2080, base + 80, 2), { wash: '#241F38', ink: null, tex: .4 });
  for (let i = 0; i < 16; i++) {
    const x = -60 + i * 130 + hash(i * 2.3) * 40, w = 70 + hash(i * 5.1) * 60, h = 120 + hash(i * 3.7) * 380;
    const col = i % 3 === 0 ? '#2E2947' : (i % 3 === 1 ? '#272238' : '#332D4E');
    paint(rectPts(x, base - h, w, h, 2), { wash: col, ink: null, tex: .3 });
    for (let r = 0; r < Math.floor(h / 84); r++) for (let c = 0; c < Math.floor(w / 60); c++) {
      if (hash(i * 31 + r * 7 + c) > .42) paint(rectPts(x + 14 + c * 60, base - h + 24 + r * 84, 18, 22, 1), { fill: i % 2 ? '#FFC97A' : '#FFE2A8', fillOp: 90 + 80 * hash(i + r + c), ink: null });
    }
  }
  const mg = o.moon === false ? 0 : 1;
  if (mg) { paint(ellPts(1620, 210, 54, 54, 18), { fill: '#F6E9C4', fillOp: 240, ink: null }); glow(1620, 210, 300, '#9FB4E8', .28); }
  for (let i = 0; i < 24; i++) paint(ellPts(hash(i * 1.7) * 1920, hash(i * 4.3) * 460, 2.6, 2.6, 6), { fill: '#FFF6DC', fillOp: 160, ink: null });
}

function bridgeDeck(t, o = {}) {
  // railing across the middle, city hanging behind it
  paint(rectPts(-60, 760, 2040, 46, 3), { wash: '#4A4468', tex: .4, border: .4, ink: '#1B1830', sw: 3 });
  paint(rectPts(-60, 806, 2040, 300, 3), { wash: '#2A2542', tex: .5, ink: null });
  for (let i = 0; i < 14; i++) {
    const x = 40 + i * 150;
    inkLine([[x, 806], [x + 4, 380]], 5, '#1B1830', 'ink', .2);
    inkLine([[x, 600], [x + 6, 806]], 3.4, '#4A4468', 'ink', .2);
  }
  inkLine([[-60, 380], [2000, 396]], 7, '#1B1830', 'ink', .2);
  // wet reflections
  for (let i = 0; i < 10; i++) paint(ellPts(100 + i * 190, 900 + hash(i) * 120, 90, 8, 12), { fill: '#FFC97A', fillOp: 40, ink: null });
}

function walker(x, y, u, t, o = {}) {
  friendClawd(x, y, u, t, { key: 'wk' + o.k, col: o.col || '#3A3452', dk: '#241F38', lt: '#4A4468', hat: o.hat, face: { eyes: 'blank', mouth: 'flat' }, pose: { dx: Math.sin(t * 1.6 + o.k) * 3 } });
}

function platformSet(t, o = {}) {
  paint(rectPts(-60, -60, 2040, 900, 2), { wash: '#221E36', tex: .4, ink: null });
  // canopy
  paint([[80, 120], [1900, 60], [1900, 210], [80, 260]], { wash: '#332D4E', tex: .4, ink: '#171428', sw: 3 });
  for (let i = 0; i < 4; i++) { const x = 240 + i * 460; paint(rectPts(x, 250, 26, 560, 2), { fill: '#2A2542', ink: '#171428', sw: 2.4 }); }
  // floor + edge
  paint(rectPts(-60, 800, 2040, 340, 3), { wash: '#3A3452', tex: .5, ink: null });
  paint(rectPts(-60, 792, 2040, 18, 2), { fill: '#C9A053', fillOp: 150, ink: null });
  for (let i = 0; i < 12; i++) inkLine([[i * 180, 800], [i * 180 - 60, 1140]], 1.4, '#2A2542', 'inkfine', .3);
  // hanging lamps
  for (let i = 0; i < 5; i++) { const x = 160 + i * 400; glow(x, 300, 220, '#FFD79A', .22); }
}

shots([[95.81, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));
  if (lt < 12.2) {
    // --- the footbridge
    camBegin(1000 + 20 * kk(0, 12), 640, 1.04 + .05 * kk(0, 12), 0);
    cityFar(t, { y: 780 });
    bridgeDeck(t);
    // strangers crossing, one couple passing
    walker(300 + 210 * lt, 880, 17, t, { k: 1 });
    walker(1180 - 120 * lt, 900, 16, t, { k: 2 });
    walker(1500 + 160 * lt, 880, 15, t, { k: 3 });
    friendClawd(760 + 70 * lt, 860, 18, t, { key: 'cp1', col: '#4A4468', dk: '#2A2542', lt: '#5A5478', hat: 'band', face: { eyes: 'normal', mouth: 'smile', lookX: .3 }, pose: { dx: 2 } });
    friendClawd(860 + 70 * lt, 860, 18, t, { key: 'cp2', col: '#5A5478', dk: '#332D4E', lt: '#6A6488', hat: 'bow', face: { eyes: 'happy', mouth: 'smile', lookX: -.3, blush: 1 }, pose: { dx: -2 } });
    // him: standing at the rail
    himAdult(980, 890, 24, t, { key: 's5p', emo: 'thinking', face: { lookX: .1, lookY: .2, eyes: 'normal', mouth: 'flat' }, pose: { rot: .02 } });
    // the photo slips out and falls
    const drop = kk(5.0, 6.0);
    const bend = kk(6.6, 8.0) * (1 - kk(9.4, 10.4));
    if (drop < 1) photoProp(t, 940 + 40 * drop, lerp(820, 880, drop), lerp(.9, .55, drop), .4 * drop);
    else if (bend > 0) {
      photoProp(t, 940, 880, .55, .1);
      himAdult(980, 890, 24, t, { key: 's5p', emo: 'thinking', face: { lookY: 1, eyes: 'narrow', mouth: 'flat' }, pose: { dy: 46 * bend, rot: .3 * bend, dx: -20 * bend } });
    }
    if (lt > 8.2 && lt < 10.4) { // he blows the dust off it
      const puff = kk(8.2, 9.4);
      dustPuff(t, 946 - 26 * puff, 856, .9 * puff);
    }
    if (lt > 9.6) {
      // he holds the photo up — pick it up into his hand
      photoProp(t, 1010, 800, .5, -.05);
      // his thumb stops on her square
      const th = kk(10.0, 11.4);
      if (th > 0) paint(ellPts(1018 + 6 * th, 806, 9, 6, 8), { fill: OC.peach, fillOp: 230, ink: '#4A2A20', sw: 1.8 });
    }
    camEnd();
  } else if (lt < 22.4) {
    // --- the platform
    const pull = kk(17.6, 22.4);
    camBegin(1000 + 30 * pull, 620, 1.0 + .06 * pull, 0);
    platformSet(t, {});
    // the train slides in from the right, then leaves to the left
    const inX = lerp(1500, 980, kk(12.6, 16.4));
    const outX = lerp(980, -1500, pull);
    const tx = inX + outX;
    trainSide(t, tx, 700, 1);
    for (let i = 0; i < 2; i++) {
      const fx = tx + 120 + i * 150;
      friendClawd(fx, 520, 13, t, { key: 'fr' + i, col: i ? '#3A9C98' : '#6E9F58', dk: '#24403C', lt: '#5AB4B0', hat: i ? 'band' : 'beanie', face: { eyes: 'happy', mouth: 'smile' }, pose: { aR: 1.5 + .5 * Math.sin(t * 4 + i), dx: Math.sin(t * 3 + i) * 4 }, walk: .6 });
    }
    himAdult(700, 940, 20, t, { key: 's5q', emo: 'bittersweet', face: { lookX: .6, eyes: 'normal', mouth: 'flat' }, pose: { dx: -6 * pull } });
    if (pull > .7) { // platform empties, wind
      for (let i = 0; i < 5; i++) inkLine([[200 + i * 320, 700 + 20 * Math.sin(t * 2 + i)], [380 + i * 320, 690]], 2, '#8A86A8', 'inkfine', .3);
    }
    camEnd();
  } else {
    // --- the geese, alone: the camera follows them up
    const gs = ease(seg(lt, 22.4, dur));
    camBegin(940, 520 - 40 * gs, 1.1, 0);
    paint(rectPts(-60, -60, 2040, 1200, 2), { wash: '#1E1B33', ink: null, tex: .35 });
    cityFar(t, { y: 900 + 70 * gs, moon: false });
    himAdult(820, 1010, 30, t, { key: 's5r', emo: 'hopeful', face: { lookY: -1, eyes: 'normal', mouth: 'smile' }, pose: { rot: -.04 } });
    geese(lerp(-220, 1500, gs), 300 - 70 * gs, 1.05 + .25 * gs);
    camEnd();
  }
  // in: lights rise out of the water
  flash(.45 * (1 - seg(lt, 0, .5)), '#FFC97A');
  // out: the geese sweep up into pages
  const up = kk(24.1, dur);
  if (up > 0) { for (let i = 0; i < 6; i++) paint(rectPts(300 + i * 260, 500 - 420 * up * (1 + i * .1), 40, 54, 2), { wash: '#FFF6DC', fillOp: 200, ink: '#8A6A48', sw: 1.6 }); }
}]]);

function trainSide(t, x, y, s) {
  paint(rectPts(x, y - 320 * s, 1100 * s, 330 * s, 3), { wash: '#3A4468', tex: .4, ink: '#161428', sw: 3 });
  paint(rectPts(x, y - 40 * s, 1100 * s, 40 * s, 2), { fill: '#2A2542', ink: '#161428', sw: 2.4 });
  for (let i = 0; i < 6; i++) {
    const wx = x + 60 * s + i * 170 * s;
    paint(rectPts(wx, y - 280 * s, 120 * s, 120 * s, 2), { wash: '#7E6B52', fill: '#FFD79A', fillOp: 150, ink: '#161428', sw: 2.4 });
  }
  for (let i = 0; i < 3; i++) paint(ellPts(x + 160 * s + i * 380 * s, y + 6 * s, 34 * s, 34 * s, 12), { fill: '#161428', ink: null });
}

function geese(x, y, s) {
  for (let i = 0; i < 7; i++) {
    const gx = x + i * 60 * s, gy = y + Math.abs(3 - i) * 26 * s;
    inkLine([[gx - 24 * s, gy], [gx - 6 * s, gy - 12 * s], [gx, gy]], 3.4 * s, '#E8E4F4', 'ink', .3);
    inkLine([[gx, gy], [gx + 6 * s, gy - 12 * s], [gx + 24 * s, gy]], 3.4 * s, '#E8E4F4', 'ink', .3);
  }
}
