const { seg, eo } = kit;
W.FOUR = ['Sodium', 'Potassium', 'Urea', 'Glucose'];
kit.scene('blood', {
  init(kit) { this.D = W.draw(kit, 'blood', '', '', W.slip('bl', 80, 680, 840, 'Blood test', W.FOUR.map(n => [n, '']), 134, 74)); this.r = this.D.q('bl-r'); this.h = this.r.map(e => { const m = kit.h('<i style="position:absolute;left:-14px;top:14px;height:106px;width:0;background:var(--second);opacity:.34;border-radius:4px"></i>'); e.prepend(m); return m; }); W.src(kit, 'Bunn and Hooper, 2019', 1480); this.s = W.say(kit, [['A better clue may already be in her blood test.', .1, 4], ['Sodium, potassium, urea, glucose.', 4.2]]); },
  render(t) { this.s(t); this.r.forEach((e, i) => { e.style.opacity = eo(seg(t, .4 + i * .25, .9 + i * .25)); this.h[i].style.width = (800 * eo(seg(t, 4.4 + i * .8, 5 + i * .8))).toFixed(1) + 'px'; }); }
});
