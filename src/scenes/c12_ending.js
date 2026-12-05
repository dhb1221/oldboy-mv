// S13 268.35–285.00 · the doorway, the street, the school gate.
// S14 285.00–300.00 · the desk: the letter stays behind, and the light finds the photo.

function gateAt(x, y, s, open, t) {
  paint(rectPts(x - 260 * s, y - 400 * s, 60 * s, 420 * s, 2), { wash: '#7A6A5A', tex: .4, ink: '#2A1A18', sw: 3 });
  paint(rectPts(x + 200 * s, y - 400 * s, 60 * s, 420 * s, 2), { wash: '#7A6A5A', tex: .4, ink: '#2A1A18', sw: 3 });
  // the two halves of the iron gate, half open
  for (let d = 0; d < 2; d++) {
    const gx = x + (d ? 200 : -200) * s, dir = d ? -1 : 1;
    inkLine([[gx, y - 380 * s], [gx + dir * 170 * s * open, y - 20 * s]], 7 * s, '#2A2438', 'ink', .2);
    for (let i = 0; i < 5; i++) inkLine([[gx + dir * i * 40 * s * open, y - 360 * s + i * 10], [gx + dir * i * 40 * s * open, y]], 3 * s, '#2A2438', 'inkfine', .2);
  }
  // morning light through the gap
  glow(x, y - 260 * s, 360 * s, '#FFF1C8', .3);
}

function morningClass(t) {
  paint(rectPts(-60, -60, 2040, 860, 2), { wash: '#E8D8B4', tex: .45, ink: null });
  paint(rectPts(-60, -60, 2040, 300, 2), { wash: '#F2E6C4', tex: .35, ink: null });
  paint(rectPts(1120, 110, 760, 580, 3), { wash: '#FFEBC2', fill: '#FFF6DC', fillOp: 90, tex: .3, ink: '#5A3A28', sw: 4 });
  paint(ellPts(1760, 260, 40, 40, 14), { fill: '#FFF6DC', ink: null });
  for (let i = 0; i < 4; i++) paint(rectPts(1120 + 10 + i * 175, 120, 16, 560, 2), { fill: '#5A3A28', ink: null });
  paint(rectPts(-60, 740, 2040, 400, 3), { wash: '#C79A63', tex: .6, ink: null });
  for (let i = 0; i < 11; i++) inkLine([[i * 200 - 40, 742], [i * 200 - 120, 1140]], 1.4, '#8A6A48', 'inkfine', .3);
  // long morning light on the floor and up the wall
  paint([[1120, 690], [1880, 680], [1500, 1080], [520, 1080]], { fill: '#FFE3A8', fillOp: 70, ink: null });
  dustMotes(t, 26, 300, 120, 1900, 950, 13);
}

shots([[268.35, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));
  if (lt < 9.0) {
    // the doorway: he looks back once
    camBegin(880 + 30 * kk(0, 9), 640, 1.06 + .06 * kk(0, 9), 0);
    dawnRoom(t, { bright: 1 });
    paint(rectPts(RM.doorX - 40, 150, RM.doorW + 80, 640, 2), { fill: '#2A1A18', ink: '#2A1A18', sw: 3 });
    paint(rectPts(RM.doorX, 170, RM.doorW, 620, 2), { wash: '#9A7A5A', tex: .4, ink: null });
    // light spilling in from the open door
    paint([[RM.doorX, 790], [RM.doorX + RM.doorW, 790], [RM.doorX + RM.doorW + 260, 1080], [RM.doorX - 240, 1080]], { fill: '#FFF1C8', fillOp: 120, ink: null });
    const turn = kk(1.4, 3.4) * (1 - kk(4.6, 6.2));
    const smile = kk(6.0, 7.6);
    himAdult(360, 980, 30, t, {
      key: 's13a', emo: 'hopeful',
      face: { view: turn > .5 ? 'front' : 'q', flip: true, lookX: lerp(-.7, -.05, turn), lookY: .1, eyes: smile > .5 ? 'happy' : 'normal', mouth: smile > .5 ? 'smile' : 'flat', lid: .05 },
      pose: { rot: .02 * turn, dx: 34 * kk(7.2, 9.0) }
    });
    guitarProp(t, 330, 900, .62, .35, { flower: true });
    camEnd();
  } else {
    // the street outside the school, the gate half open
    camBegin(980, 640, 1.04 + .05 * kk(9, 16.65), 0);
    paint(rectPts(-60, -60, 2040, 760, 2), { wash: '#F6E2B8', tex: .4, ink: null });
    paint(rectPts(-60, 700, 2040, 460, 3), { wash: '#E0BE8C', tex: .6, ink: null });
    for (let i = 0; i < 9; i++) inkLine([[i * 220 - 60, 702], [i * 220 - 140, 1140]], 1.4, '#B98A54', 'inkfine', .3);
    // wall + the old tree
    paint(rectPts(-60, 360, 900, 350, 2), { wash: '#D9C49A', tex: .5, ink: '#6A5034', sw: 3 });
    flowerTree(t, 1400, 690, 1.3, {});
    const walkIn = kk(9.0, 13.0);      // up the old street
    const push = kk(13.2, 16.65);      // and the gate gives way
    gateAt(760, 700, 1.0, .5 + .4 * push + .08 * Math.sin(t * .4), t);
    const hx = lerp(240, 520, walkIn) + 200 * push;
    himAdult(hx, 1010, 30, t, {
      key: 's13b', emo: 'hopeful',
      face: { lookX: .6, lookY: .05, eyes: 'normal', mouth: 'flat' },
      pose: { rot: .02 + .04 * push }
    });
    guitarProp(t, hx - 30, 940, .62, .3, { flower: true });
    if (push > .1) glow(760, 480, 300 + 200 * push, '#FFF1C8', .4 * push);
    camEnd();
  }
  flash(.4 * (1 - seg(lt, 0, .4)), '#FFF1C8');
}]]);

shots([[285.00, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));
  const walk = kk(.4, 4.6);
  const put = kk(5.2, 7.6);         // the letter into the drawer
  const leave = kk(8.4, 10.6);      // he steps back, turns
  const blow = kk(11.4, dur);        // wind, the curtain, the photo turning

  camBegin(1060 + 26 * kk(0, dur), 660, 1.3 + .1 * kk(0, dur), 0);
  morningClass(t);
  // the desk by the window: hers
  emptyDesk(t, 560, 470, 760);
  // curtains at the window edge, inside the frame and breathing
  paint([[1650, 120], [1730, 110], [1710, 700], [1630, 700]], { wash: '#FFF3DC', washOp: 150, ink: '#8A6A48', sw: 2 });
  if (blow > 0) paint([[1650 - 30 * blow, 120], [1730, 110], [1670 - 40 * blow, 700], [1610 - 60 * blow, 700]], { wash: '#FFF3DC', washOp: 120, ink: '#8A6A48', sw: 2 });

  himAdult(lerp(1500, 900, walk) - 1150 * leave, 1040, 32, t, {
    key: 's14a', emo: 'bittersweet',
    face: { lookX: lerp(.6, .1, walk), lookY: put > 0 ? .9 : .4, eyes: 'narrow', mouth: 'flat', lid: .15 },
    pose: { dy: 24 * put - 6 * leave, rot: .04 - .1 * leave }
  });
  letterProp(t, lerp(900, 820, put), lerp(760, 640, put), lerp(.9, .5, put), .1 + .3 * put, { glow: 0 });
  flowerPin(1010, 500, 22, '#C98A6A', '#A96A50');
  // the photo on the desk: two small figures, far apart — then the wind turns it over
  const flip = ease(seg(lt, 11.6, 13.4));
  photoProp(t, 700 + 40 * blow, 520 + 10 * blow, .9, .18 * blow + Math.PI * flip);
  if (flip > .5) {
    push(); translate(700 + 40 * blow, 520 + 10 * blow); rotate(Math.PI * flip);
    paint(rectPts(-52, -67, 104, 133, 2), { wash: '#F4E8D2', tex: .5, ink: '#8A6A48', sw: 2.2 });
    pop();
  }
  if (blow > .6) glow(720, 530, 260, '#FFF1C8', .4 * (blow - .6) / .4);
  camEnd();

  // out: to paper
  const fade = kk(13.4, 15);
  if (fade > 0) {
    paint(rectPts(-60, -60, 2040, 1200, 2), { fill: PAL.paper || '#F2E4CC', fillOp: 255 * fade, ink: null });
  }
}]]);
