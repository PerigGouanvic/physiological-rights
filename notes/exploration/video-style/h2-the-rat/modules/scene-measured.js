const { seg, eo, eio } = kit;
kit.scene('measured', {
  init(kit) { const a = this.a = W.lab54(kit, 'ms', 2, [[26]]); this.D = W.draw(kit, 'measured', '', a.svg, a.num + '<div class="tag ms-m" style="left:80px;top:650px;font-size:54px;line-height:1.1">mean of<br>four rats</div>'); a.bind(this.D); this.m = this.D.q('ms-m')[0]; W.src(kit, 'Burns, Mosbach and Schulenberg, 1954', 1480); this.s = W.say(kit, [['In 1954, three chemists measured how much.', .1, 3.5], ['26 milligrams per kilogram, every day.', 3.7]]); },
  render(t, kit) { this.s(t); const p = eio(seg(t, 3.7, 4.9)); this.a.set(kit.start + t, .1, 26 * p, .85); this.a.y.forEach(e => { e.style.opacity = eo(seg(t, 1, 1.5)); }); W.show(this.m, eo(seg(t, 3.9, 4.4))); this.a.D.k[0].style.opacity = eo(seg(t, 4.8, 5.1)); }
});
