// S11 215.40–241.82 · before dawn: he takes the guitar out and plays it again.

function dawnRoom(t, o = {}) {
  const br = o.bright ?? 0;
  paint(rectPts(-60, -60, 2040, 860, 2), { wash: mixCol('#4A4468', '#C9899A', .35 + br * .4), tex: .45, ink: null });
  paint(rectPts(-60, -60, 2040, 320, 2), { wash: mixCol('#3A3452', '#E2A48E', .3 + br * .35), tex: .4, ink: null });
  paint(rectPts(-60, 770, 2040, 380, 3), { wash: mixCol('#5A4A44', '#A9765E', .3 + br * .3), tex: .6, ink: null });
  for (let i = 0; i < 11; i++) inkLine([[i * 200 - 40, 772], [i * 200 - 120, 1150]], 1.4, '#4A2A20', 'inkfine', .3);
  // the window, the sky turning rose then gold
  paint(rectPts(1150, 110, 720, 580, 3), { wash: mixCol('#6E7AA8', '#F6C08A', .4 + br * .5), fill: '#FFB86B', fillOp: 30 + 60 * br, tex: .3, ink: '#2A1A18', sw: 4 });
  paint(rectPts(1150, 110, 720, 300, 2), { wash: mixCol('#8A94C0', '#FFD79A', .3 + br * .6), tex: .3, ink: null });
  paint(ellPts(1700, 300, 46, 46, 16), { fill: '#FFF1C8', fillOp: 240, ink: null });
  glow(1700, 300, 360, '#FFD79A', .3 + .3 * br);
  for (let i = 0; i < 4; i++) paint(rectPts(1150 + 10 + i * 150, 120, 16, 560, 2), { fill: '#2A1A18', ink: null });
  inkLine([[1150, 120], [1870, 120]], 6, '#2A1A18', 'ink', .2);
  // the light lying across the floor
  paint([[1150, 700], [1870, 690], [1700, 1080], [760, 1080]], { fill: '#FFD79A', fillOp: 40 + 50 * br, ink: null });
  dustMotes(t, 24, 300, 200, 1900, 900, 11);
}

shots([[215.40, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));
  const bright = kk(19, dur);
  const take = kk(0.6, 4.6);        // guitar out of the case
  const touch = kk(5.2, 7.2);       // his thumb on the old sticker flower
  const strum1 = kk(10.2, 11.6);    // the first string
  const play = kk(15.0, 21.0);      // the strumming
  const sway = Math.sin(t * Math.PI * 2 * (PROJECT.bpm / 60) * .5) * .02 * play;

  camBegin(980 + 20 * bright, 640, 1.12 + .1 * kk(0, dur), -.01 * sway);
  dawnRoom(t, { bright: bright * .8 });
  guitarCase(t, 560, 940, .7, kk(0.4, 1.8));

  himAdult(940, 1030, 44, t, {
    key: 's11a', emo: 'hopeful',
    face: { lookY: lerp(.9, -.1, take), lookX: -.2, eyes: strum1 > .5 ? 'closed' : 'narrow', mouth: play > .4 ? 'smile' : 'flat', lid: .1 + .25 * play },
    pose: { rot: -.03 + sway, dy: -8 * take }
  });
  guitarProp(t, lerp(640, 1000, take), lerp(900, 940, take), lerp(.7, 1.35, take), lerp(.4, -.12, take), { flower: true });
  if (touch > 0) paint(ellPts(lerp(1000, 1078, touch), lerp(950, 886, touch), 22, 14, 10), { fill: '#B96A52', fillOp: 200, ink: '#4A2A20', sw: 2 });

  // the light of the strings, then rings of it
  if (strum1 > 0) {
    paint(ellPts(1010, 880, 40 * strum1, 26 * strum1, 12), { fill: '#FFF1C8', fillOp: 220 * strum1, ink: null });
    glow(1010, 880, 260 * strum1, '#FFD79A', .5 * strum1);
  }
  if (play > 0) {
    for (let i = 0; i < 5; i++) {
      const k = ((t * .45 + i * .2) % 1);
      const r = 60 + k * 700;
      inkLine(ellPts(1010, 880, r, r * .6, 26, 5), 3.2 * (1 - k) + 1, '#FFF1C8', 'inkfine', .25);
    }
  }
  camEnd();
  flash(.5 * (1 - seg(lt, 0, .5)), '#C9899A');
  // out: the rings reach the window, the sky lifts a step
  if (bright > 0) glow(1500, 500, 400 + 500 * bright, '#FFD79A', .3 * bright);
}]]);
