const { seg, eo, eio, lerp } = kit;
// une tuile de bois, centrée en 0,0
W.tile = (kit, c, l, s = 96, green) => { const R = kit.rng(l.charCodeAt(0)), h = s / 2; let g = ''; for (let k = 0; k < 5; k++) { const y = -h + s * (.14 + k * .18); g += W.stroke(W.wob(R, -h + 7, y, h - 7, y + (R() - .5) * 8, 2.2), 1.3, green ? 'card' : 'fibre', 'opacity=".55"'); }
  return '<g class="' + c + '"><rect x="' + (-h + 5) + '" y="' + (-h + 7) + '" width="' + s + '" height="' + s + '" rx="11" opacity=".2" style="fill:var(--main)"/><rect class="' + c + '-b" x="' + -h + '" y="' + -h + '" width="' + s + '" height="' + s + '" rx="11" stroke-width="4" style="fill:var(--' + (green ? 'second' : 'edge') + ');stroke:var(--main)"/>' + g + W.txt(l, 0, s * .235, s * .72, green ? 'class="' + c + '-g"' : '') + '</g>'; };
W.WORD = 'COLLAGEN'; W.WX = i => 139 + i * 106;
// les huit cases du mot ; hole : la case du G, qui respire
W.slots = (kit, y, c) => [...W.WORD].map((_, i) => W.stroke(W.wob(kit.rng(i + 2), W.WX(i) - 46, y + 62, W.WX(i) + 46, y + 62, 1), 6)).join('') + '<rect class="' + c + '" x="' + (W.WX(5) - 46) + '" y="' + (y - 46) + '" width="92" height="92" rx="11" fill="none" stroke-width="4" stroke-dasharray="13 11" style="stroke:var(--accent)"/>';
const L = 'NLCEOAL', TO = [7, 2, 0, 6, 1, 4, 3];
kit.scene('rack', {
  init(kit) { const R = kit.rng(5); this.D = W.draw(kit, 'rack', '', '<g class="rk-w">' + W.slots(kit, 880, 'rk-h') + '</g><path d="M96 1322H924L948 1392H72Z" stroke-width="5" stroke-linejoin="round" style="fill:var(--card);stroke:var(--main)"/>' + [0, 1, 2, 3].map(k => W.stroke(W.wob(R, 90 - k * 4, 1338 + k * 14, 930 + k * 4, 1338 + k * 14, 1.6), 1.6)).join('') + [...L].map(l => W.tile(kit, 'rk-t', l)).join(''));
    this.t = this.D.q('rk-t'); this.h = this.D.q('rk-h')[0]; this.w = this.D.q('rk-w')[0]; this.s = W.say(kit, [['You have a full rack of letters.', .1, 2.7], ['You need one more.', 2.9]]); },
  render(t) { this.s(t); this.w.style.opacity = eo(seg(t, 1.6, 2.1)); this.h.style.opacity = eo(seg(t, 3.9, 4.3)) * (.65 + .35 * Math.sin(t * 5)); this.t.forEach((e, i) => { const a = 2.1 + TO[i] * .2, p = eio(seg(t, a, a + .8)), q = eo(seg(t, .15 + i * .1, .5 + i * .1)); W.at(e, lerp(510 + (i - 3) * 112, W.WX(TO[i]), p), lerp(1272 - 60 * (1 - q), 880, p) - 60 * Math.sin(Math.PI * p), Math.sin(Math.PI * p) * (i % 2 ? 9 : -9)); e.style.opacity = q; }); }
});
