const { seg, eo, eio, lerp, clamp01 } = kit, B = [110, 700, 810, 640];
// le sucre (trait noir), l'insuline (vert) et les étais qui la font tenir. dessiné jusqu'à pg et pi
W.hold = (kit, id, scene, { g, i, props = 1, line = 0, more = '', html = '' }) => { const G = W.trace(kit, id + 'g', B, g, 9), I = W.trace(kit, id + 'i', B, i, 11, 'second'), U = [.1, .22, .34, .46, .58, .7, .82, .94], X = u => B[0] + B[2] * u, Y = v => B[1] + B[3] * (1 - v);
  const D = W.draw(kit, scene, '', W.axes(kit, id + 'x', B) + (line ? '<path class="' + id + 'h" d="M' + B[0] + ' ' + Y(line) + 'H' + (B[0] + B[2]) + '" fill="none" stroke-width="4" stroke-dasharray="16 13" style="stroke:var(--main)"/>' : '') + (props ? U.map(() => '<g class="' + id + 'p"><path fill="none" stroke-width="7" stroke-linecap="round" style="stroke:var(--accent)"/></g>').join('') : '') + G.svg + I.svg + more, W.lab(B[0] + B[2] - 190, B[1] + B[3] + 10, 190, 'years', 46, 'text-align:right') + html); G.bind(D.root); I.bind(D.root); const P = props ? D.q(id + 'p').map(e => e.firstChild) : [];
  return { D, G, I, X, Y, prop(k, p, fall = 0) { const u = U[k], x = X(u), y0 = Y(i(u)) - 6, y1 = lerp(y0, Y(g(u)) + 12, p); P[k].setAttribute('d', 'M' + x + ' ' + y0.toFixed(1) + 'V' + y1.toFixed(1) + (p > .9 ? 'M' + (x - 22) + ' ' + y1.toFixed(1) + 'H' + (x + 22) : '')); P[k].style.opacity = p > .02 ? 1 - fall : 0; }, U }; };
W.FLAT = u => .7 + .012 * Math.sin(u * 23) + .008 * Math.sin(u * 51); W.CLIMB = u => .1 + .44 * u ** 1.4;
kit.scene('quiet', {
  init(kit) { this.H = W.hold(kit, 'qu', 'quiet', { g: W.FLAT, i: () => 0, props: 0, html: W.lab(140, 790, 400, 'blood sugar', 56, 'text-align:left') }); this.H.I.set(0); this.l = this.H.D.q('tag')[1]; W.src(kit, 'A diagram, not data', 1480); this.s = W.say(kit, [['Blood sugar, normal.', .1, 2.9], ['Year after year.', 3.1]]); },
  render(t) { this.s(t); this.H.G.set(seg(t, .5, 5.6)); W.show(this.l, eo(seg(t, .6, 1.1)), 0); }
});
