const { seg, eo, eio, lerp } = kit;
kit.scene('report', {
  init(kit) {
    const R = kit.rng(7), x = 100, y = 800, w = 800, h = 560, g = (a, b, c, d, s, col, a2 = 1.6) => W.stroke(W.wob(R, a, b, c, d, a2), s, col);
    let s = '<svg viewBox="0 0 1080 1920"><defs><clipPath id="report-sh"><path d="M' + (x + w) + ' ' + (y + 22) + 'h22v' + h + 'h-' + w + 'v-22h' + (w - 22) + 'Z"/></clipPath></defs>' + W.hatch(R, x, y, w + 22, h + 22, 7, 1.7, 'report-sh')
      + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="fill:var(--card)"/>' + g(x, y, x + w, y, 3.6) + g(x + w, y, x + w, y + h, 3.6) + g(x + w, y + h, x, y + h, 3.6) + g(x, y + h, x, y, 3.6) + g(x + 48, y + 118, x + w - 48, y + 118, 2.4) + g(x + 48, y + 126, x + w - 48, y + 126, 1.2);
    [[210, 90], [170, 70], [240, 110]].forEach(([a, b], i) => { const yy = y + 182 + i * 50; s += g(x + 48, yy, x + 48 + a, yy, 7, 'dash', 1) + g(x + 480, yy, x + 480 + b, yy, 7, 'dash', 1); });
    s += g(x + 48, y + 494, x + 300, y + 494, 7, 'dash', 1) + g(x + 480, y + 494, x + 570, y + 494, 7, 'dash', 1) + '<rect class="report-bar" x="' + (x + 26) + '" y="' + (y + 330) + '" width="' + (w - 52) + '" height="110" opacity=".17" style="fill:var(--second)"/></svg>';
    kit.stage.append(kit.h(W.paper(kit, 'report')));
    this.sheet = kit.h('<div class="art" style="transform-origin:500px 1080px">' + s + '<div class="tag" style="left:148px;top:844px;font-style:normal;font-weight:600;font-size:52px;letter-spacing:5px">LABORATORY REPORT</div><div class="tag" style="left:148px;top:1148px;font-style:normal;font-weight:600;font-size:70px">Magnesium</div><div class="tag report-n" style="right:228px;top:1148px;font-size:74px;font-weight:600;color:var(--accent)">normal</div></div>');
    kit.stage.append(this.sheet, kit.h('<div class="words"><h1 class="line big">Your magnesium test came back normal.</h1></div>'));
    this.bar = kit.stage.querySelector('.report-bar'); this.n = kit.stage.querySelector('.report-n');
  },
  render(t) {
    const a = eo(seg(t, 0, 1.3)); this.sheet.style.transform = 'translateY(' + lerp(46, 0, a).toFixed(2) + 'px) rotate(' + lerp(-3.4, -2, a).toFixed(3) + 'deg)';
    this.bar.setAttribute('width', (748 * eio(seg(t, .9, 1.9))).toFixed(1)); const p = eo(seg(t, 1.75, 2.15)); this.n.style.opacity = p; this.n.style.transform = 'scale(' + lerp(1.25, 1, p).toFixed(3) + ')';
  },
});
