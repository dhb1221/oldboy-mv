// S3 46.51–65.30 · after school: the flower tree, the walk home, the thing he never said.

function streetScene(t, o = {}) {
  paint(rectPts(-60, -60, 2040, 720, 3), { wash: '#F6DFB4', tex: .5, ink: null });
  paint(rectPts(-60, 300, 2040, 360, 3), { wash: '#F9E8C4', washOp: 170, fill: '#FFD79A', fillOp: 40, ink: null });
  // school wall + gate on the left
  paint(rectPts(-40, 330, 520, 350, 3), { wash: '#D9C49A', tex: .5, border: .3, ink: '#6A5034', sw: 3 });
  paint(rectPts(120, 380, 250, 300, 2), { wash: '#4E6B55', tex: .4, ink: '#3A2A18', sw: 3 });
  inkLine([[240, 400], [240, 690]], 5, '#3A2A18', 'ink', .2);
  // ground
  paint(rectPts(-60, 680, 2040, 460, 4), { wash: '#E7C289', tex: .7, ink: null });
  paint([[520, 680], [1960, 650], [1980, 1150], [420, 1150]], { fill: '#F2D49B', fillOp: 70, ink: null });
  for (let i = 0; i < 9; i++) inkLine([[520 + i * 160, 690], [480 + i * 170, 1140]], 1.2, '#B98A54', 'inkfine', .3);
  flowerTree(t, 1520, 700, 1.5, {});
  // dappled light on the ground
  for (let i = 0; i < 12; i++) {
    const px = 700 + hash(i * 3.1) * 900, py = 760 + hash(i * 7.7) * 300;
    paint(ellPts(px, py, 40 + hash(i) * 40, 14 + hash(i * 2) * 10, 10), { fill: '#FFEBC2', fillOp: 60, ink: null });
  }
  petals(t, 26, 900, 90, 1900, 1150, 2, 1);
}

shots([[46.51, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));
  const drift = kk(0, dur);
  camBegin(1000 + 40 * drift, 600, 1.0 + .06 * drift, 0);
  streetScene(t, {});

  const herTurn = kk(1.2, 2.2) * (1 - kk(3.6, 4.6));   // she looks back and calls him
  const shout = kk(1.4, 2.0) * (1 - kk(3.0, 3.8));
  const jog = kk(1.6, 4.2) * (1 - kk(4.8, 6.2));       // he half-runs to catch up
  const try1 = kk(5.2, 5.6) * (1 - kk(6.0, 6.4));
  const try2 = kk(7.0, 7.4) * (1 - kk(7.8, 8.2));
  const tryM = Math.max(try1, try2);                   // he opens his mouth, twice
  const stop = kk(11.8, 12.8);         // she stops and faces him
  const face = kk(13.4, 14.4);
  const speak = kk(14.8, 15.2) * (1 - kk(15.8, 16.4));
  const gone = kk(16.6, dur);

  // she walks a little ahead, then turns
  const hx = 1330 - 30 * stop + 170 * gone;
  her(hx, 940, 30, t, {
    key: 's3h',
    emo: 'happy',
    face: {
      view: (face > .5 || herTurn > .5) ? 'front' : 'q',
      lookX: face > .5 ? -.5 : (herTurn > .5 ? -.3 : .2), lookY: face > .5 ? 0 : -.05,
      eyes: gone > .5 ? 'happy' : (face > .5 ? 'normal' : 'happy'),
      mouth: gone > .5 ? 'smile' : (face > .5 ? 'flat' : 'smile'),
      blush: .5, lid: .05 + .3 * stop
    },
    pose: { rot: -.02 * herTurn, dy: -3 * Math.sin(t * 2.2) * (1 - stop), aL: .5 * stop, aR: .2 * stop }
  });
  // she calls him over — three little marks by her mouth, no words
  if (shout > 0) {
    for (let i = 0; i < 3; i++) {
      const yy = 862 - i * 20 + 4 * Math.sin(t * 7 + i);
      inkLine([[hx + 28, yy], [hx + 54, yy - 7]], 3.4, '#7A4A34', 'inkfine', .35 * shout);
    }
  }

  // he follows, guitar in hand, then stops — mouth open, nothing comes out
  const hbob = Math.sin(t * 2.4) * 2;
  himTeen(760 + 60 * jog + 26 * stop, 960, 31, t, {
    key: 's3b',
    emo: 'shy',
    face: {
      view: 'q', lookX: .8, lookY: face > .5 ? .1 : -.1,
      eyes: speak > .4 ? 'wide' : (face > .5 ? 'normal' : 'normal'),
      mouth: speak > .4 ? 'o' : (tryM > .4 ? 'o' : (face > .5 ? 'wobble' : 'flat')),
      blush: .35 + .6 * face, lid: .12
    },
    pose: { dy: hbob + 5 * face - 4 * Math.abs(Math.sin(t * 9)) * jog, rot: .07 * face, aR: .35 + .45 * face, aL: .5 * face }
  });
  guitarProp(t, 690 + 60 * jog, 940 + 6 * Math.abs(Math.sin(t * 9)) * jog, .62, .1 + .06 * Math.sin(t * 9) * jog, { flower: true });
  // his shadow and hers on the ground, moving closer
  paint(ellPts(lerp(900, 1180, stop), 1050, 150, 26, 20), { fill: '#B98A54', fillOp: 60, ink: null });
  paint(ellPts(hx - 40, 1010, 120, 22, 20), { fill: '#B98A54', fillOp: 60, ink: null });
  camEnd();

  // out: one petal falls toward the water
  const fall = kk(16.9, dur);
  if (fall > 0) {
    const py = lerp(600, 1080, fall), px = lerp(1560, 1580, fall) + Math.sin(fall * 9) * 18;
    paint(ellPts(px, py, 22, 14, 10), { wash: '#FFF1EF', fill: SC.petalDk, fillOp: 120, ink: '#8A4A52', sw: 2 });
  }
}]]);
