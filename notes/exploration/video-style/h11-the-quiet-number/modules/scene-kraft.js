const { seg, eo, eio } = kit, X = [320, 700];
kit.scene('kraft', {
  init(kit) { this.T = X.map((_, i) => W.tube(kit, 'kr' + i, 170, 620)); this.D = W.draw(kit, 'kraft', '', this.T.map((t, i) => '<g transform="translate(' + X[i] + ' 740)"><g class="kr-g">' + t.svg + '</g></g>').join(''), ['blood sugar', 'insulin'].map((w, i) => W.lab(X[i] - 180, 1380, 360, w, 60).replace('class="tag"', 'class="tag kr-l"')).join('')); this.T.forEach(t => t.bind(this.D.root)); this.g = this.D.q('kr-g'); this.l = this.D.q('kr-l'); W.src(kit, 'Crofts and others, 2016', 1480);
    this.s = W.say(kit, [['From the 1970s, a pathologist named Joseph Kraft', .1, 4.2], ['measured both.', 4.4]]); },
  render(t, kit) { this.s(t); [.5, 4.4].forEach((a, i) => { const p = eo(seg(t, a, a + .6)); W.at(this.g[i], 0, -40 * (1 - p)); this.g[i].style.opacity = p; this.T[i].level(.72 * eio(seg(t, a + .4, a + 2))); W.show(this.l[i], p, 0); }); }
});
