// Décor partagé : soieries du plafond, vagues du comptoir, poussière d'or.
const Decor = (() => {
  const drap = `<svg class="drap" viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true"><path d="M-40 0H1040V60C880 210 720 60 520 170S160 90 -40 190z" fill="#0c1f62"/><path d="M-40 0H1040V30C860 170 700 50 500 128S180 60 -40 140z" fill="#1f45b8"/><path d="M-40 0H1040V12C870 120 720 40 520 96S200 34 -40 98z" fill="#7da3ee"/><path d="M-40 0H1040V0C880 84 700 22 500 66S220 16 -40 62z" fill="#dbe7ff"/><path d="M-40 0H1040V-10C880 52 700 6 500 38S220 0 -40 34z" fill="#12297a"/></svg>`;
  const flot = `<svg class="flot" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true"><path d="M-40 70C120 0 240 120 420 70S760 10 1040 80V260H-40z" fill="#5f8be6"/><path d="M-40 84C120 18 240 134 420 86S760 30 1040 98V260H-40z" fill="#1f45b8"/><path d="M-40 130C160 70 300 170 520 120S840 90 1040 140V260H-40z" fill="#dbe7ff"/><path d="M-40 142C160 84 300 182 520 134S840 106 1040 152V260H-40z" fill="#12297a"/><path d="M-40 186C200 140 380 210 600 176S880 168 1040 190V260H-40z" fill="#071033"/></svg>`;
  // Étincelles et deux gerbes dorées, comme sur la bannière.
  function eclat(cv, gerbes = true) {
    const c = cv.getContext('2d'), calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let W, H, P = [], on = true, f = 0;
    const halo = document.createElement('canvas'); halo.width = halo.height = 64; { const q = halo.getContext('2d'), z = q.createRadialGradient(32, 32, 0, 32, 32, 32); z.addColorStop(0, '#ffe2a066'); z.addColorStop(.3, '#f3bd4d26'); z.addColorStop(1, '#f3bd4d00'); q.fillStyle = z; q.fillRect(0, 0, 64, 64); }
    const taille = () => { const r = Math.min(1.5, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * r; cv.height = H * r; c.setTransform(r, 0, 0, r, 0, 0);
      P = Array.from({ length: Math.round(Math.min(190, 60 + W * H / 6500)) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() ** 2 * 3.4, p: Math.random() * 6.3, v: .6 + Math.random() * 1.9, m: 4 + Math.random() * 12 })); };
    const etoile = (x, y, r, a) => { c.globalAlpha = a; c.beginPath(); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4, k = i % 2 ? r * .28 : r * 2.6; c.lineTo(x + Math.cos(q) * k, y + Math.sin(q) * k); } c.fill(); };
    const gerbe = (x, y, R, t, d) => { const k = Math.min(1, Math.max(0, (t - d) / 1.1)), e = 1 - (1 - k) ** 3; if (!k) return; c.lineCap = 'round';
      for (let i = 0; i < 32; i++) { const q = i * Math.PI / 16, l = R * (i % 2 ? .62 : 1) * e; c.globalAlpha = .55 + .4 * Math.sin(t * 2.4 + i * 1.7); c.setLineDash([R * .07, R * .06]); c.lineWidth = Math.max(1.4, R / 70); c.beginPath(); c.moveTo(x + Math.cos(q) * R * .12, y + Math.sin(q) * R * .12); c.lineTo(x + Math.cos(q) * l, y + Math.sin(q) * l); c.stroke(); }
      c.setLineDash([]); etoile(x, y, R * .07, e); };
    const dessin = ms => { if (!on) return; if (!cv.isConnected) { on = false; return; }
      const t = calme ? 3 : ms / 1000; c.clearRect(0, 0, W, H); c.fillStyle = '#ffe2a0'; c.strokeStyle = '#f7c65c';
      if (gerbes) { const R = Math.min(W, H) * .2; f = f || t; gerbe(W * .15, H * .36, R, t - f, calme ? -2 : .2); gerbe(W * .85, H * .34, R * 1.1, t - f, calme ? -2 : .55); }
      for (const p of P) { if (p.r > 3) { const y = (p.y - t * p.m % H + H) % H, R = p.r * 11; c.globalAlpha = .5 + .5 * Math.sin(t * p.v * .7 + p.p); c.drawImage(halo, p.x - R, y - R, R * 2, R * 2); } const a = (.5 + .5 * Math.sin(t * p.v + p.p)) ** 2; etoile(p.x, (p.y - t * p.m % H + H) % H, p.r, a); }
      c.globalAlpha = 1; if (!calme) requestAnimationFrame(dessin); };
    taille(); addEventListener('resize', () => { if (on) { taille(); if (calme) dessin(0); } }); requestAnimationFrame(dessin);
    return () => { on = false; };
  }
  return { drap, flot, eclat };
})();
