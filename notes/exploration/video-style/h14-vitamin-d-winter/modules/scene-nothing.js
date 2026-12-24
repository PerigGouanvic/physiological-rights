const { seg, eo, eio } = kit;
kit.scene('nothing', {
  init(kit) { this.K = W.skin(kit, 'no', 'nothing', 0, 0, W.LOW); this.K.h.set(0); W.src(kit, 'Webb, Kline and Holick, 1988', 1480); this.l = W.html(kit, '<div class="tag" style="left:80px;top:760px;font-size:46px;line-height:1.1">skin samples,<br>cloudless days</div>');
    this.s = W.say(kit, [['From November through February,', .1, 3.2], ['the sun there made no vitamin&nbsp;D in human skin.', 3.4]]); },
  render(t, kit) { this.s(t); const T = kit.start + t; this.K.sun(210, 1190); W.shine(this.K.r, 1, T); this.K.b.set(T, 1); W.show(this.l, eo(seg(t, 1, 1.5)), 0); }
});
