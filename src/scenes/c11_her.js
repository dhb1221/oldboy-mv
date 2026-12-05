// S12 241.82–268.35 · she comes back in the light, listens, and leaves a flower.

shots([[241.82, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));
  const come = kk(.6, 4.4);         // she fades in
  const nod = kk(4.6, 9.4);         // the old friends, keeping time
  const flower = kk(9.8, 13.0);     // she puts a flower on his guitar
  const fade = kk(14.4, 19.4);      // she thins out into petals
  const stop = kk(19.8, 22.4);      // he stops, looks up
  const star = kk(22.6, dur);       // the one bright star in the window
  const sway = Math.sin(t * Math.PI * 2 * (PROJECT.bpm / 60) * .5) * .015;

  camBegin(960, 700, 1.24, 0);
  dawnRoom(t, { bright: .9 });

  // him, playing, then still
  himAdult(1180, 1040, 42, t, {
    key: 's12a', emo: 'hopeful',
    face: { lookY: lerp(.8, -.6, stop), lookX: -.15, eyes: stop > .5 ? 'normal' : 'closed', mouth: stop > .5 ? 'flat' : 'smile', lid: .1 + .2 * (1 - stop) },
    pose: { rot: -.02 + sway * (1 - stop), dy: -4 * nod }
  });
  guitarProp(t, 1240, 940, 1.3, -.14, { flower: true });

  // her: the girl from the classroom, sitting across from him — and thinning out
  if (come > .02 && fade < .92) {
    her(600, 1030, 40, t, {
      key: 's12h', emo: 'happy',
      face: { view: 'q', lookX: .9, lookY: .1, eyes: 'closed', mouth: 'smile', blush: .7, lid: .35 },
      pose: { rot: .02 + sway, dy: -6 * (1 - fade), tint: '#FFF1C8', tintK: .85 * Math.max(fade, 1 - come) }
    });
  }
  // the light she is made of
  if (come > 0) glow(600, 860, 420 * come, '#FFF1C8', .35 * (1 - fade));

  // the old friends in the back, nodding
  if (nod > 0) {
    const cols = [['#3A9C98', '#24403C'], ['#6E9F58', '#2A3A20'], ['#C9A053', '#4A3A18'], ['#8A94C0', '#333048']];
    for (let i = 0; i < 4; i++) {
      friendClawd(300 + i * 170, 760, 15, t, {
        key: 's12f' + i, col: cols[i][0], dk: cols[i][1], lt: cols[i][0],
        hat: ['band', 'beanie', 'worn', 'bow'][i],
        face: { eyes: 'closed', mouth: 'smile', blush: .3 },
        pose: { dy: -3 * nod * Math.abs(Math.sin(t * 2 + i)) }
      });
    }
  }
  // the flower she sets on his guitar body (guitar local -33,-12)
  if (flower > 0) flowerPin(lerp(600, 1195, flower), lerp(820, 930, flower), lerp(20, 16, flower), '#FFF0D8', OC.roseLt);
  // petals where her outline was
  if (fade > 0) {
    for (let i = 0; i < 14; i++) {
      const px = 600 + (hash(i * 3.3) - .5) * 380, py = lerp(760 + hash(i * 5.1) * 220, 1080, fade * (.5 + hash(i)));
      paint(ellPts(px + 20 * Math.sin(t + i), py, 13, 8, 10), { fill: '#FFE8E4', fillOp: 200 * (1 - .4 * fade), ink: '#B06070', sw: 1.4 });
    }
  }
  // the window: one star above the dawn, kept inside the frame
  if (star > 0) {
    const sy = 300 + 36 * star;
    glow(1700, sy, 260, '#FFF6DC', .45 * star);
    paint(starPts(1700, sy, 22, 8, 5, .2 * Math.sin(t)), { fill: '#FFF6DC', fillOp: 240, ink: '#E8C98A', sw: 2 });
  }
  camEnd();
  flash(.45 * (1 - seg(lt, 0, .45)), '#FFF1C8');
}]]);
