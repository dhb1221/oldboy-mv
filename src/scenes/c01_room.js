// S1 0.00–20.83 · now, night, the old room: he finds the tin.
shots([[0, function (t, lt, dur) {
  const k1 = ease(seg(lt, 0, 9)), k2 = ease(seg(lt, 9.5, 20.2));
  camBegin(lerp(970, 880, k2), lerp(575, 690, k2), lerp(.9, 1.16, k1) * lerp(1, 1.5, k2), 0);

  roomShell(t, { dim: .1 });
  windowNight(t, { light: .9 });
  windowBeam(t, { a: .1 });
  boxesProp(t);
  deskProp(t);
  guitarProp(t, 1450, 880, .9, .06, {});

  // he drags the old tin out from behind the boxes and blows the dust off
  const drag = ease(seg(lt, 4.6, 6.4));
  const puff = ease(seg(lt, 6.2, 7.8));
  const lid = ease(seg(lt, 9.4, 11.0));
  const tx0 = lerp(420, 782, drag), ty0 = lerp(660, 520, drag);
  tinBox(t, tx0, ty0, 200, lid, { dust: lid > .05 ? 1 : 0 });
  if (puff > 0 && puff < 1) dustPuff(t, tx0 + 100, ty0 + 34, .9 * puff);
  // inside: the graduation photo (two squares far apart), a letter, a pressed flower
  const letterOut = ease(seg(lt, 13.4, 15.4));
  const inside = ease(seg(lt, 10.0, 11.6));
  if (inside > 0) {
    photoProp(t, tx0 + 54, ty0 + 52, .28 * inside, -.12, {});
    if (letterOut < .02) letterProp(t, tx0 + 106, ty0 + 68, .3 * inside, .1, { glow: 0 });
    flowerPin(tx0 + 150, ty0 + 40, 12 * inside, '#E8C8B8', '#C9A88A');
  }
  // then the letter comes out of it
  const lx = lerp(tx0 + 106, 900, letterOut), ly = lerp(ty0 + 68, 700, letterOut);
  const lr = lerp(.3, -.06, letterOut);

  // him
  const lean = ease(seg(lt, 3.2, 5.2)) * (1 - ease(seg(lt, 12.5, 14)) * .3);
  const reach = ease(seg(lt, 3.8, 5.6)) * (1 - ease(seg(lt, 8.2, 9.6)));
  const gazeUp = ease(seg(lt, 17.4, 19.2));
  const hold = ease(seg(lt, 17.2, 18.4));
  const emo = 'sad';
  himAdult(560 + 26 * lean, 930, 33, t, {
    key: 'a',
    emo: emo,
    face: { lookX: lerp(lerp(.5, .1, reach), .9, gazeUp), lookY: lerp(lerp(.5, .2, reach), -.35, gazeUp), mouth: lt > 12 && lt < 14 ? 'wobble' : 'flat', blush: .25, lid: .15 + .1 * Math.sin(t * .5), emote: null },
    pose: { rot: -.05 * lean, sq: .02 * lean, aR: -1.15 * reach, aL: .12 * hold }
  });

  // the letter in his hands, held to the chest at the end
  if (letterOut > .02) {
    letterProp(t, lerp(lx, 620, hold), lerp(ly, 742, hold), lerp(lerp(.3, 1.1, letterOut), 1.15, hold), lerp(lr, -.28, hold), { glow: .5 * hold * (1 + .2 * Math.sin(t * 2)) });
  }
  dustMotes(t, 46, 980, 260, 1720, 900, 3);
  camEnd();

  // transitions
  iris(960, 540, lerp(-10, 1600, ease(seg(lt, 0, .85))), '#191527');
  flash(.55 * ease(seg(lt, 18.9, 20.83)), '#C98A3C');
}]]);
