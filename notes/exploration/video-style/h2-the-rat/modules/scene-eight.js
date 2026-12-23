const { seg, eo, eio, lerp } = kit;
kit.scene('eight', {
  init(kit) { const a = this.a = W.lab54(kit, 'eg', 2, [[26, 'main'], [215]]); this.D = W.draw(kit, 'eight', '', a.svg, a.num + '<div class="tag eg-m" style="left:80px;top:650px;font-size:54px;line-height:1.1">mean of<br>three rats</div>'); a.bind(this.D); this.m = this.D.q('eg-m')[0]; W.src(kit, 'Burns, Mosbach and Schulenberg, 1954', 1480); this.s = W.say(kit, [['Production rose to 215.', .1, 4.9], ['Eight times as much.', 5.1]]); },
  render(t, kit) { this.s(t); const p = eio(seg(t, 1, 4)); this.a.set(kit.start + t, lerp(.1, 1, p), lerp(26, 215, p) + (p >= 1 ? Math.sin(t * 9) * .6 : 0) * 0, lerp(.85, .97, p), lerp(.3, .75, eio(seg(t, 1.6, 5)))); W.show(this.m, eo(seg(t, .6, 1))); this.a.D.k[1].style.opacity = eo(seg(t, 3.9, 4.2)); }
});
