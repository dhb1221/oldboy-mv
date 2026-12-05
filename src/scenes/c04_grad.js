// S4 65.30–95.81 · graduation day: three looks back, a letter he never hands over, then the river.

function busSide(t, x, y, k = 0) {
  // a cream bus seen from the side, door open at the left
  paint(rectPts(x, y - 300, 760, 240, 3), { wash: '#EFE2C2', tex: .4, border: .3, ink: '#4A3A28', sw: 4 });
  paint(rectPts(x, y - 60, 760, 60, 2), { wash: '#7E8A78', tex: .4, ink: null });
  for (let i = 0; i < 4; i++) {
    paint(rectPts(x + 90 + i * 160, y - 280, 120, 110, 2), { wash: '#BFD9E8', tex: .2, ink: '#4A3A28', sw: 3 });
  }
  // door
  paint(rectPts(x + 22, y - 290, 56, 230, 2), { wash: '#6E7A6A', tex: .3, ink: '#4A3A28', sw: 3 });
  // wheels
  for (const wx of [x + 140, x + 610]) {
    paint(ellPts(wx, y - 20, 54, 54, 18), { wash: '#3A3228', ink: '#201810', sw: 3 });
    paint(ellPts(wx, y - 20, 20, 20, 12), { wash: '#9A8E78', ink: null });
  }
  if (k > 0) glow(x + 240, y - 200, 260, '#FFD79A', .25 * k);
}

function river(t, o = {}) {
  // world: water from y 1000 down, far bank / city above
  paint(rectPts(-40, -600, 2000, 1620, 3), { wash: '#E8D3AC', tex: .4, ink: null });
  // far bank
  paint(rectPts(-40, 940, 2000, 120, 3), { wash: '#9FB07E', tex: .5, ink: null });
  paint(rectPts(-40, 1010, 2000, 80, 3), { wash: '#7E8F62', tex: .5, ink: null });
  // water
  paint(rectPts(-40, 1040, 2000, 1000, 3), { wash: '#6E8F96', tex: .6, border: .2, ink: null });
  paint(rectPts(-40, 1040, 2000, 240, 3), { wash: '#88A8AC', washOp: 160, tex: .5, ink: null });
  for (let i = 0; i < 26; i++) {
    const y = 1070 + i * 34, x = -40 + hash(i * 3.3) * 160;
    inkLine([[x, y], [x + 220 + hash(i) * 260, y + jit(3)]], 1.8, '#5E7F86', 'inkfine', .2);
  }
  glow(1400, 1080, 420, '#FFDCA8', .3);
  // floating papers, entered from off-screen and drifting right, never wrapping
  const dr = o.dr || 0;
  for (let i = 0; i < 5; i++) {
    const px = -120 + dr * (70 + i * 13) + i * 210, py = 1090 + i * 90;
    push(); translate(px, py); rotate(Math.sin(t + i) * .1);
    paint(rectPts(-34, -22, 68, 44, 2), { wash: '#F6EEDC', tex: .3, border: .2, ink: '#6A5A44', sw: 1.6 });
    inkLine([[-30, -6], [30, -10]], 1, '#8A7A60', 'inkfine', .2);
    pop();
  }
  // the paper boat, drifting on the surface
  push(); translate(520 + dr * 46, 1180); rotate(.03 * Math.sin(t * .7));
  paint([[-46, -8], [46, -8], [28, 22], [-28, 22]], { wash: '#FFF6E2', tex: .3, ink: '#6A5A44', sw: 2.2 });
  paint([[-46, -8], [0, -44], [46, -8]], { wash: '#FFF6E2', tex: .3, ink: '#6A5A44', sw: 2.2 });
  pop();
  // petals on the surface
  for (let i = 0; i < 14; i++) {
    const px = hash(i * 5.1) * 1800 - 40 + dr * (12 + hash(i * 2.3) * 10), py = 1130 + hash(i * 7.7) * 380;
    paint(ellPts(px, py, 13, 8, 8), { wash: '#FFF0EE', fill: SC.petalDk, fillOp: 110, ink: null });
  }
}

function cityAbove(t) {
  paint(rectPts(-40, -640, 2000, 1640, 3), { wash: '#2A3052', tex: .4, ink: null });
  paint(rectPts(-40, -640, 2000, 900, 3), { wash: '#39406A', tex: .4, ink: null });
  for (let i = 0; i < 26; i++) {
    const px = -40 + hash(i * 3.7) * 2000, py = -600 + hash(i * 9.1) * 900;
    paint(ellPts(px, py, 2, 2, 6), { fill: '#FFF3D0', fillOp: 180, ink: null });
  }
  // the city skyline sitting on the horizon at y ~ 980
  let x = -40;
  for (let i = 0; i < 16; i++) {
    const bw = 90 + hash(i * 4.4) * 130, bh = 120 + hash(i * 7.3) * 420;
    paint(rectPts(x, 980 - bh, bw, bh, 2), { wash: i % 3 ? '#1E2440' : '#252C4C', tex: .3, ink: null });
    for (let k = 0; k < 14; k++) if (hash(i * 21 + k) > .45) {
      paint(rectPts(x + 10 + hash(k * 3.1 + i) * (bw - 24), 990 - bh + 16 + hash(k * 5.3 + i) * (bh - 40), 6, 9, 0), { fill: '#FFC77E', fillOp: 200, ink: null });
    }
    x += bw + 10;
  }
  glow(1200, 900, 520, '#FFB86B', .18);
}

shots([[65.30, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));

  if (lt < 11.6) {
    // --- corridor, leaving ---
    camBegin(960, 560, 1.0 + .04 * kk(0, 11.6), 0);
    corridor(t, {});
    // graduates walking out, far side
    for (let i = 0; i < 4; i++) {
      const px = -200 + i * 320 + lt * 46;
      friendClawd(px, 900, 24, t, { col: '#C8B48C', dk: '#9A8663', lt: '#E8D8B4', key: 'g' + i, emo: 'happy', face: { view: 'q' } });
    }
    const lookBack = (lt > 1.6 && lt < 3.2) || (lt > 5.4 && lt < 7.0) || (lt > 9.0 && lt < 10.4);
    her(1180, 960, 30, t, {
      key: 's4h', emo: 'shy',
      face: { view: lookBack ? 'front' : 'q', lookX: lookBack ? -.2 : -.7, eyes: 'normal', mouth: 'flat', blush: .5 },
      pose: { rot: -.04, dy: -3 * Math.sin(t * 2) }
    });
    // suitcase
    paint(rectPts(1240, 880, 70, 90, 3), { wash: '#C97C5E', tex: .4, ink: '#4A2A22', sw: 3 });
    inkLine([[1275, 880], [1275, 856], [1288, 856]], 3, '#4A2A22', 'ink', .2);
    // he runs in, then hides behind the pillar
    const runIn = kk(6.2, 8.4);
    const hide = kk(8.6, 9.4);
    const hisX = lerp(120, 640, runIn) - 90 * hide;
    himTeen(hisX, 990, 30, t, {
      key: 's4b', emo: 'sad',
      face: { view: 'q', lookX: .8, eyes: 'wide', mouth: 'o', blush: .5 },
      pose: { rot: -.06 * hide, dy: -4 * Math.abs(Math.sin(t * 9)) * (1 - hide) }
    });
    // the pillar in front of him, easing in instead of popping
    if (hide > 0) paint(rectPts(560, 120, 150, 900, 3), { wash: '#D9C49A', washOp: 255 * hide, tex: .5, border: .3, ink: '#6A5034', sw: 3 });
    // the letter, held at his side
    if (runIn > .8) letterProp(t, hisX + 46, 900, .8, -.3, { glow: 0 });
    camEnd();
  } else if (lt < 21) {
    // --- the gate: she boards, the bus pulls away, he never hands it over ---
    camBegin(960, 600, 1.02, 0);
    paint(rectPts(-40, 620, 2000, 520, 3), { wash: '#B89468', tex: .7, ink: null });
    paint(rectPts(-40, -40, 2000, 660, 3), { wash: '#F0DFB8', tex: .4, ink: null });
    const board = kk(11.8, 13.0);
    const pull = kk(13.4, 19.0);
    busSide(t, 900 + 760 * pull, 700, 1 - pull);
    // she steps into the doorway before the bus rolls
    if (lt < 13.1) her(lerp(1010, 946, board), 700 - 10 * board, 26, t, {
      key: 's4h2', emo: 'sad', face: { view: 'q', lookX: -1, eyes: 'sad', mouth: 'flat', blush: .4 }
    });
    // his hand comes up, then falls; the letter gets crushed in it
    const hand = kk(11.6, 13.4) * (1 - kk(15.6, 18.6));
    const crush = kk(16.2, 20.6);
    himTeen(700, 780, 28, t, {
      key: 's4b2', emo: 'sad',
      face: { view: 'q', lookX: .9, eyes: 'sad', mouth: 'flat', blush: .3 },
      pose: { dy: -6 * Math.sin(Math.min(1, (lt - 11.6) / 2) * Math.PI), aL: .4 * hand }
    });
    letterProp(t, 660 + 10 * crush, 690 + 10 * crush, .8 - .32 * crush, .1 - .7 * crush, { glow: 0 });
    camEnd();
  } else {
    // --- the river, then tilt up to the city ---
    const tilt = ease(seg(lt, 26.2, 30.4));
    const cy = lerp(1500, 760, tilt);
    camBegin(960, cy, 1.0, 0);
    river(t, { dr: lt - 21 });
    if (tilt > 0) cityAbove(t);
    // a small figure on the near bank, shrinking as we rise
    friendClawd(1560, 1500, 20, t, { col: '#B96A52', dk: '#8A4A38', lt: '#D08A6E', key: 's4f', emo: 'sad', face: { view: 'q', lookX: 1 } });
    camEnd();
    if (tilt > 0) flash(.35 * tilt * (1 - tilt) * 4, '#FFE1B0');
  }
}]]);
