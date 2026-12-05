// S7 140.34–160.33 · the roof, the city underfoot, the star that is her.

function nightSky(t, o = {}) {
  paint(rectPts(-60, -60, 2040, 760, 2), { wash: '#161428', tex: .3, ink: null });
  paint([[0, 120], [1920, -40], [1920, 380], [0, 560]], { wash: '#2A2542', washOp: 120, fill: '#3A3452', fillOp: 40, ink: null });
  for (let i = 0; i < 44; i++) {
    const x = hash(i * 1.7) * 1980 - 30, y = hash(i * 4.1) * 520 + 20;
    const tw = .5 + .5 * Math.sin(t * 1.4 + i * .7), big = 1 + 1.6 * hash(i * 9.3);
    paint(ellPts(x, y, (1.6 + tw * 1.4) * big, (1.6 + tw * 1.4) * big, 6), { fill: '#FFF6DC', fillOp: 90 + 120 * tw, ink: null });
  }
  // a soft milky band
  for (let i = 0; i < 40; i++) {
    const x = 200 + i * 42, y = 420 - i * 7 + Math.sin(i * .4) * 18;
    paint(ellPts(x, y, 44, 22, 10), { wash: '#9FB4E8', washOp: 22, ink: null });
  }
  // the moon low
  paint(ellPts(300, 190, 40, 40, 16), { fill: '#F6E9C4', ink: null });
  glow(300, 190, 240, '#9FB4E8', .25);
}

function roofDeck(t, o = {}) {
  // city lights behind a low parapet
  cityFar(t, { y: 900, moon: false });
  paint(rectPts(-60, 820, 2040, 300, 3), { wash: '#241F38', tex: .5, ink: null });
  paint(rectPts(-60, 800, 2040, 40, 2), { wash: '#3A3452', tex: .4, ink: '#161428', sw: 3 });
  for (let i = 0; i < 9; i++) inkLine([[i * 240 - 60, 840], [i * 240 - 20, 1140]], 1.6, '#161428', 'inkfine', .3);
  // a water tank and a vent, dark against the sky
  paint(rectPts(1500, 620, 180, 210, 3), { wash: '#1E1B33', ink: '#12101F', sw: 3 });
  paint([[1490, 620], [1580, 560], [1690, 620]], { fill: '#1E1B33', ink: '#12101F', sw: 3 });
  paint(rectPts(240, 700, 120, 130, 2), { wash: '#211E36', ink: '#12101F', sw: 2.4 });
}

shots([[140.34, function (t, lt, dur) {
  const kk = (a, b) => ease(seg(lt, a, b));
  const up = kk(8.0, 11.0);          // he looks up
  const open = kk(2.4, 4.6);         // palm opens
  const grip = kk(5.0, 6.0);         // closes to a fist
  const again = kk(6.6, 7.8);        // and opens once more
  const spread = Math.max(open * (1 - grip), again);
  const climb = kk(10.6, 14.0);      // the star drifts down
  const land = kk(15.2, 17.2);       // star into his palm
  const spill = kk(17.4, dur);       // light through the fingers

  if (lt < 13.4) {
    // wide: rooftop, night sky, he looks up; the star drifts down to him
    camBegin(960 + 30 * kk(0, 12), 620 - 40 * up, 1.0 + .1 * kk(0, 13), -.02 * up);
    nightSky(t, {});
    roofDeck(t, {});
    himAdult(880, 1010, 30, t, {
      key: 's7a', emo: 'hopeful',
      face: { lookY: -.6 - .4 * up, lookX: .05, eyes: up > .5 ? 'normal' : 'narrow', mouth: 'flat', lid: .1 },
      pose: { rot: -.05 * up, dy: -6 * up }
    });
    if (lt < 9.2) {
      // his hand held up: palm open, then a fist, then open again
      const hx = 916, hy = 884;
      paint(ellPts(hx, hy, 26, 19, 12), { wash: '#B96A52', tex: .3, ink: '#4A2A20', sw: 2 });
      for (let i = 0; i < 4; i++) {
        const a = -2.5 + i * .45;
        const fl = lerp(9, 33, spread);
        inkLine([[hx + Math.cos(a) * 16, hy + Math.sin(a) * 12], [hx + Math.cos(a) * (16 + fl), hy + Math.sin(a) * (12 + fl)]], 6, '#B96A52', 'ink', .35);
      }
      if (spread > .3) inkLine([[hx - 12, hy - 2], [hx + 12, hy + 4]], 2.2, '#8A4A38', 'inkfine', .3 * spread);
    }
    if (climb > 0) {
      const sx = lerp(1420, 900, climb), sy = lerp(180, 700, climb) - 8 * Math.sin(t * 2);
      glow(sx, sy, 150 + 120 * climb, '#FFF1C8', .3 + .35 * climb);
      paint(starPts(sx, sy, 26, 10, 5, .3 * Math.sin(t)), { fill: '#FFF6DC', fillOp: 240, ink: '#E8C98A', sw: 2 });
      if (climb > .5) {
        const a = (climb - .5) / .5;
        inkLine(arcLine(sx, sy + 2, 9 * a, 6 * a, -2.6, -1.5), 2.2, '#A9765E', 'inkfine', .3);
        inkLine(arcLine(sx - 6, sy - 5, 3 * a, 2 * a, -2.4, -1.7), 1.8, '#A9765E', 'inkfine', .3);
        inkLine(arcLine(sx + 6, sy - 5, 3 * a, 2 * a, -2.4, -1.7), 1.8, '#A9765E', 'inkfine', .3);
      }
    }
    camEnd();
  } else {
    // close: an open palm, the star resting in it, light leaking through the fingers
    camBegin(960, 760, 1.8, 0);
    paint(rectPts(-60, -60, 2040, 1200, 2), { wash: '#1E1B33', tex: .3, ink: null });
    cityFar(t, { y: 1080, moon: false });
    const px = 940, py = 800;
    paint(ellPts(px, py, 250, 130, 22), { wash: '#B96A52', tex: .35, ink: '#4A2A20', sw: 4 });
    for (let i = 0; i < 4; i++) inkLine(arcLine(px - 90 + i * 60, py + 40, 46, 30, -2.2, -1.1), 3, '#8A4A38', 'inkfine', .3);
    // faint old scars across the palm
    for (let i = 0; i < 3; i++) inkLine([[px - 120 + i * 90, py - 60], [px - 60 + i * 90, py + 52]], 3, '#8A4A38', 'inkfine', .25);
    // fingers, drawn as a fan of soft strokes
    for (let i = 0; i < 5; i++) {
      const a = -2.5 + i * .38;
      const fx = px + Math.cos(a) * 250, fy = py + Math.sin(a) * 210;
      inkLine([[px + Math.cos(a) * 180, py + Math.sin(a) * 150], [fx, fy]], 26, '#B96A52', 'ink', .3);
      inkLine([[px + Math.cos(a) * 180, py + Math.sin(a) * 150], [fx, fy]], 3, '#7A3A2C', 'inkfine', .3);
    }
    const s = 1 + .2 * Math.sin(t * 3);
    // the star is still in the air when we cut in, and only settles at 15.2–17.2
    const sy = lerp(300, py - 20, ease(seg(lt, 13.4, 15.3)));
    glow(px, sy, 320 * s, '#FFF1C8', .45);
    paint(starPts(px, sy, 62, 24, 5, .2 * Math.sin(t)), { fill: '#FFF6DC', fillOp: 245, ink: '#E8C98A', sw: 3 });
    inkLine(arcLine(px, sy + 6, 16, 11, -2.6, -1.4), 3.6, '#A9765E', 'inkfine', .3);
    inkLine(arcLine(px - 12, sy - 10, 5, 4, -2.4, -1.6), 3, '#A9765E', 'inkfine', .3);
    inkLine(arcLine(px + 12, sy - 10, 5, 4, -2.4, -1.6), 3, '#A9765E', 'inkfine', .3);
    if (land > 0) for (let i = 0; i < 14; i++) {
      const a = -Math.PI * (.1 + .8 * i / 13), r0 = 90 + 20 * spill, r1 = r0 + 150 * spill + 26 * Math.sin(t * 2 + i);
      inkLine([[px + Math.cos(a) * r0, py - 10 + Math.sin(a) * r0], [px + Math.cos(a) * r1, py - 10 + Math.sin(a) * r1]], 3, '#FFF1C8', 'inkfine', .2);
    }
    camEnd();
  }

  // in: stars open out of the pages
  flash(.35 * (1 - seg(lt, 0, .45)), '#FFF6DC');
  // out: the light breaks into dust
  if (spill > 0) {
    for (let i = 0; i < 26; i++) {
      const a = hash(i * 2.2) * Math.PI * 2, r = 60 + 420 * spill * (.4 + hash(i * 5.5));
      paint(ellPts(960 + Math.cos(a) * r, 700 + Math.sin(a) * r * .8, 3.4, 3.4, 6), { fill: '#FFF1C8', fillOp: 200 * (1 - spill * .5), ink: null });
    }
  }
}]]);
