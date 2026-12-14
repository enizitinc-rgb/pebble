import * as THREE from "three";

// Procedural studio textures + PBR maps (albedo, bump, roughness, metalness) for the 3D hardcover book.
const CW = 512;
const CH = 683;
const SERIF = "Fraunces, Georgia, serif";
const SANS = "'Plus Jakarta Sans', system-ui, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const CREAM = "#FAF4E6";

const mk = (paint) => {
  const c = document.createElement("canvas");
  c.width = CW;
  c.height = CH;
  return { c, g: c.getContext("2d"), paint };
};

const gutter = (g, side) => {
  const a = side === "left" ? 0 : CW;
  const b = side === "left" ? 84 : CW - 84;
  const gr = g.createLinearGradient(a, 0, b, 0);
  gr.addColorStop(0, "rgba(52,36,18,0.32)");
  gr.addColorStop(0.42, "rgba(52,36,18,0.09)");
  gr.addColorStop(1, "rgba(52,36,18,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, CW, CH);
};

const folio = (g, num, side) => {
  g.fillStyle = "#7B7266";
  g.font = `400 15px ${MONO}`;
  g.textAlign = side === "left" ? "left" : "right";
  g.fillText(num, side === "left" ? 42 : CW - 42, CH - 34);
  g.textAlign = "left";
};

const wrap = (g, text, x, y, maxW, lh) => {
  let line = "";
  for (const w of text.split(" ")) {
    const t = line ? line + " " + w : w;
    if (g.measureText(t).width > maxW && line) {
      g.fillText(line, x, y);
      line = w;
      y += lh;
    } else {
      line = t;
    }
  }
  g.fillText(line, x, y);
  return y;
};

const ell = (g, x, y, rx, ry, f) => {
  g.fillStyle = f;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fill();
};

const paintPaperGrain = (g, w, h, alpha = 0.04) => {
  for (let i = 0; i < 2800; i++) {
    const x = (i * 197.3) % w;
    const y = (i * 353.7) % h;
    g.fillStyle = i % 2 === 0 ? `rgba(255,250,240,${alpha})` : `rgba(24,18,12,${alpha})`;
    g.fillRect(x, y, 1.5, 1.5);
  }
};

const painters = {
  cover(g) {
    const sky = g.createLinearGradient(0, 0, CW * 0.4, CH);
    sky.addColorStop(0, "#1A5160");
    sky.addColorStop(0.48, "#247684");
    sky.addColorStop(0.78, "#1F6270");
    sky.addColorStop(1, "#143D48");
    g.fillStyle = sky;
    g.fillRect(0, 0, CW, CH);

    const glow = g.createRadialGradient(365, 222, 16, 365, 222, 180);
    glow.addColorStop(0, "rgba(250,214,118,0.52)");
    glow.addColorStop(0.45, "rgba(232,178,36,0.22)");
    glow.addColorStop(1, "rgba(232,178,36,0)");
    g.fillStyle = glow;
    g.fillRect(160, 40, 352, 370);

    ell(g, 372, 214, 92, 32, "rgba(250,247,238,0.26)");
    ell(g, 318, 226, 58, 24, "rgba(250,247,238,0.22)");
    ell(g, 426, 228, 52, 22, "rgba(250,247,238,0.18)");
    ell(g, 365, 232, 68, 12, "rgba(252,226,154,0.22)");
    ell(g, 118, 250, 62, 20, "rgba(250,247,238,0.12)");

    g.lineCap = "round";
    for (let i = 0; i < 34; i++) {
      const rx = 46 + ((i * 47) % 430);
      const ry = 200 + ((i * 39) % 235);
      g.strokeStyle = i % 3 === 0 ? "rgba(252,235,182,0.42)" : "rgba(250,246,238,0.34)";
      g.lineWidth = i % 2 === 0 ? 2.2 : 1.5;
      g.beginPath();
      g.moveTo(rx, ry);
      g.lineTo(rx - 9, ry + 23);
      g.stroke();
    }

    g.fillStyle = "#1D5E55";
    g.beginPath();
    g.moveTo(0, 452);
    g.quadraticCurveTo(130, 408, 270, 442);
    g.quadraticCurveTo(400, 412, CW, 444);
    g.lineTo(CW, CH);
    g.lineTo(0, CH);
    g.closePath();
    g.fill();

    ["#25949A", "#1C747D", "#15555F"].forEach((c, i) => {
      const y = 462 + i * 48;
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x < CW; x += 64) {
        g.quadraticCurveTo(x + 32, y - 16, x + 64, y);
      }
      g.lineTo(CW, CH);
      g.lineTo(0, CH);
      g.closePath();
      g.fill();
    });

    g.fillStyle = "#E8B224";
    g.beginPath();
    g.moveTo(192, 434);
    g.lineTo(232, 434);
    g.lineTo(244, 512);
    g.lineTo(180, 512);
    g.closePath();
    g.fill();
    ell(g, 212, 422, 18, 18, "#8A5638");
    ell(g, 198, 520, 11, 7, "#D94B2B");
    ell(g, 224, 520, 11, 7, "#D94B2B");

    g.fillStyle = "#D94B2B";
    g.beginPath();
    g.arc(212, 412, 92, Math.PI, 0);
    g.closePath();
    g.fill();
    g.fillStyle = "#F0B92D";
    g.beginPath();
    g.moveTo(212, 320);
    g.quadraticCurveTo(245, 366, 248, 412);
    g.lineTo(176, 412);
    g.quadraticCurveTo(179, 366, 212, 320);
    g.fill();
    g.strokeStyle = "#F5DFB0";
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(212, 310);
    g.lineTo(212, 322);
    g.moveTo(212, 412);
    g.lineTo(212, 470);
    g.stroke();

    ell(g, 372, 554, 62, 9, "rgba(250,249,246,0.2)");
    g.fillStyle = "#FAF9F6";
    g.beginPath();
    g.moveTo(316, 520);
    g.lineTo(428, 520);
    g.lineTo(404, 548);
    g.lineTo(340, 548);
    g.closePath();
    g.fill();
    g.fillStyle = "#EFE3C2";
    g.beginPath();
    g.moveTo(372, 464);
    g.lineTo(414, 520);
    g.lineTo(330, 520);
    g.closePath();
    g.fill();
    g.fillStyle = "#FAF9F6";
    g.beginPath();
    g.moveTo(372, 464);
    g.lineTo(372, 520);
    g.lineTo(330, 520);
    g.closePath();
    g.fill();

    paintPaperGrain(g, CW, CH, 0.04);

    const foil = g.createLinearGradient(46, 40, 460, 220);
    foil.addColorStop(0, "#FCE8A6");
    foil.addColorStop(0.45, "#E8B224");
    foil.addColorStop(0.75, "#FFF0BE");
    foil.addColorStop(1, "#D89D16");

    g.strokeStyle = foil;
    g.globalAlpha = 0.55;
    g.lineWidth = 2;
    g.strokeRect(46, 34, CW - 74, CH - 68);
    g.globalAlpha = 1;

    g.fillStyle = foil;
    g.textBaseline = "top";
    g.font = `600 56px ${SERIF}`;
    wrap(g, "Pebble’s First Rain", 62, 58, 365, 62);

    g.fillStyle = "#FAF4E6";
    g.font = `600 20px ${SANS}`;
    g.fillText("KABIR MENON", 62, 600);
    g.fillStyle = foil;
    g.font = `600 15px ${SANS}`;
    g.fillText("PEBBLE TREE PRESS", 292, 604);

    const spineShade = g.createLinearGradient(0, 0, 48, 0);
    spineShade.addColorStop(0, "rgba(12,10,8,0.42)");
    spineShade.addColorStop(0.45, "rgba(12,10,8,0.15)");
    spineShade.addColorStop(1, "rgba(12,10,8,0)");
    g.fillStyle = spineShade;
    g.fillRect(0, 0, 48, CH);

    g.fillStyle = "rgba(0,0,0,0.32)";
    g.fillRect(24, 0, 3, CH);
    g.fillStyle = "rgba(255,255,255,0.2)";
    g.fillRect(27, 0, 2, CH);
  },

  coverRoughness(g) {
    g.fillStyle = "#B8B8B8";
    g.fillRect(0, 0, CW, CH);
    g.fillStyle = "#363636";
    g.textBaseline = "top";
    g.font = `600 56px ${SERIF}`;
    wrap(g, "Pebble’s First Rain", 62, 58, 365, 62);
    g.strokeStyle = "#404040";
    g.lineWidth = 4;
    g.strokeRect(46, 34, CW - 74, CH - 68);
  },

  coverMetalness(g) {
    g.fillStyle = "#000000";
    g.fillRect(0, 0, CW, CH);
    g.fillStyle = "#D8D8D8";
    g.textBaseline = "top";
    g.font = `600 56px ${SERIF}`;
    wrap(g, "Pebble’s First Rain", 62, 58, 365, 62);
    g.strokeStyle = "#C0C0C0";
    g.lineWidth = 3;
    g.strokeRect(46, 34, CW - 74, CH - 68);
  },

  clothBump(g) {
    g.fillStyle = "#808080";
    g.fillRect(0, 0, CW, CH);
    for (let y = 0; y < CH; y += 3) {
      g.fillStyle = y % 6 === 0 ? "#8E8E8E" : "#747474";
      g.fillRect(0, y, CW, 1);
    }
    for (let x = 0; x < CW; x += 3) {
      g.fillStyle = x % 6 === 0 ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)";
      g.fillRect(x, 0, 1, CH);
    }
    g.fillStyle = "#2A2A2A";
    g.fillRect(24, 0, 3, CH);
  },

  // Spread 1 Left (inner front cover): Ex-libris endpaper
  endpaper(g) {
    g.fillStyle = "#F3EEE4";
    g.fillRect(0, 0, CW, CH);
    const cols = ["#237036", "#D99E1C", "#C24124", "#1F7A80"];
    for (let r = 0; r < 12; r++) {
      for (let c = 0; c < 9; c++) {
        g.globalAlpha = 0.14;
        ell(
          g,
          30 + c * 58 + (r % 2) * 29,
          30 + r * 58,
          11 + ((r * c) % 3) * 2,
          7 + ((r + c) % 3) * 2,
          cols[(r + c) % cols.length],
        );
      }
    }
    g.globalAlpha = 1;
    g.fillStyle = "#FAF8F4";
    g.fillRect(68, 248, 376, 168);
    g.strokeStyle = "#D8CFC0";
    g.lineWidth = 2;
    g.strokeRect(68, 248, 376, 168);
    g.fillStyle = "#1F1B16";
    g.textAlign = "center";
    g.font = `400 26px ${SERIF}`;
    g.fillText("This book belongs to", 256, 300);
    g.fillStyle = "#237036";
    g.fillRect(120, 376, 272, 2);
    g.textAlign = "left";
    gutter(g, "right");
  },

  // Spread 1 Right (Leaf 1 front): A monsoon plum sky
  spread1Right(g) {
    g.fillStyle = CREAM;
    g.fillRect(0, 0, CW, CH);
    // Framed monsoon illustration
    g.fillStyle = "#3E4A66";
    g.fillRect(42, 44, 428, 396);
    // Plum clouds
    ell(g, 160, 148, 104, 46, "#2E3750");
    ell(g, 310, 134, 118, 52, "#2A3248");
    ell(g, 240, 166, 98, 40, "#4B5878");
    // Distant mango tree canopy
    ell(g, 134, 386, 92, 64, "#236837");
    ell(g, 366, 396, 108, 60, "#1E5930");
    // Ground lane
    g.fillStyle = "#D6C5A3";
    g.fillRect(42, 396, 428, 44);
    // One bright falling raindrop center stage
    g.fillStyle = "#9CD9DF";
    g.beginPath();
    g.moveTo(256, 232);
    g.quadraticCurveTo(278, 274, 256, 294);
    g.quadraticCurveTo(234, 274, 256, 232);
    g.fill();
    ell(g, 250, 272, 4, 8, "#FAF8F4");

    g.fillStyle = "#1F1B16";
    g.textBaseline = "top";
    g.font = `500 28px ${SERIF}`;
    wrap(g, "The clouds rolled in over the mango lane.", 42, 470, 428, 36);
    g.fillStyle = "#5E554A";
    g.font = `400 19px ${SANS}`;
    wrap(g, "One fat raindrop landed on Pebble’s nose.", 42, 556, 428, 28);
    folio(g, "01", "right");
    gutter(g, "left");
  },

  // Spread 2 Left (Leaf 1 back): Coral umbrella & yellow boots
  spread2Left(g) {
    g.fillStyle = CREAM;
    g.fillRect(0, 0, CW, CH);
    g.fillStyle = "#DCF0F2";
    g.fillRect(42, 44, 428, 410);
    ell(g, 150, 120, 72, 28, "#B2D7DC");
    ell(g, 330, 98, 82, 30, "#B2D7DC");
    g.strokeStyle = "#1F7A80";
    g.lineWidth = 2.6;
    g.lineCap = "round";
    g.beginPath();
    for (let i = 0; i < 24; i++) {
      const x = 60 + ((i * 37) % 392);
      const y = 148 + ((i * 53) % 256);
      g.moveTo(x, y);
      g.lineTo(x - 10, y + 22);
    }
    g.stroke();
    g.fillStyle = "#C6E3CC";
    g.fillRect(42, 378, 428, 76);
    // Coral umbrella
    g.fillStyle = "#C24124";
    g.beginPath();
    g.arc(256, 294, 104, Math.PI, 0);
    g.fill();
    g.strokeStyle = "#1F1B16";
    g.lineWidth = 4.5;
    g.beginPath();
    g.moveTo(256, 294);
    g.lineTo(256, 386);
    g.stroke();
    // Pebble in yellow raincoat
    ell(g, 256, 410, 24, 18, "#E8B224");
    ell(g, 256, 382, 13, 13, "#8A5A3C");

    g.fillStyle = "#1F1B16";
    g.textBaseline = "top";
    g.font = `500 27px ${SERIF}`;
    wrap(g, "Two yellow boots, one bright coral umbrella.", 42, 482, 428, 36);
    folio(g, "02", "left");
    gutter(g, "right");
  },

  // Spread 2 Right (Leaf 2 front): Splash, drip, puddle
  spread2Right(g) {
    g.fillStyle = CREAM;
    g.fillRect(0, 0, CW, CH);
    g.fillStyle = "#D9ECDC";
    g.fillRect(42, 44, 428, 410);
    [
      [168, 360, 92, 24],
      [340, 404, 108, 28],
    ].forEach(([x, y, rx, ry]) => {
      ell(g, x, y, rx, ry, "#9FD0D5");
      g.strokeStyle = "#FAF8F4";
      g.lineWidth = 2.5;
      g.beginPath();
      g.ellipse(x, y, rx * 0.55, ry * 0.5, 0, 0, Math.PI * 2);
      g.stroke();
    });
    [
      [180, 294, 9],
      [215, 266, 6],
      [142, 280, 5],
      [330, 322, 8],
      [368, 288, 6],
    ].forEach(([x, y, r]) => ell(g, x, y, r, r, "#1F7A80"));
    ell(g, 256, 244, 62, 62, "#E8B224");
    ell(g, 256, 188, 24, 24, "#8A5A3C");

    g.fillStyle = "#1F1B16";
    g.textBaseline = "top";
    g.font = `500 28px ${SERIF}`;
    g.fillText("Splash, drip, puddle", 42, 482);
    g.font = `400 19px ${SANS}`;
    g.fillStyle = "#5E554A";
    wrap(g, "Every stone on the lane became a tiny monsoon sea.", 42, 530, 428, 28);
    folio(g, "03", "right");
    gutter(g, "left");
  },

  // Spread 3 Left (Leaf 2 back): Folding the paper boat
  spread3Left(g) {
    g.fillStyle = CREAM;
    g.fillRect(0, 0, CW, CH);
    g.fillStyle = "#EDE4D2";
    g.fillRect(42, 44, 428, 410);
    // Dotted fold guide lines
    g.strokeStyle = "#9C8F7C";
    g.lineWidth = 2;
    g.setLineDash([7, 7]);
    g.beginPath();
    g.moveTo(256, 96);
    g.lineTo(256, 404);
    g.moveTo(96, 278);
    g.lineTo(416, 278);
    g.stroke();
    g.setLineDash([]);
    // Crisp folded paper boat
    g.fillStyle = "#FAF8F4";
    g.beginPath();
    g.moveTo(128, 278);
    g.lineTo(384, 278);
    g.lineTo(336, 344);
    g.lineTo(176, 344);
    g.closePath();
    g.fill();
    g.strokeStyle = "#CFC5B4";
    g.lineWidth = 2;
    g.stroke();

    g.fillStyle = "#F2E9D6";
    g.beginPath();
    g.moveTo(256, 152);
    g.lineTo(344, 278);
    g.lineTo(168, 278);
    g.closePath();
    g.fill();
    g.fillStyle = "#FAF8F4";
    g.beginPath();
    g.moveTo(256, 152);
    g.lineTo(256, 278);
    g.lineTo(168, 278);
    g.closePath();
    g.fill();

    g.fillStyle = "#1F1B16";
    g.textBaseline = "top";
    g.font = `500 27px ${SERIF}`;
    wrap(g, "Fold once, fold twice, set it on the stream.", 42, 482, 428, 36);
    folio(g, "04", "left");
    gutter(g, "right");
  },

  // Spread 3 Right (Leaf 3 front): Paper boat racing past the green frog
  spread3Right(g) {
    g.fillStyle = CREAM;
    g.fillRect(0, 0, CW, CH);
    g.fillStyle = "#2A727B";
    g.fillRect(42, 44, 428, 410);
    // Water ripples
    g.strokeStyle = "rgba(250,248,244,0.34)";
    g.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const y = 170 + i * 68;
      g.beginPath();
      g.moveTo(54, y);
      g.quadraticCurveTo(160, y - 14, 260, y);
      g.quadraticCurveTo(360, y + 14, 458, y);
      g.stroke();
    }
    // Lily pad & green frog
    ell(g, 156, 340, 68, 22, "#2F8F46");
    ell(g, 156, 308, 28, 24, "#68B94B");
    ell(g, 144, 286, 8, 8, "#FAF8F4");
    ell(g, 168, 286, 8, 8, "#FAF8F4");
    ell(g, 145, 286, 3.5, 3.5, "#1F1B16");
    ell(g, 169, 286, 3.5, 3.5, "#1F1B16");
    // Sailing paper boat
    g.fillStyle = "#FAF8F4";
    g.beginPath();
    g.moveTo(274, 232);
    g.lineTo(418, 232);
    g.lineTo(392, 268);
    g.lineTo(300, 268);
    g.closePath();
    g.fill();
    g.fillStyle = "#EFE3C2";
    g.beginPath();
    g.moveTo(346, 162);
    g.lineTo(398, 232);
    g.lineTo(294, 232);
    g.closePath();
    g.fill();

    g.fillStyle = "#1F1B16";
    g.textBaseline = "top";
    g.font = `500 27px ${SERIF}`;
    wrap(g, "It raced past a surprised green frog.", 42, 482, 428, 36);
    g.fillStyle = "#5E554A";
    g.font = `400 19px ${SANS}`;
    g.fillText("All the way to the banyan corner.", 42, 560);
    folio(g, "05", "right");
    gutter(g, "left");
  },

  // Spread 4 Left (Leaf 3 back): Warm lamp & drying boots indoors
  spread4Left(g) {
    g.fillStyle = CREAM;
    g.fillRect(0, 0, CW, CH);
    // Warm amber room backdrop
    g.fillStyle = "#F2E2BE";
    g.fillRect(42, 44, 428, 410);
    // Window with cool twilight rain outside
    g.fillStyle = "#2A3E52";
    g.fillRect(96, 88, 172, 204);
    g.strokeStyle = "#FAF4E6";
    g.lineWidth = 6;
    g.strokeRect(96, 88, 172, 204);
    g.beginPath();
    g.moveTo(182, 88);
    g.lineTo(182, 292);
    g.moveTo(96, 190);
    g.lineTo(268, 190);
    g.stroke();
    // Warm glowing table lamp on right
    const lampGlow = g.createRadialGradient(356, 224, 14, 356, 224, 120);
    lampGlow.addColorStop(0, "rgba(232,178,36,0.55)");
    lampGlow.addColorStop(1, "rgba(232,178,36,0)");
    g.fillStyle = lampGlow;
    g.fillRect(236, 104, 234, 240);
    g.fillStyle = "#D99E1C";
    g.beginPath();
    g.moveTo(324, 184);
    g.lineTo(388, 184);
    g.lineTo(404, 242);
    g.lineTo(308, 242);
    g.closePath();
    g.fill();
    g.fillStyle = "#6E4B23";
    g.fillRect(350, 242, 12, 76);
    ell(g, 356, 322, 28, 7, "#6E4B23");
    // Two little yellow boots resting by the floor
    g.fillStyle = "#E8B224";
    g.fillRect(116, 366, 26, 48);
    ell(g, 134, 414, 22, 10, "#E8B224");
    g.fillRect(166, 366, 26, 48);
    ell(g, 184, 414, 22, 10, "#E8B224");

    g.fillStyle = "#1F1B16";
    g.textBaseline = "top";
    g.font = `500 27px ${SERIF}`;
    wrap(g, "When the rain softened to a whisper,", 42, 482, 428, 36);
    g.fillStyle = "#5E554A";
    g.font = `400 19px ${SANS}`;
    g.fillText("wet boots rested by the door.", 42, 560);
    folio(g, "06", "left");
    gutter(g, "right");
  },

  // Spread 4 Right (Page block front): Quiet bedtime ending & colophon
  spread4Right(g) {
    g.fillStyle = CREAM;
    g.fillRect(0, 0, CW, CH);
    // Quiet windowsill with resting paper boat
    g.fillStyle = "#E7DEC9";
    g.fillRect(88, 294, 336, 16);
    g.fillStyle = "#FAF8F4";
    g.beginPath();
    g.moveTo(192, 266);
    g.lineTo(320, 266);
    g.lineTo(298, 294);
    g.lineTo(214, 294);
    g.closePath();
    g.fill();
    g.strokeStyle = "#CFC5B4";
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = "#F2E9D6";
    g.beginPath();
    g.moveTo(256, 214);
    g.lineTo(298, 266);
    g.lineTo(214, 266);
    g.closePath();
    g.fill();

    g.fillStyle = "#1F1B16";
    g.textAlign = "center";
    g.textBaseline = "top";
    g.font = `500 27px ${SERIF}`;
    g.fillText("The paper boat dried on the sill,", 256, 360);
    g.fillText("ready for tomorrow.", 256, 398);

    g.fillStyle = "#D8CFC0";
    g.fillRect(196, 476, 120, 1.5);
    g.fillStyle = "#7B7266";
    g.font = `400 15px ${MONO}`;
    g.fillText("Pebble Tree Press · The End", 256, 504);
    g.textAlign = "left";
    folio(g, "07", "right");
    gutter(g, "left");
  },
};

export function buildBookAssets() {
  const parts = Object.fromEntries(
    Object.entries(painters).map(([k, p]) => [k, mk(p)]),
  );
  const tex = {};
  const linearKeys = new Set(["coverRoughness", "coverMetalness", "clothBump"]);
  const mkTex = (c, isLinear = false) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = isLinear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };

  for (const k in parts) {
    parts[k].paint(parts[k].g);
    tex[k] = mkTex(parts[k].c, linearKeys.has(k));
  }

  const ec = document.createElement("canvas");
  ec.width = 128;
  ec.height = 128;
  const eg = ec.getContext("2d");
  eg.fillStyle = "#F5EDD8";
  eg.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 2) {
    eg.fillStyle = x % 6 === 0 ? "rgba(122,96,62,0.34)" : "rgba(165,142,108,0.16)";
    eg.fillRect(x, 0, 1, 128);
  }
  const edge = mkTex(ec);
  const edgeTop = edge.clone();
  edgeTop.rotation = Math.PI / 2;
  edgeTop.center.set(0.5, 0.5);

  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.72, ...o });
  const cloth = std({ color: "#1A5362", roughness: 0.68, bumpMap: tex.clothBump, bumpScale: 0.012 });
  const spineCloth = std({ color: "#154653", roughness: 0.65, bumpMap: tex.clothBump, bumpScale: 0.014 });
  const grooveMat = std({ color: "#0E313B", roughness: 0.82 });
  const goldBand = std({ color: "#E8B224", roughness: 0.25, metalness: 0.72 });
  const headband = std({ color: "#C24124", roughness: 0.85 });
  const cream = std({ color: CREAM, roughness: 0.9 });

  const m = {
    cloth,
    spineCloth,
    grooveMat,
    goldBand,
    headband,
    cream,
    cover: new THREE.MeshStandardMaterial({
      map: tex.cover,
      roughness: 1,
      roughnessMap: tex.coverRoughness,
      metalness: 0.88,
      metalnessMap: tex.coverMetalness,
      bumpMap: tex.clothBump,
      bumpScale: 0.012,
    }),
    inner: std({ map: tex.endpaper, roughness: 0.88 }),
    edge: std({ map: edge, roughness: 0.94 }),
    edgeTop: std({ map: edgeTop, roughness: 0.94 }),
    s1R: std({ map: tex.spread1Right, roughness: 0.88 }),
    s2L: std({ map: tex.spread2Left, roughness: 0.88 }),
    s2R: std({ map: tex.spread2Right, roughness: 0.88 }),
    s3L: std({ map: tex.spread3Left, roughness: 0.88 }),
    s3R: std({ map: tex.spread3Right, roughness: 0.88 }),
    s4L: std({ map: tex.spread4Left, roughness: 0.88 }),
    s4R: std({ map: tex.spread4Right, roughness: 0.88 }),
  };

  const sets = {
    cloth,
    cover: m.cover,
    inner: m.inner,
    pages: [m.edge, cream, m.edgeTop, m.edgeTop, m.s4R, cream],
    leaf1: [cream, cream, cream, cream, m.s1R, m.s2L],
    leaf2: [cream, cream, cream, cream, m.s2R, m.s3L],
    leaf3: [cream, cream, cream, cream, m.s3R, m.s4L],
    spine: spineCloth,
    groove: grooveMat,
    goldBand,
    headband,
  };

  const textures = [...Object.values(tex), edge, edgeTop];

  return {
    sets,
    textures,
    repaint() {
      for (const k in parts) {
        parts[k].g.clearRect(0, 0, CW, CH);
        parts[k].g.textAlign = "left";
        parts[k].paint(parts[k].g);
        tex[k].needsUpdate = true;
      }
    },
    dispose() {
      textures.forEach((t) => t.dispose());
      Object.values(m).forEach((x) => x.dispose());
    },
  };
}
