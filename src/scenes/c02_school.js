// S2 20.83–46.51 · the classroom: rubber, earphones, a flower sticker, the bell.
shots([[20.83, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));
  const push = kk(0, dur);
  camBegin(960 + 10 * push, 600 - 6 * push, 1.02 + .1 * push, 0);
  classRoom(t, { k: 1 });
  classDesk(t, 520, 880, 900, {});
  guitarProp(t, 704, 1010, .52, -.28, { flower: false });

  const lookOut = 1 - kk(4.6, 5.6);
  const startle = Math.max(0, 1 - Math.abs(lt - 5.9) / .5);
  const lookDown = kk(10.2, 11.6) * (1 - kk(12.4, 13.4));
  const listen = kk(12.2, 13.4) * (1 - kk(19.8, 20.6));
  const lean = kk(16.6, 18.2) * (1 - kk(20.4, 21.0));
  const stick = kk(16.6, 18.2);          // once it is on the guitar, it stays there
  const bell = kk(21.0, 21.6);
  const rise = kk(21.0, 22.0);
  const leave = kk(21.4, 25.6);          // she packs up and walks out first
  const chase = kk(22.4, 24.4) * (1 - kk(24.8, 25.6));   // two steps after her, then he stops
  const beatSway = Math.sin(t * Math.PI * 2 * (PROJECT.bpm / 60)) * .02 * listen;

  // her: window side, then she gets up and walks out first
  her(1148 + 900 * leave, 1010, 29, t, {
    key: 's2h',
    emo: 'happy',
    face: {
      view: lookOut > .5 ? 'q' : 'front',
      lookX: lookOut > .5 ? .9 : -.35, lookY: lookOut > .5 ? -.3 : .15,
      eyes: listen > .6 ? 'closed' : 'happy',
      mouth: 'smile',
      blush: .45 + .2 * listen, lid: .1 + .25 * listen
    },
    pose: { rot: .03 * (lookOut * 2 - 1) + beatSway, dy: -26 * rise - 4 * leave * Math.abs(Math.sin(leave * 20)), aL: .3 * lean }
  });
  // him: her desk-mate, he stands and takes two steps after her
  himTeen(860 + 130 * chase, 1010, 30, t, {
    key: 's2b',
    emo: 'happy',
    face: {
      lookX: lerp(lerp(.85, .2, startle), .05, lookDown) + .5 * leave,
      lookY: lerp(lerp(-.1, .55, startle), 1, lookDown),
      eyes: startle > .4 ? 'wide' : (listen > .6 ? 'closed' : 'normal'),
      mouth: startle > .4 ? 'o' : (listen > .5 || leave > .3 ? 'smile' : 'flat'),
      blush: .2 + .8 * startle + .5 * lookDown + .4 * listen, squint: 0,
      lid: listen > .5 ? .5 : .05
    },
    pose: { dy: -10 * startle - 12 * rise, sq: -.06 * startle + beatSway, rot: -.02 * startle }
  });

  // the half rubber on the line
  const rub = kk(9.2, 10.4);
  if (rub > 0) rubber(t, lerp(1180, 1000, rub), 862, .9);
  // the shared earphone cord
  if (listen > .05) earphoneCord(t, 1148, 820, 862, 800, listen);
  // the flower sticker, from her fingers onto his guitar body (guitar local 58,-40)
  if (stick > .02) flowerPin(lerp(1010, 727, stick), lerp(880, 982, stick), 15 * stick, '#FFF0D8', OC.roseLt);
  // the bell
  if (bell > 0) {
    const bx = 300 + 6 * Math.sin(t * 26), by = 120;
    paint([[bx - 4, by - 30], [bx + 34, by - 34], [bx + 30, by], [bx + 34, by + 4], [bx - 6, by + 4]], { wash: SC.bell, ink: '#3A2A18', sw: 2.4 });
    drawBellRings(bx + 16, by - 12, bell);
  }
  camEnd();

  // transitions
  flash(.5 * (1 - seg(lt, 0, .5)), '#C98A3C');
  const out = kk(25.0, dur);
  if (out > 0) glow(1080, 700, 300 + 500 * out, '#FFD79A', .7 * out);
}]]);

function drawBellRings(x, y, k) {
  for (let i = 0; i < 3; i++) {
    const r = 40 + i * 26 + 20 * Math.sin(T * 9 + i);
    inkLine(ellPts(x, y, r, r * .8, 18, 8), 2.6, '#8A6A48', 'inkfine', .3);
  }
}
