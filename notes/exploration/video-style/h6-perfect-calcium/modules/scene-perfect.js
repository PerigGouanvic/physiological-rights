const { seg, eo } = kit;
W.CA = (id, x, y, w, title, rh = 150, fs = 82) => W.slip(id, x, y, w, title, [['Calcium', '2.35', 'mmol/L']], rh, fs);
kit.scene('perfect', { init(kit) { this.D = W.draw(kit, 'perfect', '', '', W.CA('pe', 80, 740, 840, 'Blood test') + '<svg viewBox="0 0 1080 1920">' + W.stamp('pe-n', 'NORMAL', 570, 100) + '</svg>'); this.r = this.D.q('pe-r')[0]; this.n = this.D.q('pe-n')[0]; this.s = W.say(kit, [['Calcium, 2.35.', .1, 2.4], ['Perfect.', 2.6]]); }, render(t) { this.s(t); W.show(this.r, eo(seg(t, .3, .8))); W.thud(this.n, 610, 1130, seg(t, 2.6, 2.9)); } });
