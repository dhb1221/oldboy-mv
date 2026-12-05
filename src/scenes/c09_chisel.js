// S10 196.46–215.40 · the chisel: what life shaved off, and the light he kept.

function woodGrain(t, x, y, w, h, col, o = {}) {
  paint(rectPts(x, y, w, h, 3), { wash: col, tex: .5, ink: null });
  for (let i = 0; i < Math.floor(h / 16); i++) {
    inkLine([[x + 10, y + 8 + i * 16], [x + w - 10, y + 6 + i * 16 + 4 * Math.sin(i * .7 + t * .3)]], 2.2, '#6B3A28', 'inkfine', .45);
  }
  for (let i = 0; i < 3; i++) {
    const kx = x + w * (.3 + .22 * i), ky = y + h * (.34 + .2 * i);
    paint(ellPts(kx, ky, 22, 13, 14), { wash: '#5E3324', washOp: 210, ink: '#4A2418', sw: 2 });
    paint(ellPts(kx, ky, 9, 6, 12), { wash: '#3E2016', ink: null });
  }
}

shots([[196.46, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));
  const out = kk(5.2, 9.4);          // the pull-back reveal
  const stop = kk(10.6, 13.6);       // the blade stops
  const cut = kk(13.8, 15.6);        // the corner comes off
  const touch = kk(15.8, dur);       // hand to the chest, light

  // camera: 0–5.2s inside the grain, then pull back to his shoulder (zoom 1.8→1.05)
  camBegin(1210 - 70 * out, 780 + 5 * out, 1.8 - .75 * out, -.02 * out);
  roomShell(t, { dark: 1.6 });
  windowNight(t, { dim: .2 });

  // him, big, standing in the dark — the block is his own body
  himAdult(960, 1010, 64, t, {
    key: 's10a', emo: 'sad',
    face: { lookX: .55 * (1 - stop) + .18, lookY: .62 * (1 - touch), eyes: stop > .5 ? 'narrow' : 'normal', mouth: lt > 9.4 && lt < 11 ? 'wobble' : 'flat', lid: .25, emote: null },
    pose: { rot: -.02 }
  });
  // the shaved plane on his right shoulder, a flat facet
  paint([[1140, 700], [1290, 726], [1250, 862], [1112, 838]], { wash: '#8A4A38', fill: '#4A2A20', fillOp: 90, tex: .4, ink: '#2A1A10', sw: 3 });
  // 0–5.2s the same wood fills the frame: as the camera pulls back the slab
  // shrinks onto his shoulder, so the block turns out to be him
  const pw = lerp(1120, 178, out), ph = lerp(640, 162, out);
  woodGrain(t, 1201 - pw / 2, 781 - ph / 2, pw, ph, '#8A4A38');
  if (cut > 0) {
    // the corner that falls away
    const fy = 862 + 300 * cut;
    paint([[1112, 838], [1250, 862], [1216, 940], [1090, 912]], { wash: '#B96A52', tex: .4, ink: '#4A2A20', sw: 3 });
    paint(ellPts(1180, fy, 30, 12, 10), { fill: '#2A1A10', fillOp: 60, ink: null });
  }
  // the chisel: a blade and a wooden handle, riding the wood at first
  const bx = lerp(1330, 1140, seg(lt, 0, 5)) + 40 * Math.sin(t * .6) * (1 - stop);
  const by = lerp(700, 790, seg(lt, 0, 5)) - 6 * Math.sin(t * .9);
  paint([[bx, by], [bx + 160, by + 26], [bx + 150, by + 70], [bx - 8, by + 44]], { wash: '#8A94A8', tex: .3, ink: '#2A2438', sw: 2.6 });
  paint(rectPts(bx + 150, by + 26, 150, 44, 2), { wash: '#8A6039', tex: .4, ink: '#3A2418', sw: 2.6 });
  // his hand on the handle: he is the one holding the blade to himself
  if (out > .25) {
    const hx = bx + 250, hy = by + 52;
    paint(ellPts(hx, hy, 46, 32, 14), { wash: '#B96A52', tex: .3, ink: '#4A2A20', sw: 2.4 });
    for (let i = 0; i < 3; i++) {
      inkLine(arcLine(hx - 14 + i * 12, hy - 12, 12, 8, -1.2, .3), 2.4, '#7A3A2C', 'inkfine', .3);
    }
  }
  // curls of shavings
  for (let i = 0; i < 5; i++) {
    const cx = 1180 + 60 * Math.sin(i * 2 + t * .8), cy = 860 + i * 34 + 120 * cut * (1 + i * .2);
    inkLine(arcLine(cx, cy, 46, 20, -1.4 - i * .5, -1.4 - i * .5 + 1.7), 3, '#C9A882', 'inkfine', .4);
  }
  if (touch > 0) {
    // hand drawn up to his chest, the light under it
    paint(ellPts(1000, lerp(1000, 700, touch), 60 + 30 * touch, 40 + 20 * touch, 14), { wash: '#B96A52', tex: .3, ink: '#4A2A20', sw: 2.6 });
    const pul = .5 + .5 * Math.sin(t * 2.2);
    glow(1010, 706, 180 + 70 * pul, '#FFC97A', .5 * touch);
    paint(ellPts(1010, 706, 40 * touch, 30 * touch, 12), { fill: '#FFF1C8', fillOp: 210 * touch, ink: null });
  }
  camEnd();
  flash(.35 * (1 - seg(lt, 0, .4)), '#F6E9C4');
}]]);
