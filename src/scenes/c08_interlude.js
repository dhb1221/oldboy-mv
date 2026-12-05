// S8 160.33–178.00 · back in the room: the letter folded, put away in the guitar case.
// S9 178.00–196.46 · moonlight on the wall, sleep, then the block of wood.

function guitarCase(t, x, y, s, lid, o = {}) {
  paint(rrPts(x - 250 * s, y - 60 * s, 500 * s, 120 * s, 46 * s, 2), { wash: '#4A3018', tex: .4, ink: '#241408', sw: 3 });
  if (lid > .01) paint(rrPts(x - 250 * s, y - 60 * s - 110 * s * lid, 500 * s, 110 * s, 42 * s, 2), { wash: '#5A3A1E', tex: .4, ink: '#241408', sw: 3 });
  paint(rectPts(x - 220 * s, y - 40 * s, 440 * s, 78 * s, 2), { fill: '#2A1A10', ink: '#241408', sw: 2 });
  for (let i = 0; i < 3; i++) paint(rectPts(x - 60 * s, y - 26 * s + i * 18 * s, 120 * s, 9 * s, 1), { fill: '#7A5434', ink: null });
  // a little brass catch
  paint(rectPts(x - 20 * s, y - 66 * s, 40 * s, 16 * s, 2), { fill: OC.brass, ink: '#3A2A18', sw: 2 });
}

shots([[160.33, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));
  const push = kk(0, dur);
  camBegin(930 + 30 * push, 640 - 10 * push, 1.1 + .12 * push, 0);
  roomShell(t, { dark: 1 });
  // window with the city: the lights go out, one block at a time
  windowNight(t, { dim: 1 - .5 * kk(0, 10) });
  for (let i = 0; i < 22; i++) {
    const x = 1230 + hash(i * 2.7) * 420, y = 400 + hash(i * 6.1) * 130;
    const off = seg(lt, .8 + i * .22, 1.0 + i * .22);
    if (off < 1) paint(rectPts(x, y, 9, 12, 1), { fill: '#FFC97A', fillOp: 200 * (1 - off), ink: null });
  }
  deskProp(t, {});
  guitarProp(t, 1520, 780, .9, -.1, { flower: true });
  guitarCase(t, 1180, 900, .62, kk(11.2, 12.6) * (1 - kk(14.2, 15.4)));

  himAdult(820, 1000, 26, t, {
    key: 's8a', emo: 'sad',
    face: { lookY: .9, lookX: .2, eyes: 'narrow', mouth: 'flat', lid: .25 },
    pose: { dy: 40, rot: .04 }
  });

  // smooth the letter, fold it
  const flat = kk(5.0, 7.2);
  const fold = kk(7.6, 9.8);
  letterProp(t, lerp(880, 980, flat), lerp(760, 700, fold), lerp(1.05, 1.2, fold), -.06 + .02 * flat, { glow: 1 - fold });
  if (fold > 0) inkLine([[980 - 40, 700 - 50 + 8 * fold], [980 + 40, 700 + 50 - 8 * fold]], 3, '#8A6A48', 'inkfine', .2);
  // the letter goes into the case lining
  const put = kk(10.4, 13.0);
  if (put > 0) {
    const lx = lerp(980, 1180, put), ly = lerp(700, 880, put);
    letterProp(t, lx, ly, lerp(1.2, .5, put), lerp(0, .5, put), { glow: 0 });
  }
  // hand pressed on the closed case
  const press = kk(14.8, 15.8);
  if (press > 0) paint(ellPts(1180, 830 - 4 * press, 46 * press, 26 * press, 12), { wash: '#B96A52', tex: .3, ink: '#4A2A20', sw: 2.4 });
  camEnd();
  flash(.4 * (1 - seg(lt, 0, .4)), '#9FB4E8');
}]]);

shots([[178.00, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));
  camBegin(1000, 640, 1.12 + .06 * kk(0, dur), 0);
  roomShell(t, { dark: 1.3 });
  windowNight(t, { dim: .35 });
  // the moon patch climbs the wall
  const climb = kk(0, 15);
  paint([[1180, 620 - 220 * climb], [1500, 600 - 220 * climb], [1600, 760], [1200, 790]],
    { fill: '#F6E9C4', fillOp: 46, wash: '#F6E9C4', washOp: 18, ink: null });
  dustMotes(t, 30, 200, 120, 1800, 1000, 7);
  deskProp(t, {});
  guitarProp(t, 1620, 830, .95, -.14, { flower: true });

  // he sits down against the wall (6–11), then finally lets his eyes shut (11–15)
  const drop = kk(6.0, 11.0);
  const shut = kk(11.0, 14.6);
  const breathe = Math.sin(t * 1.1) * shut;
  himAdult(760 + 40 * drop, lerp(980, 1060, drop), 26, t, {
    key: 's9a', emo: 'sleepy',
    face: { lookY: lerp(-.2, .5, drop), lookX: lerp(-.4, .1, drop), eyes: shut > .5 ? 'closed' : 'narrow', mouth: 'flat', lid: .2 + .55 * shut },
    pose: { dy: lerp(-10, 70, drop) + 2.4 * breathe, rot: lerp(0, .05, drop) }
  });
  // the moon reaches the block of wood on the desk
  const reach = kk(15.2, dur);
  paint(rectPts(980, 660, 180, 120, 3), { wash: '#C9A882', tex: .5, ink: '#5A3A1E', sw: 3 });
  for (let i = 0; i < 5; i++) inkLine([[990, 676 + i * 22], [1150, 672 + i * 22 + 3 * Math.sin(i)]], 1.6, '#8A6A48', 'inkfine', .25);
  if (reach > 0) {
    paint(ellPts(1070, 720, 60 + 40 * reach, 30 + 20 * reach, 14), { fill: '#FFF6DC', fillOp: 90 * reach, ink: null });
    glow(1070, 720, 200 * reach, '#F6E9C4', .35 * reach);
  }
  camEnd();
  flash(.35 * (1 - seg(lt, 0, .4)), '#F6E9C4');
}]]);
