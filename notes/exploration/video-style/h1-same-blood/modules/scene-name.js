const { seg, eo, eio } = kit;
kit.scene('name', {
  init(kit) {
    const n = (k, i) => '<span class="nm-n" style="display:inline-block;font-size:78px;line-height:1;font-weight:600;color:var(--accent);padding:0 12px 10px 0">Laboratory ' + k + '</span>', u = '<b style="font-size:.6em;font-weight:500;font-style:italic"> ng/mL</b>';
    this.D = W.draw(kit, 'name', '', '', W.slip('nma', 80, 690, 840, n(2), [['', ''], ['Vitamin D', '17.1' + u]], 104, 74) + W.slip('nmb', 80, 1080, 840, n(5), [['', ''], ['Vitamin D', '35.6' + u]], 104, 74));
    for (const c of ['nma', 'nmb']) { const r = this.D.q(c + '-r')[0]; r.style.display = 'none'; } this.n = this.D.q('nm-n'); this.s = W.say(kit, [['Keep the name of the laboratory with the number.', .1]]);
  },
  render(t) { this.s(t); this.n.forEach((e, i) => { e.style.clipPath = 'inset(0 ' + (100 - 100 * seg(t, .9 + i * 1.1, 1.8 + i * 1.1)).toFixed(1) + '% 0 0)'; }); }
});
