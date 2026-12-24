const { seg, eo } = kit;
kit.scene('ask', {
  init(kit) { this.D = W.draw(kit, 'ask', '', '', W.slip('as', 80, 700, 840, 'Blood test', [['Blood sugar', 'normal'], ['Insulin', '<span class="as-b" style="display:inline-block;width:260px;border-bottom:5px solid var(--main);height:.7em"></span>']], 160, 76)); this.r = this.D.q('as-r'); this.b = this.D.q('as-b')[0]; this.s = W.say(kit, [['Has anyone measured your insulin?', .1]]); },
  render(t) { this.s(t); this.r.forEach((e, i) => W.show(e, eo(seg(t, .3 + i * 1, .8 + i * 1)))); this.b.style.clipPath = 'inset(0 ' + (100 - 100 * seg(t, 1.8, 2.8)).toFixed(1) + '% -10px 0)'; }
});
