// =========================================================================
// 1. BUST PROFILES (AA-B UP TO MACROMASTIA K-N+) & 20 BOUTIQUE SWIMWEAR
// =========================================================================
const BUST_PROFILES = [
  {
    short: "AA–B (Petite)",
    label: "AA–B (Petite / Natural)",
    scale: 0.76,
    spread: 0.93,
    lift: -3,
    detail: "AA–B (Petite): Featherlight seamless micro-lining with sleek wide deep U-neck drape."
  },
  {
    short: "C–DD (Balanced)",
    label: "C–DD (Balanced Full)",
    scale: 1.00,
    spread: 1.00,
    lift: 0,
    detail: "C–DD (Balanced Full): Contoured seamless underbust knit with soft sculpting lift."
  },
  {
    short: "E–G (Voluptuous)",
    label: "E–G (Voluptuous Sculpted)",
    scale: 1.25,
    spread: 1.07,
    lift: 4,
    detail: "E–G (Voluptuous Sculpted): Prominent rounded bust volume with 360° seamless power-mesh support, wide deep U-neck tension, and natural apex contour."
  },
  {
    short: "H–J (Full-Bust)",
    label: "H–J (Full-Bust Heavy)",
    scale: 1.48,
    spread: 1.14,
    lift: 8,
    detail: "H–J (Full-Bust Heavy): Deep rounded projection with double-ply compression cradle and reinforced spaghetti straps."
  },
  {
    short: "K–N+ (Macromastia)",
    label: "K–N+ (Macromastia Custom Fit)",
    scale: 1.74,
    spread: 1.21,
    lift: 13,
    detail: "K–N+ (Macromastia Custom Fit): Maximum architectural bust hammock support (38–44 K–N+) with high-elasticity seamless recovery and wide low-cut neckline."
  }
];

const SWIMWEAR_CATALOG = [
  { id: 1, name: "Blush Peony Silk-Touch", category: "Botanical", price: 148, baseColor: "#F2C6C2", accentColor: "#D98A8C", pattern: "peony", fabric: "82% Micro-Modal, 18% Lycra • Soft Matte", cut: "Wide Deep U-Neck • High-Waisted • Spaghetti Straps" },
  { id: 2, name: "Cassis Aegean Plunge", category: "Ribbed", price: 165, baseColor: "#2E7373", accentColor: "#1B4D4E", pattern: "ribbed", fabric: "Seamless Italian Micro-Rib • Velvet Sheen", cut: "Wide Low-Cut Neckline • High-Waisted • Spaghetti Straps" },
  { id: 3, name: "Seafoam Mist Watercolor", category: "Watercolor", price: 152, baseColor: "#C5E0D8", accentColor: "#7FB3A6", pattern: "watercolor", fabric: "Seamless Italian Jersey • Cloud Soft", cut: "Wide Low-Cut Neckline • High-Waisted Cut" },
  { id: 4, name: "Apricot Bellini Ribbed", category: "Ribbed", price: 144, baseColor: "#F6C9A8", accentColor: "#DF986C", pattern: "ribbed", fabric: "Seamless Micro-Rib Knit • 4-Way Stretch", cut: "Wide Deep U-Neck • Ultra-Fine Spaghetti Straps" },
  { id: 5, name: "Lavender Haze Botanical", category: "Botanical", price: 158, baseColor: "#DCD0EA", accentColor: "#9E84BE", pattern: "botanical", fabric: "Brushed Peach-Skin Seamless Nylon", cut: "Wide Low-Cut Scoop • High-Waisted Leg" },
  { id: 6, name: "Sandstone Shell Terrazzo", category: "Artisan", price: 162, baseColor: "#EFE3D3", accentColor: "#C59B76", pattern: "terrazzo", fabric: "Recycled Econyl Seamless Velvet-Touch", cut: "Deep U-Neck • High-Waisted • Spaghetti Straps" },
  { id: 7, name: "Pistachio Gelato Marbled", category: "Watercolor", price: 154, baseColor: "#D5E4C3", accentColor: "#94B476", pattern: "marble", fabric: "Silky Seamless Second-Skin Lycra", cut: "Wide Deep U-Neck • High-Cut Hip" },
  { id: 8, name: "Buttercream Daisy Meadow", category: "Botanical", price: 150, baseColor: "#F7ECC6", accentColor: "#DFC066", pattern: "floral", fabric: "Soft-Touch Seamless Jacquard", cut: "Wide Low-Cut Neckline • Spaghetti Straps" },
  { id: 9, name: "Rosewater Sunset Ombré", category: "Watercolor", price: 168, baseColor: "#F4C2CE", accentColor: "#E5987E", pattern: "ombre", fabric: "Seamless Dip-Dyed Microfiber", cut: "Wide Deep U-Neck • High-Waisted Contour" },
  { id: 10, name: "Powder Blue Cloud Rib", category: "Ribbed", price: 146, baseColor: "#C8DDF0", accentColor: "#86AED4", pattern: "ribbed", fabric: "Feather-Rib Seamless Stretch", cut: "Deep U-Neck • Spaghetti Straps • High-Leg" },
  { id: 11, name: "Champagne Pearl Shimmer", category: "Ribbed", price: 172, baseColor: "#F2E6D8", accentColor: "#CBB396", pattern: "shimmer", fabric: "Luminous Soft-Lurex Seamless Weave", cut: "Wide Low-Cut Plunge • High-Waisted Bottom" },
  { id: 12, name: "Terracotta Clay Hibiscus", category: "Botanical", price: 160, baseColor: "#E8B7A6", accentColor: "#BD725A", pattern: "peony", fabric: "Matte Seamless Sculpting Knit", cut: "Wide Deep U-Neck • Spaghetti Straps" },
  { id: 13, name: "Mint Sorbet Polka Dot", category: "Artisan", price: 148, baseColor: "#CBE8DE", accentColor: "#75B5A0", pattern: "dots", fabric: "Buttery Seamless Micro-Jersey", cut: "Wide Low-Cut Neckline • High-Waisted Cut" },
  { id: 14, name: "Orchid Dew Abstract Wave", category: "Watercolor", price: 164, baseColor: "#E7C7DF", accentColor: "#B87FA9", pattern: "wave", fabric: "4-Way Stretch Seamless Silk-Knit", cut: "Wide Deep U-Neck • High-Waisted • Spaghetti Straps" },
  { id: 15, name: "Oatmilk Linen-Print Knit", category: "Artisan", price: 156, baseColor: "#EAE1D5", accentColor: "#B7A691", pattern: "linen", fabric: "Textured Soft-Touch Seamless Blend", cut: "Wide Low-Cut Scoop • High-Leg" },
  { id: 16, name: "Peach Nectar Gingham", category: "Artisan", price: 152, baseColor: "#F7D3C1", accentColor: "#E09778", pattern: "gingham", fabric: "Seamless Woven-Look Stretch Microfiber", cut: "Deep U-Neck • Spaghetti Straps • High-Waisted" },
  { id: 17, name: "Sage Leaf Pressed Fern", category: "Botanical", price: 160, baseColor: "#CFDDD0", accentColor: "#849E87", pattern: "botanical", fabric: "Eco-Modal Seamless Soft-Matte", cut: "Wide Deep U-Neck • High-Waisted Bottom" },
  { id: 18, name: "Lilac Mist Tie-Dye", category: "Watercolor", price: 158, baseColor: "#E1D5F0", accentColor: "#A58EC7", pattern: "marble", fabric: "Cloud-Knit Seamless Nylon", cut: "Wide Low-Cut Neckline • Spaghetti Straps" },
  { id: 19, name: "Honeycomb Vanilla Waffle", category: "Ribbed", price: 154, baseColor: "#F5E8CE", accentColor: "#CFAF78", pattern: "waffle", fabric: "Micro-Waffle Seamless Plush Stretch", cut: "Wide Deep U-Neck • High-Waisted Leg" },
  { id: 20, name: "Sky Cerulean Lotus", category: "Botanical", price: 162, baseColor: "#C7E0EE", accentColor: "#75A8C7", pattern: "floral", fabric: "Ultra-Soft Seamless Sculpting Microfiber", cut: "Wide Deep U-Neck • High-Waisted • Spaghetti Straps" }
];

// =========================================================================
// 2. APPLICATION STATE (100% LOCAL BROWSER ENGINE — ZERO API KEY)
// =========================================================================
let state = {
  selectedSwimId: 2,
  bustIndex: 2,
  filter: "all",
  compareMode: "split",
  splitPercent: 50,
  overlayOpacity: 1.0,
  showPins: false,
  activePreset: 0,
  customModelImg: null,
  anchors: {
    leftShoulder:  { x: 0.34, y: 0.56 },
    rightShoulder: { x: 0.65, y: 0.56 },
    leftWaist:     { x: 0.36, y: 0.78 },
    rightWaist:    { x: 0.61, y: 0.78 },
    leftHip:       { x: 0.32, y: 0.91 },
    rightHip:      { x: 0.65, y: 0.91 },
    crotch:        { x: 0.49, y: 0.99 }
  },
  lookbook: JSON.parse(localStorage.getItem("atelier_lookbook") || "[]"),
  bag: JSON.parse(localStorage.getItem("atelier_bag") || "[]"),
  recommendedDressSize: "M",
  recommendedBustIdx: 2
};

// =========================================================================
// 3. HIGH-RESOLUTION SEAMLESS FABRIC SYNTHESIZER
// =========================================================================
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean.length === 3 ? clean.split("").map(c => c + c).join("") : clean, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function createFabricPatternCanvas(item, size = 320) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");

  ctx.fillStyle = item.baseColor;
  ctx.fillRect(0, 0, size, size);

  if (item.customTextureImg) {
    ctx.drawImage(item.customTextureImg, 0, 0, size, size);
    return c;
  }

  ctx.save();
  switch (item.pattern) {
    case "peony":
    case "floral": {
      for (let i = 0; i < 16; i++) {
        const x = ((i * 73) % size);
        const y = ((i * 97) % size);
        ctx.fillStyle = item.accentColor + "55";
        for (let p = 0; p < 5; p++) {
          const ang = (p * Math.PI * 2) / 5;
          ctx.beginPath();
          ctx.ellipse(x + Math.cos(ang) * 14, y + Math.sin(ang) * 14, 13, 8, ang, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#FFF8E7AA";
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case "botanical": {
      ctx.strokeStyle = item.accentColor + "88";
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 14; i++) {
        const x = (i * 59) % size;
        const y = (i * 83) % size;
        ctx.beginPath();
        ctx.moveTo(x, y + 26);
        ctx.quadraticCurveTo(x + 9, y, x + 24, y - 18);
        ctx.stroke();
        ctx.fillStyle = item.accentColor + "55";
        ctx.beginPath();
        ctx.ellipse(x + 13, y + 2, 10, 4.5, -0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case "watercolor":
    case "marble": {
      for (let i = 0; i < 12; i++) {
        const gx = (i * 79) % size;
        const gy = (i * 53) % size;
        const grad = ctx.createRadialGradient(gx, gy, 6, gx, gy, 76);
        grad.addColorStop(0, item.accentColor + "66");
        grad.addColorStop(1, item.baseColor + "00");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(gx, gy, 76, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case "ombre": {
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, item.baseColor);
      grad.addColorStop(0.5, item.accentColor + "88");
      grad.addColorStop(1, item.baseColor);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      break;
    }
    case "ribbed":
    case "shimmer": {
      for (let x = 0; x < size; x += 5) {
        ctx.fillStyle = x % 10 === 0 ? "rgba(255,255,255,0.22)" : item.accentColor + "38";
        ctx.fillRect(x, 0, 2.5, size);
      }
      break;
    }
    case "terrazzo": {
      const colors = [item.accentColor + "99", "#FFFFFFAA", "#8C7A6B66"];
      for (let i = 0; i < 42; i++) {
        ctx.fillStyle = colors[i % colors.length];
        const x = (i * 43) % size;
        const y = (i * 71) % size;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 11, y + 4);
        ctx.lineTo(x + 6, y + 13);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }
    case "dots": {
      ctx.fillStyle = item.accentColor + "77";
      for (let y = 14; y < size; y += 28) {
        for (let x = 14; x < size; x += 28) {
          ctx.beginPath();
          ctx.arc(x + (y % 56 === 0 ? 14 : 0), y, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }
    case "wave": {
      ctx.strokeStyle = item.accentColor + "77";
      ctx.lineWidth = 4.5;
      for (let y = 12; y < size; y += 26) {
        ctx.beginPath();
        for (let x = 0; x <= size; x += 12) {
          ctx.lineTo(x, y + Math.sin(x * 0.08) * 7);
        }
        ctx.stroke();
      }
      break;
    }
    case "gingham":
    case "waffle":
    case "linen": {
      ctx.fillStyle = item.accentColor + "33";
      for (let y = 0; y < size; y += 16) ctx.fillRect(0, y, size, 8);
      for (let x = 0; x < size; x += 16) ctx.fillRect(x, 0, 8, size);
      break;
    }
  }

  // Fine knitted Lycra/Micro-Modal micro-grain
  const imgData = ctx.getImageData(0, 0, size, size);
  const d = imgData.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const weave = ((x + y) % 2 === 0 ? 3 : -3) + Math.sin(x * 1.3) * 2;
      d[i]     = Math.max(0, Math.min(255, d[i] + weave));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + weave));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + weave));
    }
  }
  ctx.putImageData(imgData, 0, 0);
  ctx.restore();
  return c;
}

// =========================================================================
// 4. REALISTIC SCULPTED STUDIO MANNEQUIN + SEAMLESS SWIMWEAR RENDERER
// =========================================================================
function renderMannequinCard(canvas, item, bustIdx) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width = 300;
  const h = canvas.height = 360;
  ctx.clearRect(0, 0, w, h);

  const prof = BUST_PROFILES[bustIdx];
  const cx = w / 2;

  const bgGrad = ctx.createRadialGradient(cx, 165, 15, cx, 175, 165);
  bgGrad.addColorStop(0, "#FFFFFF");
  bgGrad.addColorStop(1, "#EAE2D6");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Realistic Sculpted Studio Mannequin Form
  const skinGrad = ctx.createLinearGradient(cx - 65, 40, cx + 65, 320);
  skinGrad.addColorStop(0, "#E3CEBC");
  skinGrad.addColorStop(0.5, "#F2E3D5");
  skinGrad.addColorStop(1, "#D2B8A3");

  ctx.fillStyle = skinGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 18, 22);
  ctx.lineTo(cx + 18, 22);
  ctx.lineTo(cx + 24, 52);
  ctx.quadraticCurveTo(cx + 66, 62, cx + 70, 96);
  ctx.quadraticCurveTo(cx + 58, 145, cx + 44, 188);
  ctx.quadraticCurveTo(cx + 72, 232, cx + 66, 286);
  ctx.lineTo(cx + 56, 350);
  ctx.lineTo(cx + 12, 350);
  ctx.lineTo(cx + 4, 286);
  ctx.lineTo(cx - 4, 286);
  ctx.lineTo(cx - 12, 350);
  ctx.lineTo(cx - 56, 350);
  ctx.lineTo(cx - 66, 286);
  ctx.quadraticCurveTo(cx - 72, 232, cx - 44, 188);
  ctx.quadraticCurveTo(cx - 58, 145, cx - 70, 96);
  ctx.quadraticCurveTo(cx - 66, 62, cx - 24, 52);
  ctx.closePath();
  ctx.fill();

  // Clavicle shading
  ctx.strokeStyle = "rgba(155, 122, 98, 0.35)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx - 48, 66);
  ctx.quadraticCurveTo(cx - 20, 74, cx - 5, 70);
  ctx.moveTo(cx + 48, 66);
  ctx.quadraticCurveTo(cx + 20, 74, cx + 5, 70);
  ctx.stroke();

  const patternCanvas = createFabricPatternCanvas(item, 240);
  const fabricPattern = ctx.createPattern(patternCanvas, "repeat");

  const bustRadius = 25 * prof.scale;
  const bustOffsetX = 24 * prof.spread;
  const bustCenterY = 126 + prof.lift * 0.45;
  const uNeckBottomY = 148 + prof.lift * 0.35;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - 42, 62);
  ctx.lineTo(cx - 40, 96);
  ctx.bezierCurveTo(
    cx - bustOffsetX - bustRadius * 1.15, bustCenterY - 12,
    cx - bustOffsetX - bustRadius * 1.15, bustCenterY + bustRadius * 0.95,
    cx - 44, 178
  );
  ctx.quadraticCurveTo(cx - 66, 218, cx - 64, 244);
  ctx.quadraticCurveTo(cx - 28, 258, cx - 8, 286);
  ctx.lineTo(cx + 8, 286);
  ctx.quadraticCurveTo(cx + 28, 258, cx + 64, 244);
  ctx.quadraticCurveTo(cx + 66, 218, cx + 44, 178);
  ctx.bezierCurveTo(
    cx + bustOffsetX + bustRadius * 1.15, bustCenterY + bustRadius * 0.95,
    cx + bustOffsetX + bustRadius * 1.15, bustCenterY - 12,
    cx + 40, 96
  );
  ctx.lineTo(cx + 42, 62);
  ctx.lineTo(cx + 35, 62);
  ctx.bezierCurveTo(
    cx + 34, uNeckBottomY,
    cx - 34, uNeckBottomY,
    cx - 35, 62
  );
  ctx.closePath();

  ctx.fillStyle = fabricPattern;
  ctx.fill();

  ctx.strokeStyle = item.accentColor;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Prominent voluptuous bust 3D shading + subtle protruding apex
  [-1, 1].forEach(dir => {
    const bx = cx + dir * bustOffsetX;
    const by = bustCenterY;

    const bustGrad = ctx.createRadialGradient(
      bx - dir * 5, by - 7, bustRadius * 0.12,
      bx, by + 3, bustRadius * 1.08
    );
    bustGrad.addColorStop(0, "rgba(255, 255, 255, 0.36)");
    bustGrad.addColorStop(0.65, "rgba(255, 255, 255, 0.04)");
    bustGrad.addColorStop(1, "rgba(55, 35, 25, 0.28)");

    ctx.fillStyle = bustGrad;
    ctx.beginPath();
    ctx.arc(bx, by, bustRadius, 0, Math.PI * 2);
    ctx.fill();

    // Subtle protruding apex highlight & under-shadow
    const apexX = bx + dir * (bustRadius * 0.15);
    const apexY = by + bustRadius * 0.16;
    const apexGrad = ctx.createRadialGradient(apexX - 1.5, apexY - 1.5, 0.5, apexX, apexY, 5.8);
    apexGrad.addColorStop(0, "rgba(255,255,255,0.62)");
    apexGrad.addColorStop(0.55, "rgba(70,45,35,0.26)");
    apexGrad.addColorStop(1, "rgba(70,45,35,0)");
    ctx.fillStyle = apexGrad;
    ctx.beginPath();
    ctx.arc(apexX, apexY, 5.8, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

// =========================================================================
// 5. STUDIO MUSE PRESET PORTRAITS (NATURAL RESORT SCENES)
// =========================================================================
const MUSE_PRESETS = [
  {
    name: "Camille • Beach",
    skyTop: "#DCE4E7", skyBot: "#C6B9AA", sand: "#B9A795",
    skinBase: [228, 184, 158], skinShadow: [188, 142, 118],
    hair: "#1E1918", origTop: "#3A3A3C",
    anchors: {
      leftShoulder:  { x: 0.34, y: 0.57 },
      rightShoulder: { x: 0.65, y: 0.57 },
      leftWaist:     { x: 0.37, y: 0.79 },
      rightWaist:    { x: 0.61, y: 0.79 },
      leftHip:       { x: 0.34, y: 0.91 },
      rightHip:      { x: 0.64, y: 0.91 },
      crotch:        { x: 0.49, y: 0.99 }
    }
  },
  {
    name: "Elena • Lagoon",
    skyTop: "#D2E3EA", skyBot: "#A7C7D4", sand: "#D8CCB8",
    skinBase: [204, 152, 122], skinShadow: [164, 114, 88],
    hair: "#2A1E19", origTop: "#4E5D66",
    anchors: {
      leftShoulder:  { x: 0.34, y: 0.56 },
      rightShoulder: { x: 0.66, y: 0.56 },
      leftWaist:     { x: 0.37, y: 0.78 },
      rightWaist:    { x: 0.63, y: 0.78 },
      leftHip:       { x: 0.33, y: 0.91 },
      rightHip:      { x: 0.67, y: 0.91 },
      crotch:        { x: 0.50, y: 0.99 }
    }
  },
  {
    name: "Sora • Cabana",
    skyTop: "#EAE2D7", skyBot: "#D4C6B4", sand: "#C7B7A3",
    skinBase: [236, 198, 174], skinShadow: [196, 156, 134],
    hair: "#5A3826", origTop: "#5C4E4A",
    anchors: {
      leftShoulder:  { x: 0.34, y: 0.56 },
      rightShoulder: { x: 0.66, y: 0.56 },
      leftWaist:     { x: 0.37, y: 0.78 },
      rightWaist:    { x: 0.63, y: 0.78 },
      leftHip:       { x: 0.33, y: 0.91 },
      rightHip:      { x: 0.67, y: 0.91 },
      crotch:        { x: 0.50, y: 0.99 }
    }
  }
];

function drawPresetMuseScene(ctx, w, h, presetIdx) {
  const p = MUSE_PRESETS[presetIdx];
  // Coastal horizon & beach sand backdrop
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.42);
  skyGrad.addColorStop(0, p.skyTop);
  skyGrad.addColorStop(1, p.skyBot);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h * 0.42);

  // Soft ocean wave band
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.fillRect(0, h * 0.39, w, h * 0.025);

  const sandGrad = ctx.createLinearGradient(0, h * 0.41, 0, h);
  sandGrad.addColorStop(0, p.sand);
  sandGrad.addColorStop(1, "#9E8C7A");
  ctx.fillStyle = sandGrad;
  ctx.fillRect(0, h * 0.41, w, h * 0.59);

  const cx = w * 0.50;
  const skinRGB = `rgb(${p.skinBase.join(",")})`;
  const shadowRGB = `rgb(${p.skinShadow.join(",")})`;

  // Long flowing hair behind shoulders
  ctx.fillStyle = p.hair;
  ctx.beginPath();
  ctx.ellipse(cx - 8, h * 0.47, w * 0.21, h * 0.25, -0.05, 0, Math.PI * 2);
  ctx.fill();

  // Neck, shoulders, torso & arms
  const bodyGrad = ctx.createLinearGradient(cx - w * 0.22, h * 0.45, cx + w * 0.22, h);
  bodyGrad.addColorStop(0, shadowRGB);
  bodyGrad.addColorStop(0.45, skinRGB);
  bodyGrad.addColorStop(1, shadowRGB);
  ctx.fillStyle = bodyGrad;

  // Neck
  ctx.fillRect(cx - w * 0.055, h * 0.44, w * 0.11, h * 0.13);

  // Torso & Hips
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.06, h * 0.53);
  ctx.quadraticCurveTo(cx - w * 0.21, h * 0.56, cx - w * 0.20, h * 0.66);
  ctx.quadraticCurveTo(cx - w * 0.15, h * 0.77, cx - w * 0.14, h * 0.82);
  ctx.quadraticCurveTo(cx - w * 0.20, h * 0.91, cx - w * 0.19, h);
  ctx.lineTo(cx + w * 0.19, h);
  ctx.quadraticCurveTo(cx + w * 0.20, h * 0.91, cx + w * 0.14, h * 0.82);
  ctx.quadraticCurveTo(cx + w * 0.15, h * 0.77, cx + w * 0.20, h * 0.66);
  ctx.quadraticCurveTo(cx + w * 0.21, h * 0.56, cx + w * 0.06, h * 0.53);
  ctx.closePath();
  ctx.fill();

  // Left & Right Arms
  ctx.beginPath();
  ctx.roundRect(cx - w * 0.245, h * 0.58, w * 0.065, h * 0.40, 18);
  ctx.roundRect(cx + w * 0.18, h * 0.58, w * 0.065, h * 0.40, 18);
  ctx.fill();

  // Head & Face
  ctx.fillStyle = skinRGB;
  ctx.beginPath();
  ctx.ellipse(cx, h * 0.36, w * 0.115, h * 0.11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sunglasses resting on top of head + front hair waves
  ctx.fillStyle = p.hair;
  ctx.beginPath();
  ctx.arc(cx, h * 0.33, w * 0.125, Math.PI, 0);
  ctx.quadraticCurveTo(cx + w * 0.15, h * 0.48, cx + w * 0.12, h * 0.58);
  ctx.lineTo(cx + w * 0.095, h * 0.38);
  ctx.quadraticCurveTo(cx, h * 0.29, cx - w * 0.095, h * 0.38);
  ctx.lineTo(cx - w * 0.13, h * 0.64);
  ctx.quadraticCurveTo(cx - w * 0.16, h * 0.48, cx - w * 0.125, h * 0.33);
  ctx.fill();

  // Sunglasses on hair
  ctx.fillStyle = "#181616";
  ctx.beginPath();
  ctx.ellipse(cx - w * 0.045, h * 0.265, w * 0.036, h * 0.016, -0.08, 0, Math.PI * 2);
  ctx.ellipse(cx + w * 0.045, h * 0.265, w * 0.036, h * 0.016, 0.08, 0, Math.PI * 2);
  ctx.fill();

  // Eyes, Nose & Soft Smile
  ctx.fillStyle = "#261D1A";
  ctx.beginPath();
  ctx.ellipse(cx - w * 0.042, h * 0.355, w * 0.014, h * 0.007, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + w * 0.042, h * 0.355, w * 0.014, h * 0.007, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#C96E67";
  ctx.beginPath();
  ctx.ellipse(cx, h * 0.415, w * 0.032, h * 0.011, 0, 0, Math.PI * 2);
  ctx.fill();

  // Original Resort Top (replaced cleanly when swimwear try-on is applied)
  ctx.fillStyle = p.origTop;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.085, h * 0.54);
  ctx.lineTo(cx - w * 0.23, h * 0.58);
  ctx.lineTo(cx - w * 0.255, h * 0.72);
  ctx.lineTo(cx - w * 0.175, h * 0.73);
  ctx.lineTo(cx - w * 0.165, h * 0.98);
  ctx.lineTo(cx + w * 0.165, h * 0.98);
  ctx.lineTo(cx + w * 0.175, h * 0.73);
  ctx.lineTo(cx + w * 0.255, h * 0.72);
  ctx.lineTo(cx + w * 0.23, h * 0.58);
  ctx.lineTo(cx + w * 0.085, h * 0.54);
  ctx.quadraticCurveTo(cx, h * 0.59, cx - w * 0.085, h * 0.54);
  ctx.closePath();
  ctx.fill();
}

// =========================================================================
// 6. PIXEL-LEVEL 3D SURFACE-NORMAL PHOTOREALISTIC TRY-ON ENGINE
//    (ZERO API KEY • REAL SKIN TEXTURE & CLOTHING REMOVAL • 3D FABRIC WARP)
// =========================================================================
function isSkinPixel(r, g, b) {
  const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
  const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
  return (r > 52 && g > 34 && b > 18 && r > g && r > b && (r - g) > 8 && cr >= 131 && cr <= 178 && cb >= 76 && cb <= 128);
}

function analyzePhotoAppearance(ctx, w, h) {
  const data = ctx.getImageData(0, 0, w, h).data;
  const skinSamples = [];
  let leftLum = 0, rightLum = 0, sideCount = 0;

  // Sample skin pixels across face, neck, and arms
  for (let y = Math.floor(h * 0.06); y < Math.floor(h * 0.92); y += 3) {
    for (let x = Math.floor(w * 0.08); x < Math.floor(w * 0.92); x += 3) {
      const idx = (y * w + x) * 4;
      const r = data[idx], g = data[idx + 1], b = data[idx + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      if (isSkinPixel(r, g, b)) {
        skinSamples.push({ r, g, b, lum });
        if (x < w * 0.48) leftLum += lum; else rightLum += lum;
        sideCount++;
      }
    }
  }

  // Estimate dominant scene light direction (-1 = left lit, +1 = right lit)
  const lightDirX = sideCount > 20 ? Math.max(-0.55, Math.min(0.55, (rightLum - leftLum) / (sideCount * 35))) : -0.25;

  // Estimate sensor grain amplitude from background rows
  let grainSum = 0, grainN = 0;
  for (let y = 10; y < Math.floor(h * 0.35); y += 6) {
    for (let x = 10; x < w - 12; x += 6) {
      const i1 = (y * w + x) * 4;
      const i2 = (y * w + x + 1) * 4;
      grainSum += Math.abs(data[i1] - data[i2]);
      grainN++;
    }
  }
  const grainAmp = grainN > 0 ? Math.min(10, Math.max(2, (grainSum / grainN) * 0.65)) : 3.5;

  if (skinSamples.length < 20) {
    return {
      mid: { r: 222, g: 176, b: 148 },
      light: { r: 242, g: 202, b: 176 },
      shadow: { r: 176, g: 130, b: 104 },
      lightDirX,
      grainAmp
    };
  }

  skinSamples.sort((a, b) => a.lum - b.lum);
  const mid = skinSamples[Math.floor(skinSamples.length * 0.55)];
  const light = skinSamples[Math.floor(skinSamples.length * 0.84)];
  const shadow = skinSamples[Math.floor(skinSamples.length * 0.22)];
  return { mid, light, shadow, lightDirX, grainAmp };
}

function estimateBodyAnchors(ctx, w, h) {
  const data = ctx.getImageData(0, 0, w, h).data;
  // Sample border background color
  let bgR = 0, bgG = 0, bgB = 0, n = 0;
  for (let y = 0; y < h; y += 6) {
    for (const x of [3, w - 4]) {
      const i = (y * w + x) * 4;
      bgR += data[i]; bgG += data[i + 1]; bgB += data[i + 2]; n++;
    }
  }
  bgR /= n; bgG /= n; bgB /= n;

  // Check if top of frame is cropped at neck/chest or includes full head
  let topSkin = 0;
  for (let y = Math.floor(h * 0.03); y < Math.floor(h * 0.16); y += 2) {
    const i = (y * w + Math.floor(w * 0.5)) * 4;
    if (isSkinPixel(data[i], data[i + 1], data[i + 2])) topSkin++;
  }
  const isTorsoCrop = topSkin > 5;
  const shoulderY = isTorsoCrop ? 0.11 : 0.30;

  const findRowSpan = (yNorm) => {
    const y = Math.min(h - 1, Math.max(0, Math.floor(h * yNorm)));
    let minX = w, maxX = 0, cnt = 0;
    for (let x = Math.floor(w * 0.10); x < Math.floor(w * 0.90); x += 2) {
      const i = (y * w + x) * 4;
      const dist = Math.hypot(data[i] - bgR, data[i + 1] - bgG, data[i + 2] - bgB);
      if (dist > 32) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        cnt++;
      }
    }
    if (cnt < 12 || (maxX - minX) < w * 0.22) return { left: 0.30, right: 0.70 };
    return { left: minX / w, right: maxX / w };
  };

  const chestSpan = findRowSpan(shoulderY + 0.15);
  const hipSpan   = findRowSpan(Math.min(0.88, shoulderY + 0.48));
  const midX = (chestSpan.left + chestSpan.right) * 0.5;
  const torsoW = Math.min(0.46, Math.max(0.28, (chestSpan.right - chestSpan.left) * 0.62));

  state.anchors = {
    leftShoulder:  { x: clamp01(midX - torsoW * 0.48), y: shoulderY },
    rightShoulder: { x: clamp01(midX + torsoW * 0.48), y: shoulderY },
    leftWaist:     { x: clamp01(midX - torsoW * 0.40), y: clamp01(shoulderY + 0.32) },
    rightWaist:    { x: clamp01(midX + torsoW * 0.40), y: clamp01(shoulderY + 0.32) },
    leftHip:       { x: clamp01(midX - Math.max(torsoW * 0.50, (hipSpan.right - hipSpan.left) * 0.34)), y: clamp01(shoulderY + 0.50) },
    rightHip:      { x: clamp01(midX + Math.max(torsoW * 0.50, (hipSpan.right - hipSpan.left) * 0.34)), y: clamp01(shoulderY + 0.50) },
    crotch:        { x: clamp01(midX), y: clamp01(shoulderY + 0.64) }
  };
}

function clamp01(v) { return Math.max(0.03, Math.min(0.97, v)); }

function renderOriginalCanvas() {
  const origCanvas = document.getElementById("canvasOriginal");
  if (state.customModelImg) {
    const maxDim = 560;
    let w = state.customModelImg.naturalWidth || state.customModelImg.width;
    let h = state.customModelImg.naturalHeight || state.customModelImg.height;
    if (w > maxDim || h > maxDim) {
      const ratio = Math.min(maxDim / w, maxDim / h);
      w = Math.round(w * ratio);
      h = Math.round(h * ratio);
    }
    origCanvas.width = w;
    origCanvas.height = h;
    origCanvas.getContext("2d").drawImage(state.customModelImg, 0, 0, w, h);
  } else {
    origCanvas.width = 450;
    origCanvas.height = 600;
    drawPresetMuseScene(origCanvas.getContext("2d"), 450, 600, state.activePreset);
  }
}

function renderPhotorealisticTryOn(notify = false) {
  renderOriginalCanvas();
  const origCanvas = document.getElementById("canvasOriginal");
  const resCanvas = document.getElementById("canvasResult");
  const w = resCanvas.width = origCanvas.width;
  const h = resCanvas.height = origCanvas.height;

  const oCtx = origCanvas.getContext("2d");
  const rCtx = resCanvas.getContext("2d");
  rCtx.drawImage(origCanvas, 0, 0);

  const origImg = oCtx.getImageData(0, 0, w, h);
  const outImg  = rCtx.getImageData(0, 0, w, h);
  const src = origImg.data;
  const dst = outImg.data;

  const appearance = analyzePhotoAppearance(oCtx, w, h);
  const item = SWIMWEAR_CATALOG.find(s => s.id === state.selectedSwimId);
  const prof = BUST_PROFILES[state.bustIndex];

  // Prepare high-res fabric texture buffer
  const texSize = 256;
  const texCanvas = createFabricPatternCanvas(item, texSize);
  const texData = texCanvas.getContext("2d").getImageData(0, 0, texSize, texSize).data;

  const a = state.anchors;
  const ls = { x: a.leftShoulder.x * w,  y: a.leftShoulder.y * h };
  const rs = { x: a.rightShoulder.x * w, y: a.rightShoulder.y * h };
  const lw = { x: a.leftWaist.x * w,     y: a.leftWaist.y * h };
  const rw = { x: a.rightWaist.x * w,    y: a.rightWaist.y * h };
  const lh = { x: a.leftHip.x * w,       y: a.leftHip.y * h };
  const rh = { x: a.rightHip.x * w,      y: a.rightHip.y * h };
  const cr = { x: a.crotch.x * w,        y: a.crotch.y * h };

  const midX = (ls.x + rs.x) * 0.5;
  const shY  = (ls.y + rs.y) * 0.5;
  const shSpan = Math.max(60, Math.hypot(rs.x - ls.x, rs.y - ls.y));
  const torsoH = Math.max(90, cr.y - shY);

  // Build Offscreen Mask for the Seamless One-Piece Swimwear
  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = w;
  maskCanvas.height = h;
  const mCtx = maskCanvas.getContext("2d");

  const bustCenterY  = shY + torsoH * (0.30 + prof.lift * 0.0025);
  const uNeckBottomY = shY + torsoH * (0.39 + prof.lift * 0.0022);
  const bustRadius   = shSpan * 0.18 * prof.scale;
  const bustOffsetX  = shSpan * 0.175 * prof.spread;

  const lStrapOutX = ls.x + shSpan * 0.075;
  const lStrapInX  = ls.x + shSpan * 0.12;
  const rStrapOutX = rs.x - shSpan * 0.075;
  const rStrapInX  = rs.x - shSpan * 0.12;

  mCtx.fillStyle = "#FFFFFF";
  mCtx.beginPath();
  mCtx.moveTo(lStrapOutX, ls.y);
  mCtx.lineTo(ls.x + shSpan * 0.055, shY + torsoH * 0.16);
  // Left prominent voluptuous bust outer contour
  mCtx.bezierCurveTo(
    midX - bustOffsetX - bustRadius * 1.15, bustCenterY - bustRadius * 0.45,
    midX - bustOffsetX - bustRadius * 1.15, bustCenterY + bustRadius * 0.95,
    lw.x, lw.y
  );
  // High-waisted hip & high-cut leg opening
  mCtx.quadraticCurveTo(lh.x - shSpan * 0.025, lh.y - torsoH * 0.04, lh.x, lh.y);
  mCtx.quadraticCurveTo((lh.x + cr.x) * 0.5, lh.y + torsoH * 0.045, cr.x - shSpan * 0.055, cr.y);
  mCtx.lineTo(cr.x + shSpan * 0.055, cr.y);
  mCtx.quadraticCurveTo((rh.x + cr.x) * 0.5, rh.y + torsoH * 0.045, rh.x, rh.y);
  mCtx.quadraticCurveTo(rh.x + shSpan * 0.025, rh.y - torsoH * 0.04, rw.x, rw.y);
  // Right prominent voluptuous bust outer contour
  mCtx.bezierCurveTo(
    midX + bustOffsetX + bustRadius * 1.15, bustCenterY + bustRadius * 0.95,
    midX + bustOffsetX + bustRadius * 1.15, bustCenterY - bustRadius * 0.45,
    rs.x - shSpan * 0.055, shY + torsoH * 0.16
  );
  mCtx.lineTo(rStrapOutX, rs.y);
  mCtx.lineTo(rStrapInX, rs.y);
  // Wide Deep U-Neck / Low-Cut Neckline
  mCtx.bezierCurveTo(
    midX + shSpan * 0.25, uNeckBottomY,
    midX - shSpan * 0.25, uNeckBottomY,
    lStrapInX, ls.y
  );
  mCtx.closePath();
  mCtx.fill();

  // Build Offscreen Mask for Bare Skin Reconstruction (shoulders, décolletage, upper arms & high-leg hips)
  const skinMaskCanvas = document.createElement("canvas");
  skinMaskCanvas.width = w;
  skinMaskCanvas.height = h;
  const smCtx = skinMaskCanvas.getContext("2d");
  smCtx.fillStyle = "#FFFFFF";
  smCtx.beginPath();
  smCtx.moveTo(midX - shSpan * 0.18, shY - torsoH * 0.06);
  smCtx.lineTo(midX + shSpan * 0.18, shY - torsoH * 0.06);
  // Natural sloped right shoulder & slim upper arm contour (removes wide T-shirt sleeves!)
  smCtx.quadraticCurveTo(rs.x + shSpan * 0.14, rs.y + torsoH * 0.02, rs.x + shSpan * 0.19, rs.y + torsoH * 0.46);
  smCtx.lineTo(rs.x + shSpan * 0.06, rs.y + torsoH * 0.46);
  smCtx.lineTo(rw.x + shSpan * 0.01, rw.y);
  smCtx.lineTo(rh.x + shSpan * 0.02, cr.y + torsoH * 0.06);
  smCtx.lineTo(lh.x - shSpan * 0.02, cr.y + torsoH * 0.06);
  smCtx.lineTo(lw.x - shSpan * 0.01, lw.y);
  smCtx.lineTo(ls.x - shSpan * 0.06, ls.y + torsoH * 0.46);
  smCtx.lineTo(ls.x - shSpan * 0.19, ls.y + torsoH * 0.46);
  smCtx.quadraticCurveTo(ls.x - shSpan * 0.14, ls.y + torsoH * 0.02, midX - shSpan * 0.18, shY - torsoH * 0.06);
  smCtx.closePath();
  smCtx.fill();

  // Outer sleeve removal mask (restores clean background where baggy shirt sleeves stuck out)
  const sleeveEraseCanvas = document.createElement("canvas");
  sleeveEraseCanvas.width = w;
  sleeveEraseCanvas.height = h;
  const seCtx = sleeveEraseCanvas.getContext("2d");
  seCtx.fillStyle = "#FFFFFF";
  seCtx.fillRect(
    Math.max(0, ls.x - shSpan * 0.48),
    Math.max(0, shY - torsoH * 0.02),
    Math.min(w, shSpan * 1.96),
    Math.min(h, torsoH * 0.62)
  );

  const suitMask = mCtx.getImageData(0, 0, w, h).data;
  const skinMask = smCtx.getImageData(0, 0, w, h).data;
  const eraseMask = seCtx.getImageData(0, 0, w, h).data;

  const lBustX = midX - bustOffsetX;
  const rBustX = midX + bustOffsetX;
  const lApexX = lBustX - bustRadius * 0.13;
  const rApexX = rBustX + bustRadius * 0.13;
  const apexY  = bustCenterY + bustRadius * 0.15;
  const apexR  = Math.max(4, bustRadius * 0.21);

  const Lx = appearance.lightDirX;
  const Ly = -0.35;
  const Lz = 0.86;

  // Deterministic pseudo-random noise for photographic film grain
  const hashGrain = (x, y) => {
    const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return (n - Math.floor(n) - 0.5) * 2 * appearance.grainAmp;
  };

  for (let y = 0; y < h; y++) {
    // Sample left & right background color on this scanline for clean sleeve removal
    const bgLeftIdx  = (y * w + Math.min(w - 1, Math.max(2, Math.floor(ls.x - shSpan * 0.52)))) * 4;
    const bgRightIdx = (y * w + Math.min(w - 1, Math.max(2, Math.floor(rs.x + shSpan * 0.52)))) * 4;

    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const inSuit = suitMask[idx + 3] > 20;
      const inSkin = skinMask[idx + 3] > 20;
      const inEraseZone = eraseMask[idx + 3] > 20;

      const origR = src[idx], origG = src[idx + 1], origB = src[idx + 2];
      const origIsSkin = isSkinPixel(origR, origG, origB);

      // -----------------------------------------------------------------
      // PASS 1: SEAMLESS 3D SURFACE-NORMAL SWIMWEAR RENDERING
      // -----------------------------------------------------------------
      if (inSuit) {
        // Compute 3D cylindrical torso normal + dual voluptuous bust heightfield
        const torsoNx = Math.max(-1, Math.min(1, (x - midX) / (shSpan * 0.52)));
        let nx = torsoNx * 0.65;
        let ny = ((y - (shY + torsoH * 0.5)) / torsoH) * 0.22;
        let nz = Math.sqrt(Math.max(0.15, 1 - nx * nx - ny * ny));
        let ao = 1.0;

        // Add prominent voluptuous bust 3D normal & underbust shadow
        for (const [bx, ax] of [[lBustX, lApexX], [rBustX, rApexX]]) {
          const dx = (x - bx) / bustRadius;
          const dy = (y - bustCenterY) / bustRadius;
          const r2 = dx * dx + dy * dy;
          if (r2 < 1.15) {
            const falloff = Math.max(0, 1 - r2 / 1.15);
            nx += dx * 0.85 * falloff;
            ny += dy * 0.85 * falloff;
            // Underbust gravity crease ambient occlusion
            if (dy > 0.52) {
              ao -= (dy - 0.52) * 0.52 * falloff;
            }
          }
          // Subtle protruding apex contour relief
          const adx = (x - ax) / apexR;
          const ady = (y - apexY) / apexR;
          const ar2 = adx * adx + ady * ady;
          if (ar2 < 1.0) {
            const aFall = (1 - ar2);
            nx += adx * 0.42 * aFall;
            ny += ady * 0.42 * aFall;
          }
        }

        // Cleavage valley ambient occlusion
        const cleavDx = Math.abs(x - midX) / (shSpan * 0.08);
        const cleavDy = Math.abs(y - bustCenterY) / (bustRadius * 0.85);
        if (cleavDx < 1.0 && cleavDy < 1.0) {
          ao -= 0.22 * (1 - cleavDx) * (1 - cleavDy);
        }

        // Normalize 3D surface normal
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen; ny /= nLen; nz /= nLen;

        // 3D UV displacement so print curves naturally over prominent bust & waist
        const warpU = (x + nx * bustRadius * 0.48) * 0.85;
        const warpV = (y + ny * bustRadius * 0.48) * 0.85;
        const tu = ((Math.floor(warpU) % texSize) + texSize) % texSize;
        const tv = ((Math.floor(warpV) % texSize) + texSize) % texSize;
        const tIdx = (tv * texSize + tu) * 4;

        let fr = texData[tIdx];
        let fg = texData[tIdx + 1];
        let fb = texData[tIdx + 2];

        // Photometric diffuse + soft Lycra/Micro-Modal specular shading
        const ndotl = Math.max(0, nx * Lx + ny * Ly + nz * Lz);
        const diffuse = (0.54 + 0.58 * ndotl) * Math.max(0.55, ao);
        const spec = Math.pow(Math.max(0, nz * 0.92 + nx * Lx * 0.4), 14) * 28;
        const grain = hashGrain(x, y);

        // Edge skin-contact micro-shadow (check neighboring mask pixel)
        const isEdge = (
          suitMask[Math.max(0, idx - 8) + 3] < 128 ||
          suitMask[Math.min(dst.length - 4, idx + 8) + 3] < 128 ||
          suitMask[Math.max(0, idx - w * 8) + 3] < 128
        );
        const edgeShade = isEdge ? 0.86 : 1.0;

        dst[idx]     = Math.max(0, Math.min(255, fr * diffuse * edgeShade + spec + grain));
        dst[idx + 1] = Math.max(0, Math.min(255, fg * diffuse * edgeShade + spec + grain));
        dst[idx + 2] = Math.max(0, Math.min(255, fb * diffuse * edgeShade + spec + grain));
        dst[idx + 3] = 255;
        continue;
      }

      // -----------------------------------------------------------------
      // PASS 2: BARE SHOULDER, DÉCOLLETAGE & UPPER-ARM SKIN SYNTHESIS
      // -----------------------------------------------------------------
      if (inSkin) {
        // Keep genuine existing skin pixels (neck, face, arms) 100% authentic,
        // and replace non-skin shirt/collar pixels with shaded subject skin!
        if (!origIsSkin) {
          const torsoNx = Math.max(-1, Math.min(1, (x - midX) / (shSpan * 0.56)));
          const nz = Math.sqrt(Math.max(0.2, 1 - torsoNx * torsoNx));
          const shade = 0.62 + 0.42 * (nz * 0.85 + torsoNx * Lx);

          // Clavicle & cleavage natural anatomical shadow
          let anatShade = 1.0;
          const clavY = shY + torsoH * 0.065;
          if (Math.abs(y - clavY) < torsoH * 0.022 && Math.abs(x - midX) > shSpan * 0.05 && Math.abs(x - midX) < shSpan * 0.34) {
            anatShade -= 0.09 * (1 - Math.abs(y - clavY) / (torsoH * 0.022));
          }
          // Cleavage valley shadow above U-neck
          if (y > shY + torsoH * 0.16 && Math.abs(x - midX) < shSpan * 0.07) {
            anatShade -= 0.13 * (1 - Math.abs(x - midX) / (shSpan * 0.07));
          }

          const grain = hashGrain(x, y);
          dst[idx]     = Math.max(0, Math.min(255, appearance.mid.r * shade * anatShade + grain));
          dst[idx + 1] = Math.max(0, Math.min(255, appearance.mid.g * shade * anatShade + grain));
          dst[idx + 2] = Math.max(0, Math.min(255, appearance.mid.b * shade * anatShade + grain));
          dst[idx + 3] = 255;
        }
        continue;
      }

      // -----------------------------------------------------------------
      // PASS 3: BAGGY SLEEVE REMOVAL -> CLEAN BACKGROUND RESTORATION
      // -----------------------------------------------------------------
      if (inEraseZone && !origIsSkin && y > shY + torsoH * 0.03) {
        // Check if pixel is clearly non-background clothing sticking out past the slim upper arm
        const refIdx = x < midX ? bgLeftIdx : bgRightIdx;
        const bgDist = Math.hypot(origR - src[refIdx], origG - src[refIdx + 1], origB - src[refIdx + 2]);
        // Preserve hair (very dark) and background; replace colorful shirt sleeves with interpolated background
        const lum = 0.299 * origR + 0.587 * origG + 0.114 * origB;
        if (bgDist > 36 && lum > 42) {
          const grain = hashGrain(x, y);
          dst[idx]     = Math.max(0, Math.min(255, src[refIdx] + grain));
          dst[idx + 1] = Math.max(0, Math.min(255, src[refIdx + 1] + grain));
          dst[idx + 2] = Math.max(0, Math.min(255, src[refIdx + 2] + grain));
        }
      }
    }
  }

  rCtx.putImageData(outImg, 0, 0);
  updateComparisonView();
  drawAnchorPinsOverlay();
  if (notify) showToast("Virtual Try-On applied • Exact face, hair & background locked");
}

// =========================================================================
// 7. CATALOG, PRESETS, CUSTOM UPLOADER, SLIDERS, LOOKBOOK & BAG
// =========================================================================
function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  grid.innerHTML = "";

  const filtered = SWIMWEAR_CATALOG.filter(item => state.filter === "all" || item.category === state.filter);
  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "swim-card" + (item.id === state.selectedSwimId ? " selected" : "");
    card.onclick = () => selectSwimwear(item.id);

    card.innerHTML = `
      <div class="mannequin-box">
        <div class="swatch-badge">
          <span class="swatch-dot" style="background:${item.baseColor}"></span>
          <span>${item.category}</span>
        </div>
        <canvas id="catMann_${item.id}"></canvas>
      </div>
      <div class="swim-card-body">
        <div>
          <div class="swim-card-title">#${String(item.id).padStart(2, "0")} ${item.name}</div>
          <div class="muted-xs" style="margin-top:0.2rem;">${item.cut}</div>
          <div class="muted-xs" style="font-size:0.7rem; margin-top:0.15rem;">${item.fabric}</div>
        </div>
        <div class="swim-card-foot">
          <span>$${item.price}</span>
          <span style="color:var(--accent); font-size:0.76rem;">
            ${item.id === state.selectedSwimId ? "● Selected" : "Try On →"}
          </span>
        </div>
      </div>
    `;
    grid.appendChild(card);
    renderMannequinCard(card.querySelector("canvas"), item, state.bustIndex);
  });
}

function updateSelectedPieceCard() {
  const item = SWIMWEAR_CATALOG.find(s => s.id === state.selectedSwimId);
  document.getElementById("selCategoryTag").textContent = `● One-Piece • ${item.category}`;
  document.getElementById("selTitle").textContent = item.name;
  document.getElementById("selCutDesc").textContent = item.cut;
  document.getElementById("selPrice").textContent = `$${item.price}`;
  renderMannequinCard(document.getElementById("selectedMiniMannequin"), item, state.bustIndex);
}

function setFilter(filter, btn) {
  state.filter = filter;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderCatalog();
}

function selectSwimwear(id) {
  state.selectedSwimId = id;
  updateSelectedPieceCard();
  renderCatalog();
  renderPhotorealisticTryOn(false);
}

function syncBustSelection(val) {
  state.bustIndex = parseInt(val, 10);
  document.getElementById("catalogBustSelect").value = state.bustIndex;
  document.querySelectorAll(".bust-pill").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.idx) === state.bustIndex);
  });
  document.getElementById("bustDetailNote").innerHTML = `<strong>${BUST_PROFILES[state.bustIndex].label}:</strong> ${BUST_PROFILES[state.bustIndex].detail.split(": ")[1]}`;
  updateSelectedPieceCard();
  renderCatalog();
  renderPhotorealisticTryOn(false);
}

function renderPresetThumbnails() {
  MUSE_PRESETS.forEach((_, idx) => {
    const c = document.getElementById(`thumbPreset${idx}`);
    if (c) drawPresetMuseScene(c.getContext("2d"), 64, 64, idx);
  });
}

function loadPresetModel(idx, btn) {
  state.activePreset = idx;
  state.customModelImg = null;
  state.anchors = JSON.parse(JSON.stringify(MUSE_PRESETS[idx].anchors));
  document.querySelectorAll(".preset-card").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderPhotorealisticTryOn(false);
}

function handleModelUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      state.customModelImg = img;
      document.querySelectorAll(".preset-card").forEach(b => b.classList.remove("active"));
      renderOriginalCanvas();
      const origCanvas = document.getElementById("canvasOriginal");
      estimateBodyAnchors(origCanvas.getContext("2d"), origCanvas.width, origCanvas.height);
      renderPhotorealisticTryOn(true);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function resetAutoFit() {
  if (state.customModelImg) {
    const origCanvas = document.getElementById("canvasOriginal");
    estimateBodyAnchors(origCanvas.getContext("2d"), origCanvas.width, origCanvas.height);
  } else {
    state.anchors = JSON.parse(JSON.stringify(MUSE_PRESETS[state.activePreset].anchors));
  }
  renderPhotorealisticTryOn(true);
}

function setCompareMode(mode) {
  state.compareMode = mode;
  document.getElementById("btnModeSplit").classList.toggle("active", mode === "split");
  document.getElementById("btnModeBlend").classList.toggle("active", mode === "blend");
  if (mode === "blend") {
    updateSplit(0);
    updateOverlayOpacity(65);
    document.getElementById("overlaySlider").value = 65;
  } else {
    updateSplit(50);
    updateOverlayOpacity(100);
    document.getElementById("overlaySlider").value = 100;
  }
}

function updateSplit(val) {
  state.splitPercent = Number(val);
  document.getElementById("splitSlider").value = state.splitPercent;
  document.getElementById("splitPct").textContent = `${state.splitPercent}%`;
  updateComparisonView();
}

function updateOverlayOpacity(val) {
  state.overlayOpacity = Number(val) / 100;
  document.getElementById("overlayPct").textContent = `${val}%`;
  updateComparisonView();
}

function updateComparisonView() {
  const resCanvas = document.getElementById("canvasResult");
  const divider = document.getElementById("wipeDivider");
  resCanvas.style.clipPath = `inset(0 0 0 ${state.splitPercent}%)`;
  resCanvas.style.opacity = state.overlayOpacity;
  divider.style.left = `${state.splitPercent}%`;
  divider.style.display = state.splitPercent === 0 || state.splitPercent === 100 ? "none" : "block";
}

function toggleAnchorPins(checked) {
  state.showPins = checked;
  document.getElementById("canvasPins").style.pointerEvents = checked ? "auto" : "none";
  drawAnchorPinsOverlay();
}

function drawAnchorPinsOverlay() {
  const orig = document.getElementById("canvasOriginal");
  const pinCanvas = document.getElementById("canvasPins");
  pinCanvas.width = orig.width;
  pinCanvas.height = orig.height;
  const ctx = pinCanvas.getContext("2d");
  ctx.clearRect(0, 0, pinCanvas.width, pinCanvas.height);
  if (!state.showPins) return;

  const labels = {
    leftShoulder: "L-Shoulder", rightShoulder: "R-Shoulder",
    leftWaist: "L-Waist", rightWaist: "R-Waist",
    leftHip: "L-Hip", rightHip: "R-Hip", crotch: "Hem"
  };

  Object.entries(state.anchors).forEach(([k, pt]) => {
    const px = pt.x * pinCanvas.width;
    const py = pt.y * pinCanvas.height;
    ctx.fillStyle = "#B86548";
    ctx.beginPath();
    ctx.arc(px, py, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.fillStyle = "rgba(31,28,26,0.85)";
    ctx.font = "700 11px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(labels[k], px + 10, py + 4);
  });
}

(function bindViewportInteractions() {
  const vp = document.getElementById("comparisonViewport");
  const pinCanvas = document.getElementById("canvasPins");
  let draggingSplit = false;
  let activePin = null;

  const getNorm = (cx, cy) => {
    const r = vp.getBoundingClientRect();
    return { x: clamp01((cx - r.left) / r.width), y: clamp01((cy - r.top) / r.height) };
  };

  pinCanvas.addEventListener("pointerdown", e => {
    if (!state.showPins) return;
    const p = getNorm(e.clientX, e.clientY);
    let best = null, bestD = 0.065;
    Object.entries(state.anchors).forEach(([k, pt]) => {
      const d = Math.hypot(pt.x - p.x, pt.y - p.y);
      if (d < bestD) { bestD = d; best = k; }
    });
    if (best) { activePin = best; e.stopPropagation(); }
  });

  vp.addEventListener("pointerdown", e => {
    if (activePin) return;
    draggingSplit = true;
    const r = vp.getBoundingClientRect();
    updateSplit(Math.max(0, Math.min(100, Math.round(((e.clientX - r.left) / r.width) * 100))));
  });

  window.addEventListener("pointermove", e => {
    if (activePin) {
      state.anchors[activePin] = getNorm(e.clientX, e.clientY);
      renderPhotorealisticTryOn(false);
      return;
    }
    if (draggingSplit) {
      const r = vp.getBoundingClientRect();
      updateSplit(Math.max(0, Math.min(100, Math.round(((e.clientX - r.left) / r.width) * 100))));
    }
  });

  window.addEventListener("pointerup", () => {
    draggingSplit = false;
    activePin = null;
  });
})();

// =========================================================================
// 8. CUSTOM PRODUCT UPLOADER, LOOKBOOK, SIZE CALCULATOR & BAG
// =========================================================================
function addCustomSwimwear() {
  const fileInput = document.getElementById("customSwimFile");
  const name = document.getElementById("customSwimName").value.trim() || "Custom Atelier Maillot";
  const price = Number(document.getElementById("customSwimPrice").value) || 185;
  const baseColor = document.getElementById("customSwimColor").value.trim() || "#2B7A78";
  const cut = document.getElementById("customSwimCut").value;

  const newId = SWIMWEAR_CATALOG.length + 1;
  const newItem = {
    id: newId, name, category: "Custom", price, baseColor,
    accentColor: "#1F1C1A", pattern: "watercolor",
    fabric: "Custom Uploaded Seamless Swatch • 4-Way Stretch", cut,
    customTextureImg: null
  };

  const finish = () => {
    SWIMWEAR_CATALOG.unshift(newItem);
    closeModal("uploaderModal");
    selectSwimwear(newId);
    showToast(`Added "${name}" to collection`);
  };

  if (fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => { newItem.customTextureImg = img; finish(); };
      img.src = e.target.result;
    };
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    finish();
  }
}

function saveToLookbook() {
  const orig = document.getElementById("canvasOriginal");
  const res = document.getElementById("canvasResult");
  const merge = document.createElement("canvas");
  merge.width = orig.width;
  merge.height = orig.height;
  const mCtx = merge.getContext("2d");
  mCtx.drawImage(orig, 0, 0);
  mCtx.globalAlpha = state.overlayOpacity;
  mCtx.drawImage(res, 0, 0);

  const item = SWIMWEAR_CATALOG.find(s => s.id === state.selectedSwimId);
  const prof = BUST_PROFILES[state.bustIndex];

  state.lookbook.unshift({
    id: Date.now(),
    swimId: item.id,
    title: item.name,
    bustLabel: prof.short,
    date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    thumb: merge.toDataURL("image/jpeg", 0.88)
  });

  localStorage.setItem("atelier_lookbook", JSON.stringify(state.lookbook));
  renderLookbook();
  showToast("Saved look to Lookbook History");
}

function renderLookbook() {
  document.getElementById("lookCount").textContent = state.lookbook.length;
  const list = document.getElementById("lookbookList");
  if (!state.lookbook.length) {
    list.innerHTML = `<p class="muted-sm">No saved looks yet. Click <strong>♡ Add Lookbook</strong> to save your virtual try-on.</p>`;
    return;
  }
  list.innerHTML = state.lookbook.map(entry => `
    <div class="look-item">
      <img src="${entry.thumb}" alt="${entry.title}">
      <div style="flex:1;">
        <div style="font-weight:700; font-size:0.86rem;">${entry.title}</div>
        <div class="muted-xs">${entry.bustLabel} • ${entry.date}</div>
        <div style="display:flex; gap:0.4rem; margin-top:0.45rem;">
          <button class="btn" style="padding:0.22rem 0.6rem; font-size:0.72rem;" onclick="loadLook(${entry.swimId})">Load</button>
          <a class="btn" style="padding:0.22rem 0.6rem; font-size:0.72rem; text-decoration:none;" href="${entry.thumb}" download="atelier-soleil-${entry.id}.jpg">Download</a>
          <button class="btn" style="padding:0.22rem 0.5rem; font-size:0.72rem;" onclick="deleteLook(${entry.id})">✕</button>
        </div>
      </div>
    </div>
  `).join("");
}

function loadLook(swimId) {
  if (SWIMWEAR_CATALOG.some(s => s.id === swimId)) {
    selectSwimwear(swimId);
    toggleDrawer("lookbookDrawer");
  }
}

function deleteLook(id) {
  state.lookbook = state.lookbook.filter(l => l.id !== id);
  localStorage.setItem("atelier_lookbook", JSON.stringify(state.lookbook));
  renderLookbook();
}

function calculateSizeGuide() {
  const ub = Number(document.getElementById("calcUnderbust").value) || 80;
  const fb = Number(document.getElementById("calcFullBust").value) || 106;
  const waist = Number(document.getElementById("calcWaist").value) || 72;
  const diff = Math.max(0, fb - ub);

  let dressSize = "M";
  if (waist < 66) dressSize = "XS";
  else if (waist < 72) dressSize = "S";
  else if (waist < 79) dressSize = "M";
  else if (waist < 87) dressSize = "L";
  else if (waist < 97) dressSize = "XL";
  else dressSize = "2XL–4XL";

  let bustIdx = 1;
  if (diff < 15) bustIdx = 0;
  else if (diff < 21) bustIdx = 1;
  else if (diff < 27) bustIdx = 2;
  else if (diff < 34) bustIdx = 3;
  else bustIdx = 4;

  state.recommendedDressSize = dressSize;
  state.recommendedBustIdx = bustIdx;

  document.getElementById("sizeCalcOutput").innerHTML = `
    <div style="font-weight:700; font-size:0.92rem; margin-bottom:0.25rem;">
      Recommended Size: <span style="color:var(--accent-dark);">${dressSize}</span> • Bust Tailoring: <span style="color:var(--accent-dark);">${BUST_PROFILES[bustIdx].label}</span>
    </div>
    <div class="muted-xs">Bust Differential: <strong>${diff} cm</strong>. ${BUST_PROFILES[bustIdx].detail}</div>
  `;
}

function applyCalculatedBust() {
  syncBustSelection(state.recommendedBustIdx);
  closeModal("sizeModal");
  showToast(`Applied ${BUST_PROFILES[state.recommendedBustIdx].label}`);
}

function addCurrentToBag() {
  const item = SWIMWEAR_CATALOG.find(s => s.id === state.selectedSwimId);
  const prof = BUST_PROFILES[state.bustIndex];
  const key = `${item.id}_${state.bustIndex}_${state.recommendedDressSize}`;
  const existing = state.bag.find(b => b.key === key);

  if (existing) existing.qty += 1;
  else state.bag.push({ key, name: item.name, price: item.price, color: item.baseColor, size: state.recommendedDressSize, bustProfile: prof.short, qty: 1 });

  localStorage.setItem("atelier_bag", JSON.stringify(state.bag));
  renderBag();
  toggleDrawer("bagDrawer");
}

function renderBag() {
  const totalQty = state.bag.reduce((s, b) => s + b.qty, 0);
  const subtotal = state.bag.reduce((s, b) => s + b.price * b.qty, 0);
  document.getElementById("bagCount").textContent = totalQty;
  document.getElementById("bagSubtotal").textContent = `$${subtotal.toFixed(2)}`;

  const list = document.getElementById("bagList");
  if (!state.bag.length) {
    list.innerHTML = `<p class="muted-sm">Your shopping bag is currently empty.</p>`;
    return;
  }

  list.innerHTML = state.bag.map((b, idx) => `
    <div class="bag-item">
      <div style="width:42px; height:52px; border-radius:6px; background:${b.color}; border:1px solid var(--border); flex-shrink:0;"></div>
      <div style="flex:1;">
        <div style="font-weight:700; font-size:0.86rem;">${b.name}</div>
        <div class="muted-xs">Size ${b.size} • ${b.bustProfile}</div>
        <div style="font-weight:700; font-size:0.82rem; margin-top:0.15rem;">$${(b.price * b.qty).toFixed(2)}</div>
      </div>
      <div style="display:flex; align-items:center; gap:0.35rem;">
        <button class="btn" style="padding:0.18rem 0.5rem;" onclick="updateBagQty(${idx}, -1)">−</button>
        <span style="font-size:0.82rem; font-weight:700;">${b.qty}</span>
        <button class="btn" style="padding:0.18rem 0.5rem;" onclick="updateBagQty(${idx}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function updateBagQty(idx, delta) {
  state.bag[idx].qty += delta;
  if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
  localStorage.setItem("atelier_bag", JSON.stringify(state.bag));
  renderBag();
}

function checkoutBag() {
  if (!state.bag.length) return showToast("Add a swimwear piece to your bag first");
  state.bag = [];
  localStorage.setItem("atelier_bag", JSON.stringify(state.bag));
  renderBag();
  toggleDrawer("bagDrawer");
  showToast("Atelier custom-fit order confirmed!");
}

function scrollToSection(id, btn) {
  document.querySelectorAll(".nav-tab").forEach(t => t.classList.remove("active"));
  if (btn) btn.classList.add("active");
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function openModal(id) {
  if (id === "sizeModal") calculateSizeGuide();
  document.getElementById(id).classList.add("open");
}
function closeModal(id) { document.getElementById(id).classList.remove("open"); }
function closeModalOnBg(e, id) { if (e.target.id === id) closeModal(id); }
function toggleDrawer(id) { document.getElementById(id).classList.toggle("open"); }

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

window.addEventListener("DOMContentLoaded", () => {
  renderPresetThumbnails();
  updateSelectedPieceCard();
  renderCatalog();
  renderLookbook();
  renderBag();
  loadPresetModel(0, document.querySelector(".preset-card"));
});
