import { useEffect, useRef } from "react";

// Classy, illustrated botanical storybook background rendered strictly behind all content (z-0).
// Features distinct hand-drawn leaves (clovers, ginkgo fans, fern fronds, banyan/oak leaves,
// botanical sprigs, and river pebbles) gliding smoothly at layered parallax speeds with scroll.
const PALETTES = {
  storybook: {
    blooms: [
      "rgba(184, 216, 244, 0.26)",
      "rgba(255, 224, 200, 0.26)",
      "rgba(202, 240, 214, 0.24)",
      "rgba(252, 236, 192, 0.20)",
    ],
    line: "rgba(38, 92, 62, 0.28)",
    lineAlt: "rgba(34, 86, 156, 0.24)",
    greens: [
      "rgba(72, 168, 96, 0.24)",
      "rgba(124, 188, 72, 0.24)",
      "rgba(56, 146, 118, 0.22)",
    ],
    accent: "rgba(224, 156, 42, 0.30)",
    coral: "rgba(218, 102, 78, 0.26)",
    pebbleFill: "rgba(156, 198, 238, 0.22)",
    star: "rgba(214, 152, 24, 0.42)",
  },
  editorial: {
    blooms: [
      "rgba(228, 218, 198, 0.26)",
      "rgba(214, 226, 216, 0.22)",
      "rgba(242, 228, 204, 0.24)",
      "rgba(236, 216, 206, 0.20)",
    ],
    line: "rgba(52, 74, 58, 0.24)",
    lineAlt: "rgba(94, 80, 62, 0.22)",
    greens: [
      "rgba(66, 118, 82, 0.22)",
      "rgba(114, 138, 76, 0.22)",
      "rgba(64, 116, 118, 0.20)",
    ],
    accent: "rgba(198, 151, 56, 0.28)",
    coral: "rgba(182, 84, 58, 0.24)",
    pebbleFill: "rgba(204, 192, 172, 0.24)",
    star: "rgba(198, 151, 56, 0.38)",
  },
};

const wrap01 = (v) => ((v % 1) + 1) % 1;

// 1. Lucky 4-leaf / 3-leaf clover with heart-shaped leaflets & curved stem
function drawClover(ctx, x, y, scale, rot, pal, fourLeaf = true, colorIdx = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);

  ctx.strokeStyle = pal.line;
  ctx.fillStyle = pal.greens[colorIdx % pal.greens.length];
  ctx.lineWidth = 1.25;
  ctx.lineCap = "round";

  // Curved stem
  ctx.beginPath();
  ctx.moveTo(0, 2);
  ctx.quadraticCurveTo(-6, 18, -14, 30);
  ctx.stroke();

  const count = fourLeaf ? 4 : 3;
  const step = (Math.PI * 2) / count;
  for (let i = 0; i < count; i++) {
    ctx.save();
    ctx.rotate(i * step - Math.PI / 4);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-12, -4, -14, -20, -3, -18);
    ctx.quadraticCurveTo(0, -14, 0, -13);
    ctx.quadraticCurveTo(0, -14, 3, -18);
    ctx.bezierCurveTo(14, -20, 12, -4, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// 2. Classy Ginkgo fan leaf with notched crown and radial veins
function drawGinkgo(ctx, x, y, scale, rot, pal, useGold = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);

  ctx.strokeStyle = pal.lineAlt;
  ctx.fillStyle = useGold ? pal.accent : pal.greens[1];
  ctx.lineWidth = 1.2;
  ctx.lineCap = "round";

  // Slender petiole stem
  ctx.beginPath();
  ctx.moveTo(0, 2);
  ctx.quadraticCurveTo(3, 16, 0, 28);
  ctx.stroke();

  // Fan blade with delicate center cleft
  ctx.beginPath();
  ctx.moveTo(0, 2);
  ctx.bezierCurveTo(-14, -4, -28, -16, -22, -26);
  ctx.quadraticCurveTo(-11, -34, -2, -24);
  ctx.lineTo(0, -16);
  ctx.lineTo(2, -24);
  ctx.quadraticCurveTo(11, -34, 22, -26);
  ctx.bezierCurveTo(28, -16, 14, -4, 0, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Fine radial fan veins
  ctx.lineWidth = 0.85;
  for (const vx of [-12, -5, 5, 12]) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(vx, -21);
    ctx.stroke();
  }
  ctx.restore();
}

// 3. Delicate curved fern frond with tapered paired leaflets
function drawFern(ctx, x, y, scale, rot, pal, colorIdx = 2) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);

  ctx.strokeStyle = pal.line;
  ctx.fillStyle = pal.greens[colorIdx % pal.greens.length];
  ctx.lineWidth = 1.15;
  ctx.lineCap = "round";

  // Arching central rachis
  ctx.beginPath();
  ctx.moveTo(0, 38);
  ctx.quadraticCurveTo(-10, 0, 10, -38);
  ctx.stroke();

  const pairs = [
    { y: 24, w: 18, tilt: 0.45 },
    { y: 12, w: 20, tilt: 0.42 },
    { y: 0, w: 18, tilt: 0.38 },
    { y: -12, w: 15, tilt: 0.34 },
    { y: -23, w: 11, tilt: 0.3 },
    { y: -32, w: 7, tilt: 0.25 },
  ];
  for (const p of pairs) {
    const t = (38 - p.y) / 76;
    const cx = -10 * 2 * (1 - t) * t + 10 * t * t;
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.translate(cx, p.y);
      ctx.rotate(dir * (1.15 - p.tilt));
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(p.w * 0.5, -4.5, p.w, 0);
      ctx.quadraticCurveTo(p.w * 0.5, 4.5, 0, 0);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();
}

// 4. Monsoon banyan / pointed leaf with central midrib and side veins
function drawMonsoonLeaf(ctx, x, y, scale, rot, pal, colorIdx = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);

  ctx.strokeStyle = pal.line;
  ctx.fillStyle = pal.greens[colorIdx % pal.greens.length];
  ctx.lineWidth = 1.25;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(0, 26);
  ctx.bezierCurveTo(-18, 12, -19, -12, 0, -28);
  ctx.bezierCurveTo(19, -12, 18, 12, 0, 26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Stem & central midrib
  ctx.beginPath();
  ctx.moveTo(0, 34);
  ctx.lineTo(0, -22);
  ctx.stroke();

  // Diagonal veins
  ctx.lineWidth = 0.9;
  for (const vy of [10, 0, -10]) {
    ctx.beginPath();
    ctx.moveTo(0, vy);
    ctx.lineTo(-9, vy - 7);
    ctx.moveTo(0, vy);
    ctx.lineTo(9, vy - 7);
    ctx.stroke();
  }
  ctx.restore();
}

// 5. Botanical berry & leaf sprig
function drawBerrySprig(ctx, x, y, scale, rot, pal) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);

  ctx.strokeStyle = pal.line;
  ctx.lineWidth = 1.15;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(0, 32);
  ctx.quadraticCurveTo(-7, 2, 7, -30);
  ctx.stroke();

  const leaves = [
    { lx: -2, ly: 16, a: -0.78, s: 0.95 },
    { lx: 1, ly: 2, a: 0.68, s: 1.0 },
    { lx: 3, ly: -14, a: -0.62, s: 0.85 },
  ];
  for (const lf of leaves) {
    ctx.save();
    ctx.translate(lf.lx, lf.ly);
    ctx.rotate(lf.a);
    ctx.scale(lf.s, lf.s);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(9, -6.5, 17, 0);
    ctx.quadraticCurveTo(9, 6.5, 0, 0);
    ctx.fillStyle = pal.greens[0];
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Warm little storybook berries
  ctx.fillStyle = pal.coral;
  for (const [bx, by, br] of [
    [10, -24, 3.6],
    [4, -31, 3.2],
    [-6, -6, 3.2],
  ]) {
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawPebbleCluster(ctx, x, y, scale, rot, pal) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);

  ctx.strokeStyle = pal.lineAlt;
  ctx.fillStyle = pal.pebbleFill;
  ctx.lineWidth = 1.15;

  ctx.beginPath();
  ctx.ellipse(-6, 4, 24, 15, -0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(18, -8, 13, 9, 0.28, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(14, 12, 6, 4.2, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFourPointStar(ctx, x, y, size, rot, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.16, -size * 0.16, size, 0);
  ctx.quadraticCurveTo(size * 0.16, size * 0.16, 0, size);
  ctx.quadraticCurveTo(-size * 0.16, size * 0.16, -size, 0);
  ctx.quadraticCurveTo(-size * 0.16, -size * 0.16, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function AmbientBackdrop({ theme = "storybook" }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // 7 free-flowing botanical leaves distributed unevenly across the canvas,
    // drifting continuously on organic breeze currents and respawning at fresh altitudes.
    const botanicals = [
      { kind: "clover4", x: 0.11, y: 0.16, scale: 0.94, rot: 0.22, vx: -0.011, vy: 0.004, vrot: -0.14, swayA: 0.007, swayF: 0.55, parallax: 0.24, phase: 0.4, c: 0 },
      { kind: "ginkgo", x: 0.89, y: 0.22, scale: 1.04, rot: -0.35, vx: -0.009, vy: 0.003, vrot: 0.11, swayA: 0.006, swayF: 0.48, parallax: 0.3, phase: 1.7, gold: true },
      { kind: "fern", x: 0.34, y: 0.78, scale: 1.02, rot: 0.3, vx: -0.0075, vy: 0.0025, vrot: -0.09, swayA: 0.005, swayF: 0.42, parallax: 0.2, phase: 2.9, c: 2 },
      { kind: "clover3", x: 0.72, y: 0.58, scale: 0.88, rot: -0.26, vx: -0.013, vy: 0.0045, vrot: 0.16, swayA: 0.008, swayF: 0.62, parallax: 0.34, phase: 4.1, c: 1 },
      { kind: "sprig", x: 0.54, y: 0.14, scale: 0.92, rot: 0.4, vx: -0.0085, vy: 0.0035, vrot: -0.12, swayA: 0.006, swayF: 0.5, parallax: 0.26, phase: 5.3 },
      { kind: "monsoon", x: 0.21, y: 0.48, scale: 0.96, rot: -0.42, vx: -0.0105, vy: 0.0038, vrot: 0.13, swayA: 0.007, swayF: 0.52, parallax: 0.28, phase: 3.2, c: 0 },
      { kind: "ginkgo", x: 0.82, y: 0.86, scale: 0.84, rot: 0.18, vx: -0.012, vy: 0.0032, vrot: -0.15, swayA: 0.006, swayF: 0.58, parallax: 0.22, phase: 0.9, gold: false },
    ];

    // 4 quiet twinkling storybook stars drifting slowly across the sky
    const stars = [
      { x: 0.16, y: 0.32, size: 4.0, vx: -0.004, parallax: 0.36, phase: 0.5 },
      { x: 0.68, y: 0.24, size: 3.6, vx: -0.003, parallax: 0.4, phase: 2.1 },
      { x: 0.84, y: 0.72, size: 4.2, vx: -0.0045, parallax: 0.34, phase: 3.8 },
      { x: 0.38, y: 0.66, size: 3.4, vx: -0.0035, parallax: 0.42, phase: 5.0 },
    ];

    let targetScroll = window.scrollY;
    let smoothScroll = targetScroll;
    const onScroll = () => {
      targetScroll = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;

      const prevSmooth = smoothScroll;
      smoothScroll += (targetScroll - smoothScroll) * Math.min(1, dt * 6.5);
      const scrollNorm = smoothScroll / Math.max(1, h);
      const scrollDelta = (smoothScroll - prevSmooth) / Math.max(1, h);

      const pal = PALETTES[themeRef.current] || PALETTES.storybook;
      ctx.clearRect(0, 0, w, h);

      // 1. Free-flowing botanical leaves drifting on organic currents + reacting to scroll
      for (const item of botanicals) {
        item.x += (item.vx + Math.sin(elapsed * 0.35 + item.phase) * 0.0025) * dt;
        item.y += (item.vy + Math.sin(elapsed * item.swayF + item.phase) * item.swayA) * dt;
        item.rot += (item.vrot + scrollDelta * 1.4) * dt;

        // Re-enter cleanly from the right edge at a fresh pseudo-random altitude so leaves never cluster
        if (item.x < -0.08) {
          item.x = 1.07;
          item.y = wrap01(item.y + 0.37 + Math.sin(elapsed + item.phase) * 0.19);
        }

        const px = item.x * w;
        const py = (wrap01(item.y - scrollNorm * item.parallax) * 1.24 - 0.12) * h;

        // Soft fade near horizontal edges so entries & exits feel effortless
        const edgeFade = Math.min(1, Math.max(0, Math.min((item.x + 0.06) / 0.12, (1.06 - item.x) / 0.12)));
        ctx.globalAlpha = edgeFade;

        if (item.kind === "clover4") drawClover(ctx, px, py, item.scale, item.rot, pal, true, item.c);
        else if (item.kind === "clover3") drawClover(ctx, px, py, item.scale, item.rot, pal, false, item.c);
        else if (item.kind === "ginkgo") drawGinkgo(ctx, px, py, item.scale, item.rot, pal, item.gold);
        else if (item.kind === "fern") drawFern(ctx, px, py, item.scale, item.rot, pal, item.c);
        else if (item.kind === "monsoon") drawMonsoonLeaf(ctx, px, py, item.scale, item.rot, pal, item.c);
        else if (item.kind === "sprig") drawBerrySprig(ctx, px, py, item.scale, item.rot, pal);
      }

      // 2. Quiet twinkling storybook stars drifting slowly with scroll parallax
      for (const st of stars) {
        st.x += st.vx * dt;
        if (st.x < -0.03) st.x = 1.03;
        const sx = st.x * w;
        const sy = wrap01(st.y - scrollNorm * st.parallax) * h;
        const pulse = 0.35 + Math.sin(elapsed * 1.0 + st.phase) * 0.35;
        ctx.globalAlpha = pulse;
        drawFourPointStar(ctx, sx, sy, st.size, elapsed * 0.18 + st.phase, pal.star);
      }
      ctx.globalAlpha = 1;
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
