// the music: the beat falls away at 13.0 (2:00.5), « my body is an ocean now »
const { seg, eo, eio, lerp } = kit;
kit.scene('glass', {
  init(kit) { this.p = W.plant(kit, 'glp', 5); this.g = W.glass(kit, 'glg', 1.15); this.w = W.stream('glw'); let sea = ''; for (let i = 0; i < 24; i++) sea += '<path class="gl-o" d="' + W.ripple(kit.rng(40 + i), -160, 1240, 0, 3 + i * .35, .5 + i * .03) + '" fill="none" stroke-width="' + (1.8 + i * .07).toFixed(1) + '" style="stroke:var(--accent)"/>';
    this.D = W.draw(kit, 'glass', '', '<g class="gl-z"><g class="gl-f">' + W.floor(kit, 1378, 8, -300, 1400) + '</g>' + sea + this.w.svg + this.p.svg + this.g.svg + '</g>'); for (const o of [this.p, this.g, this.w]) o.bind(this.D.root); this.o = this.D.q('gl-o'); this.z = this.D.q('gl-z')[0]; this.f = this.D.q('gl-f')[0];
    this.s = W.say(kit, [['This one is dry too.', .1, 3], ['A full glass.', 3.3, 12.6], ['Same water. Same question.', 23.8, 28.6], ['Another place to look.', 28.9, 33], ['This time, the study finds something.', 33.3]]); },
  render(t, kit) { this.s(t); const T = kit.start + t, out = eio(seg(t, 11.2, 13)), v = 1 - seg(t, 4.2, 10.8), a = -(60 + 38 * (1 - v)) * eio(seg(t, 3, 4.3)) * (1 - eio(seg(t, 10.8, 12))); const lip = this.g.set(800 + 420 * out, 760 - 80 * out, a, v); this.w.set(T, lip, 455, 1130, seg(t, 4.1, 4.6), seg(t, 10.4, 10.9));
    // the plant straightens on the voice, with a little spring, then opens
    const u = seg(t, 12.9, 17.3), r = 1 - Math.pow(1 - u, 2.6), sp = Math.sin(seg(t, 15, 22) * 9) * .03 * (1 - seg(t, 15, 22)), d = .95 * (1 - r) + sp * u, sap = lerp(.05, 1, eio(seg(t, 12.6, 21))), wet = .05 + .87 * seg(t, 4.6, 10.9) - .3 * seg(t, 13, 26), x = lerp(390, 510, eio(seg(t, 11.5, 15)));
    this.p.set(T, { x, y: 1160, s: 1.24 + .02 * eio(seg(t, 13, 30)), d: Math.max(0, d), wet, sap, flower: kit.eo(seg(t, 32.6, 36.4)) });
    const s = eio(seg(t, 12.8, 17)) * (1 - .55 * eio(seg(t, 30, 38))); this.o.forEach((e, i) => { const y = 1330 + i * 9 + i * i * .85; e.setAttribute('transform', 'translate(' + (Math.sin(T * (.5 + i * .012) + i * .55) * (16 + i * 1.6)).toFixed(2) + ' ' + (y + (1 - s) * 90 + Math.sin(T * .9 + i * .5) * (3 + i * .3)).toFixed(2) + ')'); e.style.opacity = (s * (.62 - i * .006)).toFixed(3); }); this.f.style.opacity = 1 - s; },
});
