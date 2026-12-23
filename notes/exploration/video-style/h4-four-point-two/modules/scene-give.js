const { seg, eo, eio } = kit;
kit.scene('give', {
  init(kit) { const b = this.b = W.beast(kit, 'giv', 'person', -60, 660, 800, 5), T = this.T = W.tube(kit, 'gv-t', 130, 400), S = this.S = W.stream('gv-s'); this.D = W.draw(kit, 'give', '', W.floor(kit, 1441) + S.svg + b.svg + '<g transform="translate(790 1034)">' + T.svg + '</g>', W.slip('gv-p', 640, 700, 300, 'Potassium', [['', '4.2']], 104, 78) + W.lab(400, 1180, 260, 'muscle, cells', 48).replace('class="tag"', 'class="tag gv-c"') + W.lab(850, 1180, 130, 'blood', 48)); [b, T, S].forEach(o => o.bind(this.D.root)); this.D.q('gv-p-v')[0].parentNode.style.borderTop = 'none'; this.D.q('gv-c')[0].style.display = 'none';
    this.s = W.say(kit, [['When potassium runs short,', .1, 2.9], ['the cells give theirs to the blood.', 3.1]]); },
  render(t, kit) { this.s(t); const T = kit.start + t, p = seg(t, 2.6, 7.6); this.b.set(.96 - .62 * eio(p) , T); this.T.level(.72 + .012 * Math.sin(T * 3) * seg(t, 3, 4) - .1 * Math.sin(Math.PI * seg(t, 1.2, 3.8))); this.S.set(T, [472, 930], 790, 1140, eo(seg(t, 2.4, 3.2)), 0); }
});
