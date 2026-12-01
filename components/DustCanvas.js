import { useEffect, useRef } from "react";

// Souffle de poussière qui se change en pixels (fond du hero).
// Un nuage dense part du bas à gauche, file sous la bande de repères et remonte le long
// du portrait ; en avançant, la poussière se disperse et se change en pixels.
// Deux calques : le nuage, dessiné une seule fois, et la poussière fine qui dérive par-dessus
// (repoussée par le pointeur). Couleurs lues dans les variables CSS (suit le thème).
// Image fixe si l'utilisateur réduit les animations ou sur téléphone.

// Générateur pseudo-aléatoire à graine : le nuage garde la même forme à chaque visite
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Bruit de valeur 2D et somme d'octaves : donne au nuage ses volutes
function makeNoise(rand) {
  const v = new Float32Array(256 * 256);
  for (let i = 0; i < v.length; i++) v[i] = rand();
  const g = (i, j) => v[((j & 255) << 8) | (i & 255)];
  const n = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const sx = xf * xf * (3 - 2 * xf), sy = yf * yf * (3 - 2 * yf);
    const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
  return (x, y) => {
    let t = 0, amp = 0.5, f = 1;
    for (let o = 0; o < 4; o++) {
      t += amp * n(x * f, y * f);
      f *= 2.03;
      amp *= 0.5;
    }
    return t / 0.9375;
  };
}

const gauss = (rand) => {
  const u = rand() || 1e-6, v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

// Courbe de Bézier cubique : point et tangente unitaire
function bez(p, u) {
  const m = 1 - u;
  const a = m * m * m, b = 3 * m * m * u, c = 3 * m * u * u, d = u * u * u;
  const x = a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0];
  const y = a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1];
  const ta = -3 * m * m, tb = 3 * m * m - 6 * m * u, tc = 6 * m * u - 3 * u * u, td = 3 * u * u;
  let tx = ta * p[0][0] + tb * p[1][0] + tc * p[2][0] + td * p[3][0];
  let ty = ta * p[0][1] + tb * p[1][1] + tc * p[2][1] + td * p[3][1];
  const l = Math.hypot(tx, ty) || 1;
  return { x, y, tx: tx / l, ty: ty / l };
}

export default function DustCanvas({ className = "" }) {
  const cloudRef = useRef(null);
  const dustRef = useRef(null);

  useEffect(() => {
    const cloud = cloudRef.current, dust = dustRef.current;
    if (!cloud || !dust) return;
    const cctx = cloud.getContext("2d"), dctx = dust.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true, started = false, last = 0;
    let path = null, spread = () => 0, parts = [], clear = [];
    let ink = "7 21 46", accent = "0 127 255";
    const pointer = { x: -9999, y: -9999 };

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      ink = cs.getPropertyValue("--ink").trim() || ink;
      accent = cs.getPropertyValue("--accent").trim() || accent;
    };

    // Atténuation au-dessus des zones de texte marquées data-dust-clear (lisibilité)
    const keep = (x, y) => {
      let f = 1;
      for (const r of clear) {
        const dx = Math.max(r.l - x, 0, x - r.r), dy = Math.max(r.t - y, 0, y - r.b);
        const d = Math.hypot(dx, dy);
        f = Math.min(f, 0.08 + 0.92 * Math.min(1, d / 70));
      }
      return f;
    };

    // Trajectoire du souffle selon la mise en page
    const layout = () => {
      const wrap = cloud.parentElement;
      const c0 = cloud.getBoundingClientRect();
      clear = [...(cloud.closest("section")?.querySelectorAll("[data-dust-clear]") || [])].map((el) => {
        const r = el.getBoundingClientRect();
        return { l: r.left - c0.left - 16, r: r.right - c0.left + 16, t: r.top - c0.top - 12, b: r.bottom - c0.top + 12 };
      });
      if (w >= 1024) {
        path = [[-0.07 * w, 0.82 * h], [0.28 * w, 1.08 * h], [0.8 * w, 1.0 * h], [1.03 * w, 0.28 * h]];
        spread = (u) => h * (0.21 * Math.pow(1 - u, 1.1) + 0.03);
        wrap.style.maskImage = wrap.style.webkitMaskImage = "linear-gradient(to bottom, black 86%, transparent)";
        return;
      }
      // Téléphone et tablette : le souffle entoure le portrait et s'arrête avant le texte
      const fig = cloud.closest("section")?.querySelector("figure");
      const c = cloud.getBoundingClientRect();
      const r = fig ? fig.getBoundingClientRect() : { left: w * 0.2, top: 80, width: w * 0.6, height: w * 0.75 };
      const px = r.left - c.left, py = r.top - c.top, pw = r.width, ph = r.height;
      path = [[px - 0.95 * pw, py + 0.9 * ph], [px - 0.2 * pw, py + 1.02 * ph], [px + 0.75 * pw, py + 0.8 * ph], [px + 1.7 * pw, py - 0.05 * ph]];
      spread = (u) => pw * (0.3 * Math.pow(1 - u, 1.1) + 0.05);
      const cut = py + ph + 40;
      wrap.style.maskImage = wrap.style.webkitMaskImage = `linear-gradient(to bottom, black ${Math.round(cut - 70)}px, transparent ${Math.round(cut)}px)`;
    };

    // Nuage : des dizaines de milliers de grains, groupés par opacité pour aller vite
    const drawCloud = () => {
      const rand = rng(20260712);
      const noise = makeNoise(rng(7));
      cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cctx.clearRect(0, 0, w, h);

      // Voile : bouffées très légères qui donnent du volume
      for (let k = 0; k < 150; k++) {
        const u = Math.pow(rand(), 1.5) * 0.8;
        const p = bez(path, u);
        const s = spread(u);
        const x = p.x - p.ty * gauss(rand) * s * 0.7 + p.tx * gauss(rand) * s * 0.4;
        const y = p.y + p.tx * gauss(rand) * s * 0.7 + p.ty * gauss(rand) * s * 0.4;
        const r = s * (0.35 + rand() * 0.55);
        const kf = keep(x, y);
        const gr = cctx.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, `rgb(${ink} / ${(0.075 * (1 - u) * kf).toFixed(4)})`);
        gr.addColorStop(1, `rgb(${ink} / 0)`);
        cctx.fillStyle = gr;
        cctx.fillRect(x - r, y - r, r * 2, r * 2);
      }

      // Grains
      const count = Math.round(Math.min(70000, Math.max(16000, (w * h) / 17)));
      const LEVELS = 10;
      const buckets = Array.from({ length: LEVELS }, () => []);
      const accentBucket = [];
      for (let k = 0; k < count; k++) {
        const u = Math.pow(rand(), 1.3);
        const p = bez(path, u);
        const s = spread(u);
        const g1 = gauss(rand), g2 = gauss(rand);
        const x = p.x - p.ty * g1 * s + p.tx * g2 * s * 0.55;
        const y = p.y + p.tx * g1 * s + p.ty * g2 * s * 0.55;
        if (x < -4 || y < -4 || x > w + 4 || y > h + 4) continue;
        const d = noise(x / 160, y / 160);
        const dens = Math.min(1, Math.max(0, (d - 0.4) / 0.24));
        if (rand() > 0.1 + dens * 0.9) continue;
        const a = (0.2 + 0.75 * rand()) * (1 - 0.5 * u) * (0.3 + 0.7 * dens) * Math.exp(-0.12 * g1 * g1) * keep(x, y);
        if (a < 0.03) continue;
        const size = 0.5 + rand() * (u > 0.55 ? 1.6 : 1.1);
        if (rand() < 0.08) accentBucket.push(x, y, size);
        else buckets[Math.min(LEVELS - 1, Math.floor(a * LEVELS * 1.3))].push(x, y, size);
      }
      buckets.forEach((b, i) => {
        if (!b.length) return;
        cctx.fillStyle = `rgb(${ink} / ${((i + 0.5) / (LEVELS * 1.3)).toFixed(3)})`;
        cctx.beginPath();
        for (let j = 0; j < b.length; j += 3) cctx.rect(b[j], b[j + 1], b[j + 2], b[j + 2]);
        cctx.fill();
      });
      cctx.fillStyle = `rgb(${accent} / 0.45)`;
      cctx.beginPath();
      for (let j = 0; j < accentBucket.length; j += 3) cctx.rect(accentBucket[j], accentBucket[j + 1], accentBucket[j + 2], accentBucket[j + 2]);
      cctx.fill();
    };

    // Poussière fine et pixels qui dérivent dans le sens du souffle
    const spawn = (p, rand = Math.random, fresh = false) => {
      const u = 0.12 + Math.pow(rand(), 0.7) * 0.95;
      const b = bez(path, Math.min(u, 1));
      const s = spread(Math.min(u, 1)) * 1.15;
      const g1 = gauss(rand);
      p.x = b.x - b.ty * g1 * s + b.tx * gauss(rand) * s * 0.4;
      p.y = b.y + b.tx * g1 * s + b.ty * gauss(rand) * s * 0.4;
      p.vx = b.tx * (6 + 22 * u) * (0.6 + rand() * 0.8);
      p.vy = b.ty * (6 + 22 * u) * (0.6 + rand() * 0.8) - 3;
      p.ox = 0;
      p.oy = 0;
      p.life = 7 + rand() * 9;
      p.age = fresh ? 0 : rand() * p.life;
      p.pixel = u > 0.5 && rand() < 0.55;
      p.size = p.pixel ? 1.6 + rand() * (1.5 + 4 * u * u) : 0.7 + rand() * 1.1;
      p.accent = rand() < (p.pixel ? 0.35 : 0.12);
      p.outline = p.pixel && rand() < 0.18;
      p.alpha = p.pixel ? 0.45 + rand() * 0.45 : 0.25 + rand() * 0.45;
    };

    const resize = () => {
      const r = cloud.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      for (const c of [cloud, dust]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      layout();
      drawCloud();
      const n = w >= 1024 ? 520 : 220;
      const rand = rng(99);
      parts = Array.from({ length: n }, () => {
        const p = {};
        spawn(p, rand);
        return p;
      });
    };

    const drawDust = () => {
      dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        const env = Math.sin(Math.PI * Math.min(1, p.age / p.life));
        const x = p.x + p.ox, y = p.y + p.oy;
        const a = p.alpha * env * (clear.length ? keep(x, y) : 1);
        if (a < 0.02) continue;
        const col = p.accent ? accent : ink;
        if (p.outline) {
          dctx.strokeStyle = `rgb(${col} / ${a.toFixed(3)})`;
          dctx.lineWidth = 1;
          dctx.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, p.size + 1, p.size + 1);
        } else {
          dctx.fillStyle = `rgb(${col} / ${a.toFixed(3)})`;
          dctx.fillRect(x, y, p.size, p.size);
        }
      }
    };

    const step = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      for (const p of parts) {
        p.age += dt;
        if (p.age >= p.life) {
          spawn(p, Math.random, true);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        // Le pointeur souffle la poussière ; elle revient doucement à sa trajectoire
        const dx = p.x + p.ox - pointer.x, dy = p.y + p.oy - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 130 * 130) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / 130) * 220 * dt;
          p.ox += (dx / d) * f;
          p.oy += (dy / d) * f;
        }
        p.ox *= 0.985;
        p.oy *= 0.985;
      }
      drawDust();
      raf = visible && started ? requestAnimationFrame(step) : 0;
    };

    const onMove = (e) => {
      const r = dust.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };

    readColors();
    resize();
    drawDust();
    if (reduce) {
      const ro = new ResizeObserver(() => { resize(); drawDust(); });
      ro.observe(cloud);
      const themeObs = new MutationObserver(() => { readColors(); drawCloud(); drawDust(); });
      themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      return () => { ro.disconnect(); themeObs.disconnect(); };
    }

    // L'animation démarre après le premier affichage
    const startTimer = setTimeout(() => {
      started = true;
      if (visible) raf = requestAnimationFrame(step);
    }, 1200);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      last = 0;
      if (visible && started) raf = requestAnimationFrame(step);
    });
    io.observe(dust);
    let rsTimer = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(rsTimer);
      rsTimer = setTimeout(() => { resize(); drawDust(); }, 120);
    });
    ro.observe(cloud);
    const themeObs = new MutationObserver(() => { readColors(); drawCloud(); });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(rsTimer);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      themeObs.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <canvas ref={cloudRef} className="absolute inset-0 h-full w-full" />
      <canvas ref={dustRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
