const { seg, eo, eio, lerp } = kit;
kit.scene('study', {
  init(kit) {
    const R = kit.rng(9), x = 85, y = 690, w = 830, k = w / 853, h = 1234 * k, L = (a, b, c, d, s) => W.stroke(W.wob(R, a, b, c, d), s); kit.stage.append(kit.h(W.paper(kit, 'study')));
    // marker strokes, in the capture's pixels: x from, x to, y of the line, moment
    const M = [[506, 776, 855, 3.6], [38, 338, 889, 3.95], [522, 822, 958, 4.5], [38, 582, 992, 4.85]];
    this.c = kit.h('<div class="art" style="transform-origin:0 0"><svg viewBox="0 0 1080 1920"><defs><clipPath id="study-sh"><path d="M' + (x + w) + ' ' + (y + 22) + 'h22v' + h + 'h-' + w + 'v-22h' + (w - 22) + 'Z"/></clipPath></defs>' + W.hatch(R, x, y, w + 22, h + 22, 7, 1.7, 'study-sh') + '</svg>'
      + '<img src="' + kit.assets.url('study.jpg') + '" style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px">'
      + '<svg viewBox="0 0 1080 1920">' + M.map(([a, b, l]) => '<rect class="study-m" x="' + (x + a * k) + '" y="' + (y + (l - 17) * k) + '" height="' + 33 * k + '" width="0" data-w="' + (b - a) * k + '" opacity=".28" style="fill:var(--second)"/>').join('') + L(x, y, x + w, y, 3.6) + L(x + w, y, x + w, y + h, 3.6) + L(x + w, y + h, x, y + h, 3.6) + L(x, y + h, x, y, 3.6) + '</svg></div>');
    this.M = M; this.m = [...this.c.querySelectorAll('.study-m')];
    this.veil = kit.h('<div style="position:absolute;left:0;top:0;width:1080px;height:720px;background:linear-gradient(var(--ground) 84%, transparent)"></div>');
    kit.stage.append(this.c, this.veil, kit.h('<div class="words"><h2 class="line">For example, in a study of 104 cardiac care patients,</h2></div>')); this.w = kit.stage.querySelector('.line');
  },
  render(t) {
    W.show(this.w, eo(seg(t, .3, .8))); const p = eo(seg(t, 0, 1.2)), z = eio(seg(t, 2, 3.5)), s = lerp(1, 1.24, z), cy = lerp(1080, 1590, z), py = lerp(1080, 1130, z);
    this.c.style.transform = 'translate(' + (500 - 500 * s).toFixed(2) + 'px,' + (py - cy * s + lerp(70, 0, p)).toFixed(2) + 'px) scale(' + s.toFixed(4) + ')'; this.veil.style.opacity = seg(t, 1.95, 2.3);
    this.m.forEach((e, i) => e.setAttribute('width', (e.dataset.w * eio(seg(t, this.M[i][3], this.M[i][3] + .45))).toFixed(1)));
  },
});
