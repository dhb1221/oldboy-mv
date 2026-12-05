// S6 121.50–140.34 · the empty classroom at dusk, her old desk, the dried flower.

function roomDusk(t, o = {}) {
  paint(rectPts(-60, -60, 2040, 860, 2), { wash: '#4A4468', tex: .45, ink: null });
  paint(rectPts(-60, -60, 2040, 300, 2), { wash: '#3A3452', tex: .4, ink: null });
  // window wall (right), cool dusk sky
  paint(rectPts(1080, 90, 820, 600, 3), { wash: '#6E7AA8', fill: '#FFB86B', fillOp: 40, tex: .3, ink: '#241F38', sw: 4 });
  paint(rectPts(1080, 90, 820, 300, 2), { wash: '#8A94C0', tex: .3, ink: null });
  paint(rectPts(1080, 390, 820, 300, 2), { wash: '#D8B48A', fill: '#FF9A5A', fillOp: 70, tex: .4, ink: null });
  for (let i = 0; i < 6; i++) paint(rectPts(1090 + i * 100, 110, 18, 560, 2), { fill: '#3A3452', ink: '#241F38', sw: 2 });
  inkLine([[1080, 100], [1900, 100]], 6, '#241F38', 'ink', .2);
  inkLine([[1220, 88], [1200, 700]], 5, '#241F38', 'ink', .2);
  // light from the window across the floor
  paint([[1080, 720], [1900, 700], [1600, 1080], [700, 1080]], { fill: '#FFC97A', fillOp: 55, ink: null });
  // floor
  paint(rectPts(-60, 740, 2040, 400, 3), { wash: '#5A4A44', tex: .6, ink: null });
  for (let i = 0; i < 11; i++) inkLine([[i * 200 - 40, 742], [i * 200 - 120, 1140]], 1.4, '#3A2A28', 'inkfine', .3);
  dustMotes(t, 26, 300, 120, 1900, 900, 3);
}

function emptyDesk(t, x, y, w, o = {}) {
  paint(rectPts(x, y, w, 40, 2), { wash: '#B4885A', tex: .4, ink: '#3A2418', sw: 3 });
  paint(rectPts(x + 10, y + 40, w - 20, 140, 2), { wash: '#8A6039', tex: .4, ink: '#3A2418', sw: 2.4 });
  paint(rectPts(x + 20, y + 54, w - 40, 96, 2), { fill: '#6A4A2C', ink: '#3A2418', sw: 2 });
  inkLine([[x + w / 2, y + 58], [x + w / 2, y + 146]], 2, '#4A3018', 'inkfine', .2);
  paint(rectPts(x + 14, y + 180, 12, 150, 1), { fill: '#7A5434', ink: null });
  paint(rectPts(x + w - 26, y + 180, 12, 150, 1), { fill: '#7A5434', ink: null });
}

shots([[121.50, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));
  if (lt < 9.2) {
    camBegin(900 + 40 * kk(0, 9), 620, 1.0 + .06 * kk(0, 9), 0);
    roomDusk(t, {});
    // rows of empty desks, receding
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const sc = 1 - r * .22, x = 260 + c * 300 * sc + r * 160, y = 800 - r * 90;
      emptyDesk(t, x, y, 290 * sc);
    }
    // a flicker of pages on the far desks
    for (let i = 0; i < 4; i++) paint(rectPts(340 + i * 130, 790 - i * 12 + 4 * Math.sin(t * 1.4 + i), 46, 58, 2), { wash: '#FFF6DC', fillOp: 170, ink: '#8A6A48', sw: 1.6 });
    // he walks up the aisle to the window desk
    const walk = kk(4.0, 8.8);
    const hx = lerp(380, 1180, walk);
    himAdult(hx, 1010, 30, t, {
      key: 's6a', emo: 'sad',
      face: { lookX: .5, lookY: .1, eyes: 'normal', mouth: 'flat' },
      pose: { dx: 3 * Math.sin(walk * 26), rot: -.05 * walk }
    });
    camEnd();
  } else {
    // close: the desk she sat at, a dried flower gone brown, his hand hovering
    const push = kk(9.2, dur);
    camBegin(1180 + 40 * push, 700 + 20 * push, 1.55 + .16 * push, -.02);
    roomDusk(t, {});
    emptyDesk(t, 640, 380, 900);
    // inside the open desk top: the flower she stuck there years ago
    paint(rectPts(700, 430, 780, 74, 2), { fill: '#4A3018', ink: '#2A1A10', sw: 2 });
    flowerPin(1080, 466, 26, '#C98A6A', '#A96A50');
    // his hand
    const hover = kk(11.4, 13.2);
    const lift = kk(15.0, dur);
    const hdX = lerp(1180, 1092, hover);
    const hdY = lerp(620, 480, hover) - 240 * lift;
    paint(ellPts(hdX, hdY, 54, 40, 14), { wash: '#B96A52', tex: .3, ink: '#4A2A20', sw: 2.6 });
    for (let i = 0; i < 3; i++) inkLine([[hdX - 30 + i * 22, hdY + 26], [hdX - 30 + i * 22, hdY + 44]], 2, '#4A2A20', 'inkfine', .2);
    // the dried flower trembles, then the wind takes the papers up
    const wind = kk(14.2, 18.84);
    for (let i = 0; i < 7; i++) {
      const px = 900 + hash(i * 3.3) * 700 + 60 * Math.sin(t * 1.5 + i);
      const py = lerp(560 + hash(i * 7.1) * 260, -120, wind * (.6 + hash(i) * .5));
      paint(rectPts(px, py, 42, 54, 2), { wash: '#FFF6DC', fillOp: 200, ink: '#8A6A48', sw: 1.6 });
    }
    photoProp(t, lerp(980, 1240, wind), lerp(600, -140, wind), lerp(.6, .3, wind), .4 * wind);
    glow(1200, 400, 300 + 260 * wind, '#FFF1C8', .35 * wind);
    camEnd();
    // out: pages keep rising, a few of them begin to shine
    for (let i = 0; i < 5; i++) {
      const st = Math.max(0, wind * 1.2 - i * .12);
      if (st > 0) paint(starPts(600 + i * 260 + 40 * hash(i), 90 + i * 30, 12 * st, 4 * st, 4, 0), { fill: '#FFF6DC', fillOp: 230, ink: null });
    }
  }
}]]);
