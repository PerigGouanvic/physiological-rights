const { seg, eo, eio, lerp } = kit;
kit.scene('four', {
  init(kit) { const a = this.a = W.lab54(kit, 'fo', 7, [[26, 'main'], [116], [215, 'main']]); this.D = W.draw(kit, 'four', '', a.svg, a.num + '<div class="tag fo-m" style="left:80px;top:650px;font-size:54px;line-height:1.1">pentobarbital,<br>mean of<br>two rats</div>'); a.bind(this.D); this.m = this.D.q('fo-m')[0]; W.src(kit, 'Burns, Mosbach and Schulenberg, 1954', 1480); this.s = W.say(kit, [['With another drug, it rose more than four times.', .1]]); },
  render(t, kit) { this.s(t); const p = eio(seg(t, 1, 3.4)); this.a.set(kit.start + t, lerp(.1, .5, p), lerp(26, 116, p), lerp(.85, .93, p), lerp(.3, .55, p)); W.show(this.m, eo(seg(t, .5, .9))); this.a.D.k[1].style.opacity = eo(seg(t, 3.3, 3.6)); }
});
