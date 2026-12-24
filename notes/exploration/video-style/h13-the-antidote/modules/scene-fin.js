const { seg, eo } = kit;
kit.scene('fin', { init(kit) { this.D = W.fin(kit, 'The Antidote', '', W.warn('fn-w', 760, 'Suspected overdose?<br>Call poison control now, even without symptoms.', 72)); this.w = this.D.q('fn-w')[0]; }, render(t) { this.D.fin(t); W.show(this.w, eo(seg(t, .4, .8)), 0); } });
