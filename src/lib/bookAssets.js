import * as THREE from "three";

// Procedural textures + materials for the 3D hardcover books and glowing eBook tablet.
// Created once and disposed cleanly together.
const CW = 512;
const CH = 683;
const SERIF = "Fraunces, Georgia, serif";
const SANS = "'Plus Jakarta Sans', system-ui, sans-serif";
const CREAM = "#FAF4E6";

const mk = (paint) => {
  const c = document.createElement("canvas");
  c.width = CW;
  c.height = CH;
  return { c, g: c.getContext("2d"), paint };
};

const gutter = (g, side) => {
  const a = side === "left" ? 0 : CW;
  const b = side === "left" ? 78 : CW - 78;
  const gr = g.createLinearGradient(a, 0, b, 0);
  gr.addColorStop(0, "rgba(65,45,20,0.28)");
  gr.addColorStop(1, "rgba(65,45,20,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, CW, CH);
};

const spineCrease = (g) => {
  const spineShade = g.createLinearGradient(0, 0, 42, 0);
  spineShade.addColorStop(0, "rgba(18,14,10,0.34)");
  spineShade.addColorStop(0.5, "rgba(18,14,10,0.12)");
  spineShade.addColorStop(1, "rgba(18,14,10,0)");
  g.fillStyle = spineShade;
  g.fillRect(0, 0, 42, CH);
  g.fillStyle = "rgba(0,0,0,0.22)";
  g.fillRect(24, 0, 3, CH);
  g.fillStyle = "rgba(255,255,255,0.16)";
  g.fillRect(27, 0, 2, CH);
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

const painters = {
  cover(g) {
    const sky = g.createLinearGradient(0, 0, 0, CH);
    sky.addColorStop(0, "#1F5D6B");
    sky.addColorStop(0.55, "#257985");
    sky.addColorStop(1, "#194854");
    g.fillStyle = sky;
    g.fillRect(0, 0, CW, CH);

    const glow = g.createRadialGradient(365, 225, 18, 365, 225, 165);
    glow.addColorStop(0, "rgba(232,178,36,0.48)");
    glow.addColorStop(1, "rgba(232,178,36,0)");
    g.fillStyle = glow;
    g.fillRect(180, 50, 332, 350);

    ell(g, 375, 210, 86, 30, "rgba(250,249,246,0.24)");
    ell(g, 325, 224, 52, 24, "rgba(250,249,246,0.2)");
    ell(g, 425, 226, 48, 22, "rgba(250,249,246,0.18)");

    g.strokeStyle = "rgba(250,244,230,0.45)";
    g.lineWidth = 2.5;
    g.lineCap = "round";
    g.beginPath();
    for (let i = 0; i < 24; i++) {
      const rx = 56 + ((i * 53) % 410);
      const ry = 215 + ((i * 41) % 210);
      g.moveTo(rx, ry);
      g.lineTo(rx - 9, ry + 22);
    }
    g.stroke();

    ["#25949A", "#1E7880", "#165A63"].forEach((c, i) => {
      const y = 448 + i * 54;
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x < CW; x += 64) {
        g.quadraticCurveTo(x + 32, y - 20, x + 64, y);
      }
      g.lineTo(CW, CH);
      g.lineTo(0, CH);
      g.closePath();
      g.fill();
    });

    // Coral & Sunny Mango umbrella
    g.fillStyle = "#D94B2B";
    g.beginPath();
    g.arc(215, 420, 88, Math.PI, 0);
    g.closePath();
    g.fill();
    g.fillStyle = "#E8B224";
    g.beginPath();
    g.moveTo(215, 332);
    g.quadraticCurveTo(246, 376, 250, 420);
    g.lineTo(180, 420);
    g.quadraticCurveTo(184, 376, 215, 332);
    g.fill();
    g.strokeStyle = "#F7E5B7";
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(215, 420);
    g.lineTo(215, 512);
    g.arc(204, 512, 11, 0, Math.PI, false);
    g.stroke();

    // Paper boat
    g.fillStyle = "#FAF9F6";
    g.beginPath();
    g.moveTo(318, 518);
    g.lineTo(426, 518);
    g.lineTo(404, 544);
    g.lineTo(340, 544);
    g.closePath();
    g.fill();
    g.fillStyle = "#F4E8C6";
    g.beginPath();
    g.moveTo(372, 466);
    g.lineTo(412, 518);
    g.lineTo(332, 518);
    g.closePath();
    g.fill();

    const foil = g.createLinearGradient(44, 44, 460, 220);
    foil.addColorStop(0, "#FCE8A6");
    foil.addColorStop(0.5, "#E8B224");
    foil.addColorStop(1, "#FFF2C2");

    g.strokeStyle = "rgba(249,226,156,0.52)";
    g.lineWidth = 2;
    g.strokeRect(42, 34, CW - 70, CH - 68);

    g.fillStyle = foil;
    g.textBaseline = "top";
    g.font = `600 56px ${SERIF}`;
    wrap(g, "Pebble’s First Rain", 60, 58, 360, 62);

    g.fillStyle = "#FAF4E6";
    g.font = `500 21px ${SANS}`;
    g.fillText("KABIR MENON", 60, 600);
    g.fillStyle = foil;
    g.font = `600 16px ${SANS}`;
    g.fillText("PEBBLE TREE PRESS", 290, 604);

    spineCrease(g);
  },

  coverMoo(g) {
    const sky = g.createLinearGradient(0, 0, 0, CH);
    sky.addColorStop(0, "#F0BD47");
    sky.addColorStop(1, "#E5A530");
    g.fillStyle = sky;
    g.fillRect(0, 0, CW, CH);

    ell(g, 390, 235, 58, 58, "#FFF4CC");
    // Green meadow
    g.fillStyle = "#5CA45E";
    g.beginPath();
    g.moveTo(0, 445);
    g.quadraticCurveTo(160, 385, 320, 435);
    g.quadraticCurveTo(430, 460, CW, 420);
    g.lineTo(CW, CH);
    g.lineTo(0, CH);
    g.fill();
    g.fillStyle = "#2F8F46";
    g.fillRect(0, 520, CW, CH - 520);

    // Terracotta farm barn
    g.fillStyle = "#D94B2B";
    g.beginPath();
    g.moveTo(270, 385);
    g.lineTo(355, 315);
    g.lineTo(440, 385);
    g.lineTo(440, 490);
    g.lineTo(270, 490);
    g.closePath();
    g.fill();
    g.fillStyle = "#FAF4E6";
    g.fillRect(326, 418, 58, 72);

    // Spotted calf
    ell(g, 196, 515, 64, 42, "#FAF9F6");
    ell(g, 178, 505, 18, 14, "#3B312B");
    ell(g, 220, 524, 16, 12, "#3B312B");
    ell(g, 142, 482, 34, 28, "#FAF9F6");
    ell(g, 142, 496, 22, 14, "#F2B8A2");

    g.fillStyle = "#231F1B";
    g.textBaseline = "top";
    g.font = `600 58px ${SERIF}`;
    wrap(g, "Moo Says Hello", 58, 58, 350, 64);
    g.font = `600 22px ${SANS}`;
    g.fillStyle = "#FAF4E6";
    g.fillText("ANITA RAO", 58, 602);
    spineCrease(g);
  },

  coverMango(g) {
    const sky = g.createLinearGradient(0, 0, 0, CH);
    sky.addColorStop(0, "#B84A24");
    sky.addColorStop(0.6, "#D96831");
    sky.addColorStop(1, "#9B391A");
    g.fillStyle = sky;
    g.fillRect(0, 0, CW, CH);

    ell(g, 376, 240, 74, 74, "#FCE18A");
    ell(g, 148, 380, 145, 92, "#236E35");
    ell(g, 305, 368, 150, 88, "#2F8F46");
    ell(g, 220, 326, 118, 72, "#44A857");

    g.fillStyle = "#613D23";
    g.fillRect(210, 425, 48, 170);

    [
      [152, 412], [252, 392], [330, 408], [286, 444], [190, 452],
    ].forEach(([x, y]) => ell(g, x, y, 18, 24, "#F2BE2B"));

    g.fillStyle = "#2A7D3D";
    g.fillRect(0, 555, CW, CH - 555);

    g.fillStyle = "#FAF4E6";
    g.textBaseline = "top";
    g.font = `600 52px ${SERIF}`;
    wrap(g, "Round & Round the Mango", 58, 56, 370, 58);
    g.font = `600 22px ${SANS}`;
    g.fillText("SUNAINA IYER", 58, 602);
    spineCrease(g);
  },

  coverClock(g) {
    const bg = g.createLinearGradient(0, 0, 0, CH);
    bg.addColorStop(0, "#6E222B");
    bg.addColorStop(0.55, "#8C2F39");
    bg.addColorStop(1, "#521820");
    g.fillStyle = bg;
    g.fillRect(0, 0, CW, CH);

    // Subtle Jaipur jharokha arch silhouette
    g.fillStyle = "rgba(246,231,200,0.12)";
    g.beginPath();
    g.moveTo(96, CH);
    g.lineTo(96, 360);
    g.quadraticCurveTo(96, 250, 256, 200);
    g.quadraticCurveTo(416, 250, 416, 360);
    g.lineTo(416, CH);
    g.closePath();
    g.fill();

    // Glowing brass clock face
    const glow = g.createRadialGradient(256, 395, 22, 256, 395, 160);
    glow.addColorStop(0, "rgba(252,232,166,0.42)");
    glow.addColorStop(1, "rgba(252,232,166,0)");
    g.fillStyle = glow;
    g.fillRect(90, 235, 332, 320);

    ell(g, 256, 395, 110, 110, "#E8B224");
    ell(g, 256, 395, 96, 96, "#FAF4E6");
    g.strokeStyle = "#8C2F39";
    g.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.beginPath();
      g.moveTo(256 + Math.cos(a) * 76, 395 + Math.sin(a) * 76);
      g.lineTo(256 + Math.cos(a) * 88, 395 + Math.sin(a) * 88);
      g.stroke();
    }
    // Hands frozen at 4:10
    g.strokeStyle = "#231F1B";
    g.lineCap = "round";
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(256, 395);
    g.lineTo(256 + Math.cos(Math.PI * 0.22) * 52, 395 + Math.sin(Math.PI * 0.22) * 52);
    g.stroke();
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(256, 395);
    g.lineTo(256 + Math.cos(-Math.PI * 0.16) * 72, 395 + Math.sin(-Math.PI * 0.16) * 72);
    g.stroke();
    ell(g, 256, 395, 7, 7, "#D94B2B");

    // Gold border & foil typography
    g.strokeStyle = "rgba(249,226,156,0.48)";
    g.lineWidth = 2;
    g.strokeRect(42, 34, CW - 70, CH - 68);

    g.fillStyle = "#F6E7C8";
    g.textBaseline = "top";
    g.font = `600 48px ${SERIF}`;
    wrap(g, "The Clockmaker of Jaipur Lane", 58, 56, 380, 54);
    g.font = `500 21px ${SANS}`;
    g.fillText("ISHITA BOSE", 58, 600);
    g.fillStyle = "#E8B224";
    g.font = `600 16px ${SANS}`;
    g.fillText("AGES 6–7+", 355, 604);
    spineCrease(g);
  },

  coverRoughness(g) {
    g.fillStyle = "#A6A6A6";
    g.fillRect(0, 0, CW, CH);
    g.fillStyle = "#3D3D3D";
    g.textBaseline = "top";
    g.font = `600 56px ${SERIF}`;
    wrap(g, "Pebble’s First Rain", 60, 58, 360, 62);
    g.strokeStyle = "#4A4A4A";
    g.lineWidth = 4;
    g.strokeRect(42, 34, CW - 70, CH - 68);
  },

  endpaper(g) {
    g.fillStyle = "#F6F1E7";
    g.fillRect(0, 0, CW, CH);
    const cols = ["#2F8F46", "#E8B224", "#D94B2B", "#25949A"];
    for (let r = 0; r < 12; r++) {
      for (let c = 0; c < 9; c++) {
        g.globalAlpha = 0.2;
        ell(
          g,
          30 + c * 58 + (r % 2) * 29,
          30 + r * 58,
          12 + ((r * c) % 3) * 3,
          8 + ((r + c) % 3) * 2,
          cols[(r + c) % cols.length],
        );
      }
    }
    g.globalAlpha = 1;
    g.fillStyle = "#FAF9F6";
    g.fillRect(68, 248, 376, 168);
    g.strokeStyle = "#E4DDD0";
    g.lineWidth = 2;
    g.strokeRect(68, 248, 376, 168);
    g.fillStyle = "#231F1B";
    g.textAlign = "center";
    g.font = `500 28px ${SERIF}`;
    g.fillText("This book belongs to", 256, 300);
    g.fillStyle = "#2F8F46";
    g.fillRect(120, 378, 272, 2);
    g.textAlign = "left";
    gutter(g, "right");
  },

  title(g) {
    g.fillStyle = CREAM;
    g.fillRect(0, 0, CW, CH);
    [
      [256, 330, 68, 24, "#2F8F46"],
      [256, 290, 52, 20, "#25949A"],
      [208, 232, 60, 36, "#E8B224"],
      [304, 226, 56, 34, "#D94B2B"],
      [256, 174, 52, 34, "#2F8F46"],
    ].forEach(([x, y, rx, ry, f]) => ell(g, x, y, rx, ry, f));
    g.fillStyle = "#231F1B";
    g.textAlign = "center";
    g.font = `600 40px ${SERIF}`;
    g.fillText("Pebble’s First Rain", 256, 438);
    g.fillStyle = "#5C5349";
    g.font = `500 20px ${SANS}`;
    g.fillText("Pebble Tree Press", 256, 598);
    g.textAlign = "left";
    gutter(g, "left");
  },

  leafBack(g) {
    g.fillStyle = CREAM;
    g.fillRect(0, 0, CW, CH);
    g.fillStyle = "#DCF0F2";
    g.fillRect(36, 40, 440, 436);
    ell(g, 150, 120, 72, 28, "#B2D7DC");
    ell(g, 330, 92, 82, 30, "#B2D7DC");
    g.strokeStyle = "#25949A";
    g.lineWidth = 3;
    g.beginPath();
    for (let i = 0; i < 24; i++) {
      const x = 54 + ((i * 37) % 404);
      const y = 152 + ((i * 53) % 268);
      g.moveTo(x, y);
      g.lineTo(x - 10, y + 24);
    }
    g.stroke();
    g.fillStyle = "#C6E3CC";
    g.fillRect(36, 396, 440, 80);
    g.fillStyle = "#D94B2B";
    g.beginPath();
    g.arc(256, 302, 108, Math.PI, 0);
    g.fill();
    g.strokeStyle = "#231F1B";
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(256, 302);
    g.lineTo(256, 400);
    g.stroke();
    ell(g, 256, 428, 22, 16, "#E8B224");
    ell(g, 256, 398, 13, 13, "#8A5A3C");
    g.fillStyle = "#231F1B";
    g.font = `500 27px ${SERIF}`;
    g.fillText("Pebble held up a bright coral umbrella.", 40, 530, 432);
    gutter(g, "right");
  },

  block(g) {
    g.fillStyle = CREAM;
    g.fillRect(0, 0, CW, CH);
    g.fillStyle = "#D9ECDC";
    g.fillRect(36, 40, 440, 436);
    [
      [164, 382, 92, 24],
      [348, 426, 108, 28],
    ].forEach(([x, y, rx, ry]) => {
      ell(g, x, y, rx, ry, "#9FD0D5");
      g.strokeStyle = "#FAF9F6";
      g.lineWidth = 3;
      g.beginPath();
      g.ellipse(x, y, rx * 0.55, ry * 0.5, 0, 0, Math.PI * 2);
      g.stroke();
    });
    [
      [180, 300, 9],
      [215, 270, 6],
      [140, 285, 5],
      [330, 330, 8],
      [370, 295, 6],
    ].forEach(([x, y, r]) => ell(g, x, y, r, r, "#25949A"));
    ell(g, 256, 252, 68, 68, "#E8B224");
    ell(g, 256, 192, 26, 26, "#8A5A3C");
    g.fillStyle = "#231F1B";
    g.font = `500 28px ${SERIF}`;
    g.fillText("Splash, drip, puddle!", 40, 528);
    g.font = `400 20px ${SANS}`;
    g.fillStyle = "#5C5349";
    g.fillText("Every puddle is a tiny monsoon sea.", 40, 578);
    gutter(g, "left");
  },

  tabletScreen(g) {
    g.fillStyle = "#FAF4E6";
    g.fillRect(0, 0, CW, CH);
    // Top app bar
    g.fillStyle = "#25949A";
    g.fillRect(0, 0, CW, 64);
    g.fillStyle = "#FAF9F6";
    g.textBaseline = "middle";
    g.font = `600 20px ${SANS}`;
    g.fillText("PEBBLE TREE eBOOK", 28, 34);
    // Illustrated spread preview inside tablet
    g.fillStyle = "#DCF0F2";
    g.fillRect(28, 92, CW - 56, 360);
    ell(g, 370, 175, 54, 54, "#FCE18A");
    g.fillStyle = "#25949A";
    g.fillRect(28, 355, CW - 56, 97);
    // Coral umbrella
    g.fillStyle = "#D94B2B";
    g.beginPath();
    g.arc(190, 335, 72, Math.PI, 0);
    g.fill();
    g.strokeStyle = "#231F1B";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(190, 335);
    g.lineTo(190, 400);
    g.stroke();
    // Paper boat
    g.fillStyle = "#FAF9F6";
    g.beginPath();
    g.moveTo(285, 392);
    g.lineTo(395, 392);
    g.lineTo(372, 420);
    g.lineTo(308, 420);
    g.closePath();
    g.fill();
    g.fillStyle = "#F6E7C8";
    g.beginPath();
    g.moveTo(340, 344);
    g.lineTo(378, 392);
    g.lineTo(302, 392);
    g.closePath();
    g.fill();
    // Story caption
    g.fillStyle = "#231F1B";
    g.textBaseline = "top";
    g.font = `600 34px ${SERIF}`;
    g.fillText("Splash, drip, puddle!", 32, 488);
    g.fillStyle = "#5C5349";
    g.font = `400 22px ${SANS}`;
    wrap(g, "Read instantly on any tablet, then hold the paperback at bedtime.", 32, 542, 448, 32);
  },
};

export function buildBookAssets() {
  const parts = Object.fromEntries(
    Object.entries(painters).map(([k, p]) => [k, mk(p)]),
  );
  const tex = {};
  const mkTex = (c, isLinear = false) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = isLinear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };

  for (const k in parts) {
    parts[k].paint(parts[k].g);
    tex[k] = mkTex(parts[k].c, k === "coverRoughness");
  }

  // Fine horizontal cream page-edge texture
  const ec = document.createElement("canvas");
  ec.width = 128;
  ec.height = 128;
  const eg = ec.getContext("2d");
  eg.fillStyle = "#F5EDD8";
  eg.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 3) {
    eg.fillStyle = x % 6 === 0 ? "rgba(130,104,68,0.28)" : "rgba(165,142,108,0.14)";
    eg.fillRect(x, 0, 1, 128);
  }
  const edge = mkTex(ec);
  const edgeTop = edge.clone();
  edgeTop.rotation = Math.PI / 2;
  edgeTop.center.set(0.5, 0.5);

  // Subtle procedural matte paper & linen micro-grain bump texture
  const gc = document.createElement("canvas");
  gc.width = 128;
  gc.height = 128;
  const gg = gc.getContext("2d");
  const img = gg.createImageData(128, 128);
  let seed = 1337;
  for (let i = 0; i < img.data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const v = 118 + (seed % 26);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  gg.putImageData(img, 0, 0);
  const paperGrain = mkTex(gc, true);
  paperGrain.wrapS = THREE.RepeatWrapping;
  paperGrain.wrapT = THREE.RepeatWrapping;
  paperGrain.repeat.set(3, 4);

  const std = (o) =>
    new THREE.MeshStandardMaterial({
      roughness: 0.72,
      bumpMap: paperGrain,
      bumpScale: 0.004,
      ...o,
    });
  const cloth = std({ color: "#1F5D6B", roughness: 0.65 });
  const clothMoo = std({ color: "#DF9F2B", roughness: 0.65, side: THREE.DoubleSide });
  const clothMango = std({ color: "#A9401E", roughness: 0.65, side: THREE.DoubleSide });
  const clothClock = std({ color: "#782630", roughness: 0.65, side: THREE.DoubleSide });
  const spineCloth = std({
    color: "#194C59",
    roughness: 0.78,
    side: THREE.DoubleSide,
  });
  const spineInside = std({
    color: "#113741",
    roughness: 0.9,
    side: THREE.DoubleSide,
  });
  const headband = std({
    color: "#EFE2C4",
    roughness: 0.85,
  });
  const grooveMat = std({ color: "#123842", roughness: 0.82 });
  const goldBand = new THREE.MeshStandardMaterial({
    color: "#E8B224",
    roughness: 0.28,
    metalness: 0.55,
  });
  const cream = std({ color: CREAM, roughness: 0.9 });
  const bezel = new THREE.MeshStandardMaterial({
    color: "#231F1B",
    roughness: 0.32,
    metalness: 0.25,
  });

  const m = {
    cloth,
    clothMoo,
    clothMango,
    clothClock,
    spineCloth,
    spineInside,
    headband,
    grooveMat,
    goldBand,
    cream,
    bezel,
    cover: new THREE.MeshStandardMaterial({
      map: tex.cover,
      roughness: 1,
      roughnessMap: tex.coverRoughness,
      bumpMap: paperGrain,
      bumpScale: 0.003,
      metalness: 0.14,
    }),
    coverMoo: std({ map: tex.coverMoo, roughness: 0.62 }),
    coverMango: std({ map: tex.coverMango, roughness: 0.62 }),
    coverClock: std({ map: tex.coverClock, roughness: 0.58, metalness: 0.12 }),
    tabletScreen: new THREE.MeshStandardMaterial({
      map: tex.tabletScreen,
      emissive: new THREE.Color("#E5F4F5"),
      emissiveMap: tex.tabletScreen,
      emissiveIntensity: 0.32,
      roughness: 0.22,
    }),
    inner: std({ map: tex.endpaper, roughness: 0.88 }),
    edge: std({ map: edge, roughness: 0.92 }),
    edgeTop: std({ map: edgeTop, roughness: 0.92 }),
    title: std({ map: tex.title, roughness: 0.88 }),
    leafBack: std({ map: tex.leafBack, roughness: 0.88 }),
    block: std({ map: tex.block, roughness: 0.88 }),
  };

  const sets = {
    cloth,
    clothMoo,
    clothMango,
    clothClock,
    cover: m.cover,
    coverMoo: m.coverMoo,
    coverMango: m.coverMango,
    coverClock: m.coverClock,
    tabletScreen: m.tabletScreen,
    bezel,
    inner: m.inner,
    pages: [m.edge, cream, m.edgeTop, m.edgeTop, m.block, cream],
    leaf: [cream, cream, cream, cream, m.title, m.leafBack],
    leafFront: m.title,
    leafBack: m.leafBack,
    spine: spineCloth,
    spineInside,
    headband,
    groove: grooveMat,
    goldBand,
  };

  const textures = [...Object.values(tex), edge, edgeTop, paperGrain];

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
