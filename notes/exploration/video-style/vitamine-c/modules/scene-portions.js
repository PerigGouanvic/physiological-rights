const { seg, eo, eio, ei } = kit;
kit.scene('portions', {
  init(kit) {
    const R = kit.rng(12), Y = 830, BASE = 1330, H = 300, X = [90, 550], wob = (...a) => W.stroke(W.wob(R, ...a), 4.2); let s = '';
    X.forEach((x, k) => { const c = x + 170; let r = ''; for (let y = BASE - H; y < BASE; y += 11) r += W.stroke(W.ripple(R, x + 50, x + 300, y, 2.8, .6), 2, 'accent'); let f = ''; for (let y = Y; y < Y + 110; y += 11) f += W.stroke(W.ripple(R, x, x + 340, y, 2.6, .6), 2, 'accent');
      s += '<clipPath id="por-j' + k + '"><rect class="por-jr" x="' + (x + 73) + '" width="194" y="0" height="0"/></clipPath><g clip-path="url(#por-j' + k + ')"><rect x="' + x + '" y="' + (BASE - H) + '" width="340" height="' + H + '" opacity=".22" style="fill:var(--second)"/>' + r + '</g>'
        + '<clipPath id="por-c' + k + '"><path d="M' + (x + 20) + ' ' + Y + 'H' + (x + 320) + 'L' + (c + 13) + ' ' + (Y + 110) + 'V' + (Y + 165) + 'H' + (c - 13) + 'V' + (Y + 110) + 'Z"/></clipPath><g clip-path="url(#por-c' + k + ')"><g class="por-fu"><rect x="' + x + '" y="' + Y + '" width="340" height="170" opacity=".22" style="fill:var(--second)"/>' + f + '</g></g>'
        + wob(x + 8, Y, x + 332, Y) + wob(x + 20, Y, c - 14, Y + 110) + wob(x + 320, Y, c + 14, Y + 110) + wob(c - 14, Y + 110, c - 14, Y + 165) + wob(c + 14, Y + 110, c + 14, Y + 165)
        + wob(x + 70, BASE - H, x + 70, BASE) + wob(x + 70, BASE, x + 270, BASE) + wob(x + 270, BASE, x + 270, BASE - H)
        + '<path class="por-st" d="M' + c + ' ' + (Y + 165) + 'V' + (BASE - 6) + '" stroke-width="12" stroke-linecap="round" style="stroke:var(--second)" opacity=".7"/>'; });
    let spill = ''; for (const [x, d] of [[X[0] + 14, -1], [X[0] + 326, 1]]) for (let k = 0; k < 4; k++) spill += '<path class="por-sp" d="M' + x + ' ' + (Y - 4) + 'q' + d * (14 + k * 8) + ' ' + 10 + ' ' + d * (18 + k * 9) + ' 90V' + (BASE + 10) + '" pathLength="1" fill="none" stroke-width="' + (6 - k) + '" stroke-linecap="round" style="stroke:var(--second)"/>';
    const drop = 'M0 -20C5 -8 13 0 13 10a13 13 0 0 1 -26 0C-13 0 -5 -8 0 -20Z'; let d = '<path class="por-big" d="' + drop + '" stroke-width=".9" style="fill:var(--second);stroke:var(--main)"/>'; for (let i = 0; i < 8; i++) d += '<path class="por-dr" d="' + drop + '" stroke-width="2.2" style="fill:var(--second);stroke:var(--main)"/>';
    this.D = W.draw(kit, 'portions', '<h2 class="line">Swallowed all at once, much of a dose is lost.</h2><h2 class="line">In small portions, more gets in.</h2>', s + spill + d, W.lab(70, 1345, 380, '40% gets in', 62, 'font-weight:600;font-style:normal') + W.lab(530, 1345, 380, '66% gets in', 62, 'font-weight:600;font-style:normal') + W.lab(70, 1425, 840, '1 gram, three adults. Yung, <i>Life Sciences</i>, 1981', 44));
    const q = c => [...this.D.root.querySelectorAll('.' + c)]; Object.assign(this, { j: q('por-jr'), fu: q('por-fu'), st: q('por-st'), sp: q('por-sp'), big: q('por-big')[0], dr: q('por-dr'), t: q('tag'), Y, BASE, H, X }); this.D.root.style.transform = 'translateY(30px)';
  },
  render(t) {
    const { Y, BASE, H, X } = this; W.show(this.D.lines[0], eo(seg(t, .1, .6))); W.show(this.D.lines[1], eo(seg(t, 5.2, 5.7)));
    const jar = (k, v) => { this.j[k].setAttribute('y', (BASE - H * v).toFixed(1)); this.j[k].setAttribute('height', (H * v).toFixed(1)); };
    const fall = ei(seg(t, 1.1, 1.7)); this.big.style.opacity = seg(t, .7, 1) * (1 - seg(t, 1.66, 1.74)); this.big.setAttribute('transform', 'translate(' + (X[0] + 170) + ' ' + (690 + 150 * fall).toFixed(1) + ') scale(5.4)');
    jar(0, .4 * eio(seg(t, 1.9, 4.3))); this.fu[0].setAttribute('transform', 'translate(0 ' + (170 - 168 * seg(t, 1.62, 1.8) + 168 * eio(seg(t, 2.5, 4.2))).toFixed(1) + ')'); this.st[0].style.opacity = .7 * seg(t, 1.8, 1.95) * (1 - seg(t, 4, 4.3));
    this.sp.forEach((e, i) => { const a = 1.7 + (i % 4) * .08; W.ink(e, eio(seg(t, a, a + .7))); e.style.opacity = t < a ? 0 : .65 * (1 - seg(t, 3.4, 4.4)); });
    let v = 0; this.dr.forEach((e, i) => { const a = 5.8 + i * .5, p = seg(t, a, a + .45); e.style.opacity = p > 0 && p < 1 ? 1 : 0; e.setAttribute('transform', 'translate(' + (X[1] + 170) + ' ' + (720 + 215 * ei(p)).toFixed(1) + ') scale(1.7)'); v += eo(seg(t, a + .5, a + 1.1)) / 8; }); jar(1, .66 * v);
    this.fu[1].setAttribute('transform', 'translate(0 ' + (170 - 80 * seg(t, 6.2, 6.5) + 80 * seg(t, 10, 10.4)).toFixed(1) + ')'); this.st[1].style.opacity = .7 * seg(t, 6.3, 6.5) * (1 - seg(t, 10.1, 10.5)); this.st[1].setAttribute('stroke-width', 6);
    W.show(this.t[0], eo(seg(t, 4, 4.5))); W.show(this.t[1], eo(seg(t, 10.1, 10.6))); W.show(this.t[2], eo(seg(t, 4.3, 4.8)));
  },
});
