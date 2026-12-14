// =========================================================================
// 1. 20 UNIQUE BOUTIQUE SEAMLESS ONE-PIECE SWIMWEAR COLLECTION
// =========================================================================
const BUST_PROFILES = [
  { label: "Petite / Natural (AA–B)", scale: 0.76, spread: 0.93, lift: -3, supportNote: "Featherlight seamless micro-lining" },
  { label: "Balanced Full (C–DD)", scale: 1.00, spread: 1.00, lift: 0, supportNote: "Contoured seamless underbust knit" },
  { label: "Voluptuous Sculpted (E–G)", scale: 1.24, spread: 1.07, lift: 4, supportNote: "360° power-mesh bust sling + wide U-neck tension" },
  { label: "Full-Bust Heavy (H–J)", scale: 1.46, spread: 1.14, lift: 8, supportNote: "Double-ply compression cradle + reinforced spaghetti straps" },
  { label: "Macromastia Custom Fit (K–N+)", scale: 1.72, spread: 1.21, lift: 13, supportNote: "Atelier architectural bust hammock + high-elasticity seamless recovery" }
];

const SWIMWEAR_CATALOG = [
  { id: 1, name: "Blush Peony Silk-Touch", category: "Botanical", price: 148, baseColor: "#F2C6C2", accentColor: "#D98A8C", pattern: "peony", fabric: "82% Micro-Modal, 18% Lycra • Soft Matte", cut: "Wide Deep U-Neck • High-Waisted • Spaghetti Straps" },
  { id: 2, name: "Seafoam Mist Watercolor", category: "Watercolor", price: 152, baseColor: "#C5E0D8", accentColor: "#7FB3A6", pattern: "watercolor", fabric: "Seamless Italian Jersey • Cloud Soft", cut: "Wide Low-Cut Neckline • High-Waisted Cut" },
  { id: 3, name: "Apricot Bellini Ribbed", category: "Ribbed", price: 144, baseColor: "#F6C9A8", accentColor: "#DF986C", pattern: "ribbed", fabric: "Seamless Micro-Rib Knit • 4-Way Stretch", cut: "Wide Deep U-Neck • Ultra-Fine Spaghetti Straps" },
  { id: 4, name: "Lavender Haze Botanical", category: "Botanical", price: 158, baseColor: "#DCD0EA", accentColor: "#9E84BE", pattern: "botanical", fabric: "Brushed Peach-Skin Seamless Nylon", cut: "Wide Low-Cut Scoop • High-Waisted Leg" },
  { id: 5, name: "Sandstone Shell Terrazzo", category: "Artisan", price: 162, baseColor: "#EFE3D3", accentColor: "#C59B76", pattern: "terrazzo", fabric: "Recycled Econyl Seamless Velvet-Touch", cut: "Deep U-Neck • High-Waisted • Spaghetti Straps" },
  { id: 6, name: "Pistachio Gelato Marbled", category: "Watercolor", price: 154, baseColor: "#D5E4C3", accentColor: "#94B476", pattern: "marble", fabric: "Silky Seamless Second-Skin Lycra", cut: "Wide Deep U-Neck • High-Cut Hip" },
  { id: 7, name: "Buttercream Daisy Meadow", category: "Botanical", price: 150, baseColor: "#F7ECC6", accentColor: "#DFC066", pattern: "floral", fabric: "Soft-Touch Seamless Jacquard", cut: "Wide Low-Cut Neckline • Spaghetti Straps" },
  { id: 8, name: "Rosewater Sunset Ombré", category: "Watercolor", price: 168, baseColor: "#F4C2CE", accentColor: "#E5987E", pattern: "ombre", fabric: "Seamless Dip-Dyed Microfiber", cut: "Wide Deep U-Neck • High-Waisted Contour" },
  { id: 9, name: "Powder Blue Cloud Rib", category: "Ribbed", price: 146, baseColor: "#C8DDF0", accentColor: "#86AED4", pattern: "ribbed", fabric: "Feather-Rib Seamless Stretch", cut: "Deep U-Neck • Spaghetti Straps • High-Leg" },
  { id: 10, name: "Champagne Pearl Shimmer", category: "Ribbed", price: 172, baseColor: "#F2E6D8", accentColor: "#CBB396", pattern: "shimmer", fabric: "Luminous Soft-Lurex Seamless Weave", cut: "Wide Low-Cut Plunge • High-Waisted Bottom" },
  { id: 11, name: "Terracotta Clay Hibiscus", category: "Botanical", price: 160, baseColor: "#E8B7A6", accentColor: "#BD725A", pattern: "peony", fabric: "Matte Seamless Sculpting Knit", cut: "Wide Deep U-Neck • Spaghetti Straps" },
  { id: 12, name: "Mint Sorbet Polka Dot", category: "Artisan", price: 148, baseColor: "#CBE8DE", accentColor: "#75B5A0", pattern: "dots", fabric: "Buttery Seamless Micro-Jersey", cut: "Wide Low-Cut Neckline • High-Waisted Cut" },
  { id: 13, name: "Orchid Dew Abstract Wave", category: "Watercolor", price: 164, baseColor: "#E7C7DF", accentColor: "#B87FA9", pattern: "wave", fabric: "4-Way Stretch Seamless Silk-Knit", cut: "Wide Deep U-Neck • High-Waisted • Spaghetti Straps" },
  { id: 14, name: "Oatmilk Linen-Print Knit", category: "Artisan", price: 156, baseColor: "#EAE1D5", accentColor: "#B7A691", pattern: "linen", fabric: "Textured Soft-Touch Seamless Blend", cut: "Wide Low-Cut Scoop • High-Leg" },
  { id: 15, name: "Peach Nectar Gingham", category: "Artisan", price: 152, baseColor: "#F7D3C1", accentColor: "#E09778", pattern: "gingham", fabric: "Seamless Woven-Look Stretch Microfiber", cut: "Deep U-Neck • Spaghetti Straps • High-Waisted" },
  { id: 16, name: "Sage Leaf Pressed Fern", category: "Botanical", price: 160, baseColor: "#CFDDD0", accentColor: "#849E87", pattern: "botanical", fabric: "Eco-Modal Seamless Soft-Matte", cut: "Wide Deep U-Neck • High-Waisted Bottom" },
  { id: 17, name: "Lilac Mist Tie-Dye", category: "Watercolor", price: 158, baseColor: "#E1D5F0", accentColor: "#A58EC7", pattern: "marble", fabric: "Cloud-Knit Seamless Nylon", cut: "Wide Low-Cut Neckline • Spaghetti Straps" },
  { id: 18, name: "Honeycomb Vanilla Waffle", category: "Ribbed", price: 154, baseColor: "#F5E8CE", accentColor: "#CFAF78", pattern: "waffle", fabric: "Micro-Waffle Seamless Plush Stretch", cut: "Wide Deep U-Neck • High-Waisted Leg" },
  { id: 19, name: "Coral Reef Shell Paisley", category: "Artisan", price: 166, baseColor: "#F4C4B8", accentColor: "#D87E6B", pattern: "wave", fabric: "Italian Seamless Second-Skin Jersey", cut: "Wide Low-Cut Plunge • Spaghetti Straps" },
  { id: 20, name: "Sky Cerulean Lotus", category: "Botanical", price: 162, baseColor: "#C7E0EE", accentColor: "#75A8C7", pattern: "floral", fabric: "Ultra-Soft Seamless Sculpting Microfiber", cut: "Wide Deep U-Neck • High-Waisted • Spaghetti Straps" }
];

// =========================================================================
// 2. APPLICATION STATE (100% LOCAL CLIENT-SIDE — ZERO API KEYS)
// =========================================================================
let state = {
  selectedSwimId: 1,
  bustIndex: 2,
  filter: "all",
  splitPercent: 50,
  overlayOpacity: 1.0,
  inpaintStrength: 0.92,
  showPins: false,
  activePreset: 0,
  customModelImg: null,
  // Normalized anatomical anchor coordinates (0..1) auto-detected or user-adjustable
  anchors: {
    leftShoulder:  { x: 0.33, y: 0.25 },
    rightShoulder: { x: 0.67, y: 0.25 },
    leftWaist:     { x: 0.37, y: 0.54 },
    rightWaist:    { x: 0.63, y: 0.54 },
    leftHip:       { x: 0.30, y: 0.72 },
    rightHip:      { x: 0.70, y: 0.72 },
    crotch:        { x: 0.50, y: 0.83 }
  },
  lookbook: JSON.parse(localStorage.getItem("aurelia_lookbook") || "[]"),
  bag: JSON.parse(localStorage.getItem("aurelia_bag") || "[]"),
  recommendedDressSize: "M",
  recommendedBustIdx: 2
};

// =========================================================================
// 3. PROCEDURAL REAL-FABRIC TEXTURE GENERATOR
// =========================================================================
function createFabricPatternCanvas(item, size = 240) {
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
      for (let i = 0; i < 14; i++) {
        const x = ((i * 67) % size);
        const y = ((i * 93) % size);
        ctx.fillStyle = item.accentColor + "55";
        for (let p = 0; p < 5; p++) {
          const ang = (p * Math.PI * 2) / 5;
          ctx.beginPath();
          ctx.ellipse(x + Math.cos(ang) * 12, y + Math.sin(ang) * 12, 11, 7, ang, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#FFF8E7AA";
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case "botanical": {
      ctx.strokeStyle = item.accentColor + "88";
      ctx.lineWidth = 2;
      for (let i = 0; i < 12; i++) {
        const x = (i * 53) % size;
        const y = (i * 79) % size;
        ctx.beginPath();
        ctx.moveTo(x, y + 24);
        ctx.quadraticCurveTo(x + 8, y, x + 22, y - 16);
        ctx.stroke();
        ctx.fillStyle = item.accentColor + "55";
        ctx.beginPath();
        ctx.ellipse(x + 12, y + 2, 9, 4, -0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case "watercolor":
    case "marble": {
      for (let i = 0; i < 10; i++) {
        const gx = (i * 71) % size;
        const gy = (i * 47) % size;
        const grad = ctx.createRadialGradient(gx, gy, 5, gx, gy, 65);
        grad.addColorStop(0, item.accentColor + "66");
        grad.addColorStop(1, item.baseColor + "00");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(gx, gy, 65, 0, Math.PI * 2);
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
      for (let x = 0; x < size; x += 6) {
        ctx.fillStyle = x % 12 === 0 ? "rgba(255,255,255,0.28)" : item.accentColor + "33";
        ctx.fillRect(x, 0, 3, size);
      }
      break;
    }
    case "terrazzo": {
      const colors = [item.accentColor + "99", "#FFFFFFAA", "#8C7A6B66"];
      for (let i = 0; i < 36; i++) {
        ctx.fillStyle = colors[i % colors.length];
        const x = (i * 41) % size;
        const y = (i * 67) % size;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 10, y + 4);
        ctx.lineTo(x + 5, y + 12);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }
    case "dots": {
      ctx.fillStyle = item.accentColor + "77";
      for (let y = 12; y < size; y += 26) {
        for (let x = 12; x < size; x += 26) {
          ctx.beginPath();
          ctx.arc(x + (y % 52 === 0 ? 13 : 0), y, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }
    case "wave": {
      ctx.strokeStyle = item.accentColor + "77";
      ctx.lineWidth = 4;
      for (let y = 10; y < size; y += 24) {
        ctx.beginPath();
        for (let x = 0; x <= size; x += 12) {
          ctx.lineTo(x, y + Math.sin(x * 0.08) * 6);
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

  // Subtle seamless micro-knit weave
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  for (let y = 0; y < size; y += 3) {
    ctx.fillRect(0, y, size, 1);
  }
  ctx.restore();
  return c;
}

// =========================================================================
// 4. REALISTIC BOUTIQUE MANNEQUIN + SEAMLESS SWIMWEAR RENDERER
// =========================================================================
function renderMannequinCard(canvas, item, bustIdx) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width = 300;
  const h = canvas.height = 360;
  ctx.clearRect(0, 0, w, h);

  const prof = BUST_PROFILES[bustIdx];
  const cx = w / 2;

  const bgGrad = ctx.createRadialGradient(cx, 165, 15, cx, 175, 160);
  bgGrad.addColorStop(0, "#FFFFFF");
  bgGrad.addColorStop(1, "#EAE2D6");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  const skinGrad = ctx.createLinearGradient(cx - 65, 40, cx + 65, 320);
  skinGrad.addColorStop(0, "#E7D5C5");
  skinGrad.addColorStop(0.5, "#F2E4D7");
  skinGrad.addColorStop(1, "#D8C1AE");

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

  ctx.strokeStyle = "rgba(155, 122, 98, 0.35)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx - 48, 66);
  ctx.quadraticCurveTo(cx - 20, 74, cx - 5, 70);
  ctx.moveTo(cx + 48, 66);
  ctx.quadraticCurveTo(cx + 20, 74, cx + 5, 70);
  ctx.stroke();

  const patternCanvas = createFabricPatternCanvas(item, 220);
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
  ctx.lineWidth = 1.5;
  ctx.stroke();

  [-1, 1].forEach(dir => {
    const bx = cx + dir * bustOffsetX;
    const by = bustCenterY;

    const bustGrad = ctx.createRadialGradient(
      bx - dir * 5, by - 7, bustRadius * 0.12,
      bx, by + 3, bustRadius * 1.08
    );
    bustGrad.addColorStop(0, "rgba(255, 255, 255, 0.34)");
    bustGrad.addColorStop(0.65, "rgba(255, 255, 255, 0.04)");
    bustGrad.addColorStop(1, "rgba(65, 42, 32, 0.26)");

    ctx.fillStyle = bustGrad;
    ctx.beginPath();
    ctx.arc(bx, by, bustRadius, 0, Math.PI * 2);
    ctx.fill();

    const apexX = bx + dir * (bustRadius * 0.14);
    const apexY = by + bustRadius * 0.16;
    const apexGrad = ctx.createRadialGradient(apexX - 1.5, apexY - 1.5, 0.5, apexX, apexY, 5.5);
    apexGrad.addColorStop(0, "rgba(255,255,255,0.55)");
    apexGrad.addColorStop(0.55, "rgba(85,55,45,0.22)");
    apexGrad.addColorStop(1, "rgba(85,55,45,0)");
    ctx.fillStyle = apexGrad;
    ctx.beginPath();
    ctx.arc(apexX, apexY, 5.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

// =========================================================================
// 5. CATALOG RENDERING & FILTERING
// =========================================================================
function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  grid.innerHTML = "";

  const filtered = SWIMWEAR_CATALOG.filter(item => {
    if (state.filter === "all") return true;
    return item.category === state.filter;
  });

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "swim-card" + (item.id === state.selectedSwimId ? " selected" : "");
    card.onclick = () => selectSwimwear(item.id);

    card.innerHTML = `
      <div class="mannequin-stage">
        <div class="fabric-swatch-pill">
          <span class="swatch-dot" style="background:${item.baseColor}"></span>
          <span>${item.category}</span>
        </div>
        <canvas id="mann_${item.id}"></canvas>
      </div>
      <div class="card-body">
        <div>
          <div class="card-title">#${String(item.id).padStart(2, "0")} ${item.name}</div>
          <div class="card-meta" style="margin-top:0.2rem;">${item.cut}</div>
          <div class="card-meta" style="font-size:0.71rem; color:#8A7E72; margin-top:0.15rem;">${item.fabric}</div>
        </div>
        <div class="card-footer">
          <span class="price">$${item.price}</span>
          <span style="font-size:0.74rem; font-weight:700; color:var(--accent);">
            ${item.id === state.selectedSwimId ? "● Active in Studio" : "Try On →"}
          </span>
        </div>
      </div>
    `;
    grid.appendChild(card);

    const canvas = card.querySelector("canvas");
    renderMannequinCard(canvas, item, state.bustIndex);
  });
}

function setFilter(filter, btn) {
  state.filter = filter;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderCatalog();
}

function selectSwimwear(id) {
  state.selectedSwimId = id;
  const item = SWIMWEAR_CATALOG.find(s => s.id === id);
  document.getElementById("activeGarmentLabel").textContent =
    `Selected: #${String(item.id).padStart(2, "0")} ${item.name} (${item.cut})`;
  renderCatalog();
  renderTryOnComposite();
}

function syncBustSelection(val) {
  state.bustIndex = parseInt(val, 10);
  document.getElementById("mannequinBustSelect").value = state.bustIndex;
  document.getElementById("bustSlider").value = state.bustIndex;
  document.getElementById("bustReadout").textContent = BUST_PROFILES[state.bustIndex].label;
  renderCatalog();
  renderTryOnComposite();
}

// =========================================================================
// 6. STUDIO SUBJECT PRESETS & CUSTOM MODEL PHOTO UPLOADER
// =========================================================================
const MODEL_PRESETS = [
  { name: "Studio Model A", bgTop: "#EFE7DC", bgBot: "#D9CBB8", skin: "#E7B99B", hair: "#2B1E1A", origTop: "#3A6B78" },
  { name: "Resort Model B", bgTop: "#D9E8EE", bgBot: "#EFE3CE", skin: "#C68B66", hair: "#1B1513", origTop: "#2B4C59" },
  { name: "Editorial C", bgTop: "#EAE2DA", bgBot: "#CFC2B4", skin: "#F0C9B1", hair: "#6E432C", origTop: "#5E4B45" }
];

function drawPresetSubject(ctx, w, h, presetIdx) {
  const p = MODEL_PRESETS[presetIdx];
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, p.bgTop);
  bg.addColorStop(1, p.bgBot);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const cx = w / 2;

  // Hair back
  ctx.fillStyle = p.hair;
  ctx.beginPath();
  ctx.ellipse(cx, 128, 52, 82, 0, 0, Math.PI * 2);
  ctx.fill();

  // Skin body
  ctx.fillStyle = p.skin;
  ctx.fillRect(cx - 15, 136, 30, 34);
  ctx.beginPath();
  ctx.moveTo(cx - 16, 162);
  ctx.quadraticCurveTo(cx - 72, 174, cx - 74, 212);
  ctx.quadraticCurveTo(cx - 60, 275, cx - 48, 326);
  ctx.quadraticCurveTo(cx - 80, 385, cx - 74, 465);
  ctx.lineTo(cx - 60, h);
  ctx.lineTo(cx + 60, h);
  ctx.lineTo(cx + 74, 465);
  ctx.quadraticCurveTo(cx + 80, 385, cx + 48, 326);
  ctx.quadraticCurveTo(cx + 60, 275, cx + 74, 212);
  ctx.quadraticCurveTo(cx + 72, 174, cx + 16, 162);
  ctx.closePath();
  ctx.fill();

  // Arms
  ctx.fillStyle = p.skin;
  ctx.beginPath();
  ctx.roundRect(cx - 94, 185, 22, 195, 11);
  ctx.roundRect(cx + 72, 185, 22, 195, 11);
  ctx.fill();

  // Head & Face
  ctx.beginPath();
  ctx.ellipse(cx, 102, 33, 42, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = p.hair;
  ctx.beginPath();
  ctx.arc(cx, 94, 36, Math.PI, 0);
  ctx.quadraticCurveTo(cx + 42, 140, cx + 34, 172);
  ctx.lineTo(cx + 28, 114);
  ctx.quadraticCurveTo(cx, 84, cx - 28, 114);
  ctx.lineTo(cx - 34, 172);
  ctx.quadraticCurveTo(cx - 42, 140, cx - 36, 94);
  ctx.fill();

  ctx.fillStyle = "#2C221E";
  ctx.beginPath();
  ctx.ellipse(cx - 12, 100, 4, 2.3, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 12, 100, 4, 2.3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#C4746B";
  ctx.beginPath();
  ctx.ellipse(cx, 125, 8.5, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Original T-shirt outfit (so user sees real clothing removal + swimwear replacement)
  ctx.fillStyle = p.origTop;
  ctx.beginPath();
  ctx.moveTo(cx - 24, 164);
  ctx.lineTo(cx - 86, 178);
  ctx.lineTo(cx - 102, 265);
  ctx.lineTo(cx - 68, 272);
  ctx.lineTo(cx - 56, 435);
  ctx.lineTo(cx + 56, 435);
  ctx.lineTo(cx + 68, 272);
  ctx.lineTo(cx + 102, 265);
  ctx.lineTo(cx + 86, 178);
  ctx.lineTo(cx + 24, 164);
  ctx.quadraticCurveTo(cx, 180, cx - 24, 164);
  ctx.closePath();
  ctx.fill();
}

function loadPresetModel(idx, btn) {
  state.activePreset = idx;
  state.customModelImg = null;
  document.querySelectorAll(".preset-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  state.anchors = {
    leftShoulder:  { x: 0.34, y: 0.275 },
    rightShoulder: { x: 0.66, y: 0.275 },
    leftWaist:     { x: 0.38, y: 0.51 },
    rightWaist:    { x: 0.62, y: 0.51 },
    leftHip:       { x: 0.34, y: 0.65 },
    rightHip:      { x: 0.66, y: 0.65 },
    crotch:        { x: 0.50, y: 0.73 }
  };
  renderTryOnComposite();
}

function handleModelUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      state.customModelImg = img;
      document.querySelectorAll(".preset-btn").forEach(b => b.classList.remove("active"));
      autoDetectBodyAndRender();
      showToast("Foto diunggah • Auto-deteksi postur & warna kulit diterapkan");
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// =========================================================================
// 7. AUTO BODY LANDMARK DETECTION + SKIN INPAINTING + 3D SWIMWEAR ENGINE
//    (100% CLIENT-SIDE — ZERO API KEYS REQUIRED)
// =========================================================================
let mpPose = null;
if (typeof Pose !== "undefined") {
  try {
    mpPose = new Pose({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose@0.5.1675469404/${file}`
    });
    mpPose.setOptions({
      modelComplexity: 1,
      smoothLandmarks: true,
      minDetectionConfidence: 0.45,
      minTrackingConfidence: 0.45
    });
  } catch (e) {
    mpPose = null;
  }
}

async function autoDetectBodyAndRender() {
  renderOriginalToCanvas();
  const origCanvas = document.getElementById("canvasOriginal");

  // 1. Try MediaPipe Pose if loaded
  if (mpPose && state.customModelImg) {
    try {
      await new Promise((resolve) => {
        const timeout = setTimeout(resolve, 1800);
        mpPose.onResults((results) => {
          clearTimeout(timeout);
          if (results.poseLandmarks) {
            const lm = results.poseLandmarks;
            // MediaPipe indices: 11=left_shoulder, 12=right_shoulder, 23=left_hip, 24=right_hip
            const rSh = lm[12];
            const lSh = lm[11];
            const rHp = lm[24];
            const lHp = lm[23];
            if (rSh && lSh && rHp && lHp) {
              const sLeft = Math.min(rSh.x, lSh.x);
              const sRight = Math.max(rSh.x, lSh.x);
              const sY = (rSh.y + lSh.y) / 2;
              const hLeft = Math.min(rHp.x, lHp.x);
              const hRight = Math.max(rHp.x, lHp.x);
              const hY = (rHp.y + lHp.y) / 2;
              const torsoH = Math.max(0.25, hY - sY);

              state.anchors.leftShoulder  = { x: clamp01(sLeft + 0.02), y: clamp01(sY) };
              state.anchors.rightShoulder = { x: clamp01(sRight - 0.02), y: clamp01(sY) };
              state.anchors.leftWaist     = { x: clamp01((sLeft + hLeft) * 0.5 + 0.03), y: clamp01(sY + torsoH * 0.58) };
              state.anchors.rightWaist    = { x: clamp01((sRight + hRight) * 0.5 - 0.03), y: clamp01(sY + torsoH * 0.58) };
              state.anchors.leftHip       = { x: clamp01(hLeft - 0.03), y: clamp01(hY + torsoH * 0.14) };
              state.anchors.rightHip      = { x: clamp01(hRight + 0.03), y: clamp01(hY + torsoH * 0.14) };
              state.anchors.crotch        = { x: clamp01((hLeft + hRight) * 0.5), y: clamp01(hY + torsoH * 0.34) };
            }
          }
          resolve();
        });
        mpPose.send({ image: origCanvas });
      });
      renderTryOnComposite();
      return;
    } catch (e) {
      // Fall through to deterministic pixel vision estimator
    }
  }

  // 2. Deterministic Pixel-Vision Torso & Skin Silhouette Estimator (works 100% offline)
  estimateAnchorsFromPixels(origCanvas);
  renderTryOnComposite();
}

function clamp01(v) {
  return Math.max(0.05, Math.min(0.95, v));
}

function estimateAnchorsFromPixels(canvas) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext("2d");
  const imgData = ctx.getImageData(0, 0, w, h).data;

  // Sample border background color
  let bgR = 0, bgG = 0, bgB = 0, bgCount = 0;
  for (let y = 0; y < h; y += 8) {
    for (const x of [4, w - 5]) {
      const idx = (y * w + x) * 4;
      bgR += imgData[idx];
      bgG += imgData[idx + 1];
      bgB += imgData[idx + 2];
      bgCount++;
    }
  }
  bgR /= bgCount; bgG /= bgCount; bgB /= bgCount;

  // Scan horizontal foreground span at chest (y=35%) and hip (y=68%)
  const findSpan = (yNorm) => {
    const y = Math.floor(h * yNorm);
    let minX = w, maxX = 0, found = 0;
    for (let x = Math.floor(w * 0.12); x < Math.floor(w * 0.88); x += 2) {
      const idx = (y * w + x) * 4;
      const dist = Math.hypot(imgData[idx] - bgR, imgData[idx + 1] - bgG, imgData[idx + 2] - bgB);
      if (dist > 34) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        found++;
      }
    }
    if (found < 15 || maxX - minX < w * 0.2) return { left: 0.30, right: 0.70 };
    return { left: minX / w, right: maxX / w };
  };

  // Detect whether head is visible at top or photo is cropped at neck/shoulders (like a torso shot)
  let topSkinRows = 0;
  for (let y = Math.floor(h * 0.04); y < Math.floor(h * 0.16); y += 2) {
    const idx = (y * w + Math.floor(w * 0.5)) * 4;
    if (isSkinRGB(imgData[idx], imgData[idx + 1], imgData[idx + 2])) topSkinRows++;
  }
  const isCroppedTorso = topSkinRows > 6;
  const shoulderY = isCroppedTorso ? 0.12 : 0.26;
  const chestSpan = findSpan(shoulderY + 0.14);
  const hipSpan = findSpan(Math.min(0.85, shoulderY + 0.48));

  const torsoW = Math.min(0.46, Math.max(0.28, (chestSpan.right - chestSpan.left) * 0.62));
  const midX = (chestSpan.left + chestSpan.right) * 0.5;

  state.anchors.leftShoulder  = { x: clamp01(midX - torsoW * 0.48), y: shoulderY };
  state.anchors.rightShoulder = { x: clamp01(midX + torsoW * 0.48), y: shoulderY };
  state.anchors.leftWaist     = { x: clamp01(midX - torsoW * 0.41), y: clamp01(shoulderY + 0.32) };
  state.anchors.rightWaist    = { x: clamp01(midX + torsoW * 0.41), y: clamp01(shoulderY + 0.32) };
  state.anchors.leftHip       = { x: clamp01(midX - Math.max(torsoW * 0.52, (hipSpan.right - hipSpan.left) * 0.34)), y: clamp01(shoulderY + 0.50) };
  state.anchors.rightHip      = { x: clamp01(midX + Math.max(torsoW * 0.52, (hipSpan.right - hipSpan.left) * 0.34)), y: clamp01(shoulderY + 0.50) };
  state.anchors.crotch        = { x: clamp01(midX), y: clamp01(shoulderY + 0.64) };
}

function isSkinRGB(r, g, b) {
  // Broad YCbCr + RGB human skin classifier covering light to deep skin tones
  const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
  const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
  return (r > 55 && g > 35 && b > 20 && r > g && r > b && Math.abs(r - g) > 10 && cr >= 132 && cr <= 178 && cb >= 76 && cb <= 128);
}

function sampleSubjectSkinTone(ctx, w, h) {
  const data = ctx.getImageData(0, 0, w, h).data;
  const samples = [];
  // Scan neck, upper chest, and arms (left/right flanks)
  for (let y = Math.floor(h * 0.05); y < Math.floor(h * 0.85); y += 4) {
    for (let x = Math.floor(w * 0.08); x < Math.floor(w * 0.92); x += 4) {
      const idx = (y * w + x) * 4;
      const r = data[idx], g = data[idx + 1], b = data[idx + 2];
      if (isSkinRGB(r, g, b)) {
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        samples.push({ r, g, b, lum });
      }
    }
  }

  if (samples.length < 25) {
    return {
      base: "rgb(224, 178, 148)",
      light: "rgb(242, 202, 174)",
      shadow: "rgb(184, 136, 108)",
      deepShadow: "rgb(148, 102, 78)"
    };
  }

  samples.sort((a, b) => a.lum - b.lum);
  const mid = samples[Math.floor(samples.length * 0.52)];
  const hi  = samples[Math.floor(samples.length * 0.80)];
  const lo  = samples[Math.floor(samples.length * 0.22)];

  return {
    base: `rgb(${mid.r}, ${mid.g}, ${mid.b})`,
    light: `rgb(${Math.min(255, hi.r + 6)}, ${Math.min(255, hi.g + 5)}, ${Math.min(255, hi.b + 4)})`,
    shadow: `rgb(${lo.r}, ${lo.g}, ${lo.b})`,
    deepShadow: `rgb(${Math.max(40, lo.r - 28)}, ${Math.max(25, lo.g - 26)}, ${Math.max(20, lo.b - 24)})`
  };
}

function renderOriginalToCanvas() {
  const origCanvas = document.getElementById("canvasOriginal");
  if (state.customModelImg) {
    const maxDim = 680;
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
    origCanvas.width = 480;
    origCanvas.height = 640;
    drawPresetSubject(origCanvas.getContext("2d"), 480, 640, state.activePreset);
  }
}

function renderTryOnComposite() {
  renderOriginalToCanvas();
  const origCanvas = document.getElementById("canvasOriginal");
  const resCanvas = document.getElementById("canvasResult");
  const w = resCanvas.width = origCanvas.width;
  const h = resCanvas.height = origCanvas.height;

  const rCtx = resCanvas.getContext("2d");
  // Start with exact original image so face, hair, and background remain 100% locked
  rCtx.drawImage(origCanvas, 0, 0);

  const skin = sampleSubjectSkinTone(origCanvas.getContext("2d"), w, h);
  const item = SWIMWEAR_CATALOG.find(s => s.id === state.selectedSwimId);
  const prof = BUST_PROFILES[state.bustIndex];

  const a = state.anchors;
  const ls = { x: a.leftShoulder.x * w,  y: a.leftShoulder.y * h };
  const rs = { x: a.rightShoulder.x * w, y: a.rightShoulder.y * h };
  const lw = { x: a.leftWaist.x * w,     y: a.leftWaist.y * h };
  const rw = { x: a.rightWaist.x * w,    y: a.rightWaist.y * h };
  const lh = { x: a.leftHip.x * w,       y: a.leftHip.y * h };
  const rh = { x: a.rightHip.x * w,      y: a.rightHip.y * h };
  const cr = { x: a.crotch.x * w,        y: a.crotch.y * h };

  const shoulderMidX = (ls.x + rs.x) * 0.5;
  const shoulderMidY = (ls.y + rs.y) * 0.5;
  const shoulderSpan = Math.hypot(rs.x - ls.x, rs.y - ls.y);
  const torsoHeight  = Math.max(80, cr.y - shoulderMidY);

  // -----------------------------------------------------------------------
  // STAGE A: SLEEVE & COLLAR CLOTHING REMOVAL -> ANATOMICAL SKIN SYNTHESIS
  // Replaces original shirt/sleeves around shoulders, décolletage, upper arms
  // & high-cut upper hips with realistic shaded skin matching the subject!
  // -----------------------------------------------------------------------
  if (state.inpaintStrength > 0.02) {
    rCtx.save();
    rCtx.globalAlpha = state.inpaintStrength;

    // 1. Synthesize realistic neck, shoulders, décolletage & upper arms skin region
    const skinGrad = rCtx.createLinearGradient(ls.x - shoulderSpan * 0.25, shoulderMidY, rs.x + shoulderSpan * 0.25, cr.y);
    skinGrad.addColorStop(0, skin.shadow);
    skinGrad.addColorStop(0.28, skin.base);
    skinGrad.addColorStop(0.52, skin.light);
    skinGrad.addColorStop(0.76, skin.base);
    skinGrad.addColorStop(1, skin.shadow);

    rCtx.fillStyle = skinGrad;
    rCtx.beginPath();
    // Neck base
    rCtx.moveTo(shoulderMidX - shoulderSpan * 0.19, shoulderMidY - torsoHeight * 0.08);
    rCtx.lineTo(shoulderMidX + shoulderSpan * 0.19, shoulderMidY - torsoHeight * 0.08);
    // Right shoulder & outer sleeve/upper arm replacement
    rCtx.quadraticCurveTo(rs.x + shoulderSpan * 0.22, rs.y + torsoHeight * 0.03, rs.x + shoulderSpan * 0.30, rs.y + torsoHeight * 0.42);
    rCtx.lineTo(rs.x + shoulderSpan * 0.13, rs.y + torsoHeight * 0.44);
    // Right torso side & high-cut hip skin
    rCtx.lineTo(rw.x + shoulderSpan * 0.03, rw.y);
    rCtx.quadraticCurveTo(rh.x + shoulderSpan * 0.08, rh.y, rh.x + shoulderSpan * 0.04, cr.y + torsoHeight * 0.14);
    rCtx.lineTo(cr.x + shoulderSpan * 0.06, cr.y + torsoHeight * 0.16);
    rCtx.lineTo(cr.x - shoulderSpan * 0.06, cr.y + torsoHeight * 0.16);
    rCtx.lineTo(lh.x - shoulderSpan * 0.04, cr.y + torsoHeight * 0.14);
    rCtx.quadraticCurveTo(lh.x - shoulderSpan * 0.08, lh.y, lw.x - shoulderSpan * 0.03, lw.y);
    // Left torso side & left sleeve/upper arm replacement
    rCtx.lineTo(ls.x - shoulderSpan * 0.13, ls.y + torsoHeight * 0.44);
    rCtx.lineTo(ls.x - shoulderSpan * 0.30, ls.y + torsoHeight * 0.42);
    rCtx.quadraticCurveTo(ls.x - shoulderSpan * 0.22, ls.y + torsoHeight * 0.03, shoulderMidX - shoulderSpan * 0.19, shoulderMidY - torsoHeight * 0.08);
    rCtx.closePath();
    rCtx.fill();

    // Soft anatomical shading: clavicles, under-arm creases, & cleavage shadow
    rCtx.strokeStyle = skin.shadow;
    rCtx.lineWidth = Math.max(1.5, shoulderSpan * 0.012);
    rCtx.beginPath();
    // Clavicles
    rCtx.moveTo(ls.x + shoulderSpan * 0.04, ls.y + torsoHeight * 0.04);
    rCtx.quadraticCurveTo(shoulderMidX - shoulderSpan * 0.12, shoulderMidY + torsoHeight * 0.07, shoulderMidX - shoulderSpan * 0.03, shoulderMidY + torsoHeight * 0.06);
    rCtx.moveTo(rs.x - shoulderSpan * 0.04, rs.y + torsoHeight * 0.04);
    rCtx.quadraticCurveTo(shoulderMidX + shoulderSpan * 0.12, shoulderMidY + torsoHeight * 0.07, shoulderMidX + shoulderSpan * 0.03, shoulderMidY + torsoHeight * 0.06);
    // Underarm/arm separation shadow
    rCtx.moveTo(ls.x + shoulderSpan * 0.02, ls.y + torsoHeight * 0.16);
    rCtx.lineTo(lw.x - shoulderSpan * 0.01, lw.y - torsoHeight * 0.04);
    rCtx.moveTo(rs.x - shoulderSpan * 0.02, rs.y + torsoHeight * 0.16);
    rCtx.lineTo(rw.x + shoulderSpan * 0.01, rw.y - torsoHeight * 0.04);
    rCtx.stroke();

    // Soft décolletage cleavage shadow inside the wide deep U-neck
    const cleavY = shoulderMidY + torsoHeight * 0.26;
    const cleavGrad = rCtx.createRadialGradient(shoulderMidX, cleavY, 1, shoulderMidX, cleavY, shoulderSpan * 0.14);
    cleavGrad.addColorStop(0, skin.deepShadow);
    cleavGrad.addColorStop(1, "rgba(0,0,0,0)");
    rCtx.fillStyle = cleavGrad;
    rCtx.beginPath();
    rCtx.arc(shoulderMidX, cleavY, shoulderSpan * 0.14, 0, Math.PI * 2);
    rCtx.fill();

    rCtx.restore();
  }

  // -----------------------------------------------------------------------
  // STAGE B: SEAMLESS ONE-PIECE SWIMWEAR WARP & 3D VOLUMETRIC BUST RENDER
  // -----------------------------------------------------------------------
  const patternCanvas = createFabricPatternCanvas(item, Math.max(180, Math.round(shoulderSpan * 0.9)));
  const fabricPattern = rCtx.createPattern(patternCanvas, "repeat");

  const bustCenterY = shoulderMidY + torsoHeight * (0.29 + prof.lift * 0.0025);
  const uNeckBottomY = shoulderMidY + torsoHeight * (0.37 + prof.lift * 0.002);
  const bustRadius = shoulderSpan * 0.175 * prof.scale;
  const bustOffsetX = shoulderSpan * 0.17 * prof.spread;

  // Spaghetti strap anchor points on shoulders
  const lStrapOutX = ls.x + shoulderSpan * 0.08;
  const lStrapInX  = ls.x + shoulderSpan * 0.125;
  const rStrapOutX = rs.x - shoulderSpan * 0.08;
  const rStrapInX  = rs.x - shoulderSpan * 0.125;

  rCtx.save();
  rCtx.beginPath();
  // Left spaghetti strap
  rCtx.moveTo(lStrapOutX, ls.y + torsoHeight * 0.01);
  rCtx.lineTo(ls.x + shoulderSpan * 0.06, shoulderMidY + torsoHeight * 0.16);
  // Left voluptuous outer bust curve
  rCtx.bezierCurveTo(
    shoulderMidX - bustOffsetX - bustRadius * 1.15, bustCenterY - bustRadius * 0.45,
    shoulderMidX - bustOffsetX - bustRadius * 1.15, bustCenterY + bustRadius * 0.95,
    lw.x, lw.y
  );
  // High-waisted hip & high-cut leg opening
  rCtx.quadraticCurveTo(lh.x - shoulderSpan * 0.03, lh.y - torsoHeight * 0.04, lh.x, lh.y);
  rCtx.quadraticCurveTo((lh.x + cr.x) * 0.5, lh.y + torsoHeight * 0.04, cr.x - shoulderSpan * 0.055, cr.y);
  rCtx.lineTo(cr.x + shoulderSpan * 0.055, cr.y);
  rCtx.quadraticCurveTo((rh.x + cr.x) * 0.5, rh.y + torsoHeight * 0.04, rh.x, rh.y);
  rCtx.quadraticCurveTo(rh.x + shoulderSpan * 0.03, rh.y - torsoHeight * 0.04, rw.x, rw.y);
  // Right voluptuous outer bust curve
  rCtx.bezierCurveTo(
    shoulderMidX + bustOffsetX + bustRadius * 1.15, bustCenterY + bustRadius * 0.95,
    shoulderMidX + bustOffsetX + bustRadius * 1.15, bustCenterY - bustRadius * 0.45,
    rs.x - shoulderSpan * 0.06, shoulderMidY + torsoHeight * 0.16
  );
  // Right spaghetti strap
  rCtx.lineTo(rStrapOutX, rs.y + torsoHeight * 0.01);
  rCtx.lineTo(rStrapInX, rs.y + torsoHeight * 0.01);
  // Wide Deep U-Neck / Low-Cut Neckline scoop
  rCtx.bezierCurveTo(
    shoulderMidX + shoulderSpan * 0.25, uNeckBottomY,
    shoulderMidX - shoulderSpan * 0.25, uNeckBottomY,
    lStrapInX, ls.y + torsoHeight * 0.01
  );
  rCtx.closePath();

  // Fill with real fabric print
  rCtx.fillStyle = fabricPattern;
  rCtx.fill();

  // Seamless soft trim edge
  rCtx.strokeStyle = item.accentColor;
  rCtx.lineWidth = Math.max(1.4, shoulderSpan * 0.009);
  rCtx.stroke();

  // Ambient occlusion & torso side shading so fabric wraps around 3D body
  const torsoWrapGrad = rCtx.createLinearGradient(lh.x, shoulderMidY, rh.x, shoulderMidY);
  torsoWrapGrad.addColorStop(0, "rgba(35, 22, 18, 0.26)");
  torsoWrapGrad.addColorStop(0.22, "rgba(255, 255, 255, 0.06)");
  torsoWrapGrad.addColorStop(0.50, "rgba(255, 255, 255, 0.14)");
  torsoWrapGrad.addColorStop(0.78, "rgba(255, 255, 255, 0.06)");
  torsoWrapGrad.addColorStop(1, "rgba(35, 22, 18, 0.26)");
  rCtx.fillStyle = torsoWrapGrad;
  rCtx.fill();

  // 3D Sculpted Bust Highlights, Under-Bust Tension & Apex Contour
  [-1, 1].forEach(dir => {
    const bx = shoulderMidX + dir * bustOffsetX;
    const by = bustCenterY;

    const bGrad = rCtx.createRadialGradient(
      bx - dir * (bustRadius * 0.22), by - (bustRadius * 0.26), bustRadius * 0.12,
      bx, by + (bustRadius * 0.12), bustRadius * 1.08
    );
    bGrad.addColorStop(0, "rgba(255, 255, 255, 0.36)");
    bGrad.addColorStop(0.62, "rgba(255, 255, 255, 0.03)");
    bGrad.addColorStop(1, "rgba(42, 24, 18, 0.32)");

    rCtx.fillStyle = bGrad;
    rCtx.beginPath();
    rCtx.arc(bx, by, bustRadius, 0, Math.PI * 2);
    rCtx.fill();

    // Subtle seamless fabric apex highlight & micro-shadow
    const apexX = bx + dir * (bustRadius * 0.14);
    const apexY = by + bustRadius * 0.15;
    const apexR = Math.max(3.5, bustRadius * 0.19);
    const aGrad = rCtx.createRadialGradient(apexX - 1.5, apexY - 1.5, 0.5, apexX, apexY, apexR);
    aGrad.addColorStop(0, "rgba(255, 255, 255, 0.54)");
    aGrad.addColorStop(0.55, "rgba(75, 45, 35, 0.24)");
    aGrad.addColorStop(1, "rgba(75, 45, 35, 0)");
    rCtx.fillStyle = aGrad;
    rCtx.beginPath();
    rCtx.arc(apexX, apexY, apexR, 0, Math.PI * 2);
    rCtx.fill();
  });

  // High-waisted seamless waist contour sheen
  rCtx.strokeStyle = "rgba(255, 255, 255, 0.24)";
  rCtx.lineWidth = 1.2;
  rCtx.beginPath();
  rCtx.moveTo(lw.x + 2, lw.y);
  rCtx.quadraticCurveTo(shoulderMidX, (lw.y + rw.y) * 0.5 + torsoHeight * 0.03, rw.x - 2, rw.y);
  rCtx.stroke();

  rCtx.restore();

  updateComparisonView();
  drawAnchorPinsOverlay();
}

// =========================================================================
// 8. INTERACTIVE BODY ANCHOR PINS, SPLIT SLIDER & FIT OVERLAY SLIDER
// =========================================================================
function toggleAnchorPins(checked) {
  state.showPins = checked;
  const pinCanvas = document.getElementById("canvasOverlayPins");
  pinCanvas.style.pointerEvents = checked ? "auto" : "none";
  drawAnchorPinsOverlay();
}

function drawAnchorPinsOverlay() {
  const origCanvas = document.getElementById("canvasOriginal");
  const pinCanvas = document.getElementById("canvasOverlayPins");
  pinCanvas.width = origCanvas.width;
  pinCanvas.height = origCanvas.height;
  const ctx = pinCanvas.getContext("2d");
  ctx.clearRect(0, 0, pinCanvas.width, pinCanvas.height);

  if (!state.showPins) return;

  const labels = {
    leftShoulder: "L-Shoulder",
    rightShoulder: "R-Shoulder",
    leftWaist: "L-Waist",
    rightWaist: "R-Waist",
    leftHip: "L-Hip",
    rightHip: "R-Hip",
    crotch: "Hem"
  };

  Object.entries(state.anchors).forEach(([key, pt]) => {
    const px = pt.x * pinCanvas.width;
    const py = pt.y * pinCanvas.height;

    ctx.fillStyle = "#B86B4B";
    ctx.beginPath();
    ctx.arc(px, py, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = "rgba(28,25,23,0.82)";
    ctx.font = "700 11px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(labels[key], px + 11, py + 4);
  });
}

(function initInteractiveViewport() {
  const vp = document.getElementById("comparisonViewport");
  const pinCanvas = document.getElementById("canvasOverlayPins");
  let draggingSplit = false;
  let activePinKey = null;

  const getNormCoords = (clientX, clientY) => {
    const rect = vp.getBoundingClientRect();
    return {
      x: clamp01((clientX - rect.left) / rect.width),
      y: clamp01((clientY - rect.top) / rect.height)
    };
  };

  pinCanvas.addEventListener("pointerdown", e => {
    if (!state.showPins) return;
    const pos = getNormCoords(e.clientX, e.clientY);
    let closest = null, bestDist = 0.06;
    Object.entries(state.anchors).forEach(([k, pt]) => {
      const d = Math.hypot(pt.x - pos.x, pt.y - pos.y);
      if (d < bestDist) { bestDist = d; closest = k; }
    });
    if (closest) {
      activePinKey = closest;
      e.stopPropagation();
    }
  });

  vp.addEventListener("pointerdown", e => {
    if (activePinKey) return;
    draggingSplit = true;
    const rect = vp.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    updateSplit(pct);
  });

  window.addEventListener("pointermove", e => {
    if (activePinKey) {
      const pos = getNormCoords(e.clientX, e.clientY);
      state.anchors[activePinKey] = pos;
      renderTryOnComposite();
      return;
    }
    if (draggingSplit) {
      const rect = vp.getBoundingClientRect();
      const pct = Math.max(0, Math.min(100, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
      updateSplit(pct);
    }
  });

  window.addEventListener("pointerup", () => {
    draggingSplit = false;
    activePinKey = null;
  });
})();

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

function updateInpaintStrength(val) {
  state.inpaintStrength = Number(val) / 100;
  document.getElementById("inpaintPct").textContent = `${val}%`;
  renderTryOnComposite();
}

function updateComparisonView() {
  const resCanvas = document.getElementById("canvasResult");
  const divider = document.getElementById("wipeDivider");
  resCanvas.style.clipPath = `inset(0 0 0 ${state.splitPercent}%)`;
  resCanvas.style.opacity = state.overlayOpacity;
  divider.style.left = `${state.splitPercent}%`;
}

// =========================================================================
// 9. CUSTOM PRODUCT UPLOADER, LOOKBOOK, SIZE CALCULATOR & SHOPPING BAG
// =========================================================================
function addCustomSwimwear() {
  const fileInput = document.getElementById("customSwimFile");
  const name = document.getElementById("customSwimName").value.trim() || "Custom Atelier One-Piece";
  const price = Number(document.getElementById("customSwimPrice").value) || 165;
  const baseColor = document.getElementById("customSwimColor").value.trim() || "#E2A898";
  const cut = document.getElementById("customSwimCut").value;

  const newId = SWIMWEAR_CATALOG.length + 1;
  const newItem = {
    id: newId,
    name,
    category: "Custom",
    price,
    baseColor,
    accentColor: "#944E32",
    pattern: "watercolor",
    fabric: "Custom Uploaded Seamless Swatch • 4-Way Stretch",
    cut,
    customTextureImg: null
  };

  const finalize = () => {
    SWIMWEAR_CATALOG.unshift(newItem);
    closeModal("uploaderModal");
    selectSwimwear(newId);
    showToast(`Added "${name}" to collection`);
  };

  if (fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        newItem.customTextureImg = img;
        finalize();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    finalize();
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
    bustLabel: prof.label,
    date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    thumb: merge.toDataURL("image/jpeg", 0.85)
  });

  localStorage.setItem("aurelia_lookbook", JSON.stringify(state.lookbook));
  renderLookbook();
  showToast("Saved look to your Lookbook History");
}

function renderLookbook() {
  document.getElementById("lookCount").textContent = state.lookbook.length;
  const list = document.getElementById("lookbookList");
  if (!state.lookbook.length) {
    list.innerHTML = `<p style="color:var(--ink-muted); font-size:0.88rem;">Belum ada look tersimpan. Klik <strong>Save Lookbook</strong> untuk menyimpan hasil try-on.</p>`;
    return;
  }
  list.innerHTML = state.lookbook.map(entry => `
    <div class="look-item">
      <img src="${entry.thumb}" alt="${entry.title}">
      <div style="flex:1;">
        <div style="font-weight:700; font-size:0.88rem;">${entry.title}</div>
        <div style="font-size:0.75rem; color:var(--ink-muted);">${entry.bustLabel} • ${entry.date}</div>
        <div style="display:flex; gap:0.45rem; margin-top:0.45rem;">
          <button class="btn" style="padding:0.25rem 0.65rem; font-size:0.74rem;" onclick="loadLook(${entry.swimId})">Load</button>
          <a class="btn" style="padding:0.25rem 0.65rem; font-size:0.74rem; text-decoration:none;" href="${entry.thumb}" download="aurelia-look-${entry.id}.jpg">Download</a>
          <button class="btn" style="padding:0.25rem 0.55rem; font-size:0.74rem;" onclick="deleteLook(${entry.id})">✕</button>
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
  localStorage.setItem("aurelia_lookbook", JSON.stringify(state.lookbook));
  renderLookbook();
}

function calculateSizeGuide() {
  const ub = Number(document.getElementById("calcUnderbust").value) || 80;
  const fb = Number(document.getElementById("calcFullBust").value) || 104;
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
  let cupDesc = "C–DD Cup";
  if (diff < 15) { bustIdx = 0; cupDesc = "AA–B Cup"; }
  else if (diff < 21) { bustIdx = 1; cupDesc = "C–DD Cup"; }
  else if (diff < 27) { bustIdx = 2; cupDesc = "E–G Voluptuous"; }
  else if (diff < 34) { bustIdx = 3; cupDesc = "H–J Full-Bust"; }
  else { bustIdx = 4; cupDesc = "K–N+ Macromastia Architectural Fit"; }

  state.recommendedDressSize = dressSize;
  state.recommendedBustIdx = bustIdx;

  document.getElementById("sizeCalcOutput").innerHTML = `
    <div style="font-weight:700; font-size:0.95rem; margin-bottom:0.25rem;">
      Recommended Size: <span style="color:var(--accent-dark);">${dressSize}</span> • Bust Profile: <span style="color:var(--accent-dark);">${cupDesc}</span>
    </div>
    <div style="font-size:0.8rem; color:var(--ink-muted);">
      Bust Differential: <strong>${diff} cm</strong> (${BUST_PROFILES[bustIdx].supportNote}).
    </div>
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

  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      key,
      name: item.name,
      price: item.price,
      color: item.baseColor,
      size: state.recommendedDressSize,
      bustProfile: prof.label,
      qty: 1
    });
  }

  localStorage.setItem("aurelia_bag", JSON.stringify(state.bag));
  renderBag();
  toggleDrawer("bagDrawer");
}

function renderBag() {
  const totalQty = state.bag.reduce((sum, b) => sum + b.qty, 0);
  const subtotal = state.bag.reduce((sum, b) => sum + b.price * b.qty, 0);
  document.getElementById("bagCount").textContent = totalQty;
  document.getElementById("bagSubtotal").textContent = `$${subtotal.toFixed(2)}`;

  const list = document.getElementById("bagList");
  if (!state.bag.length) {
    list.innerHTML = `<p style="color:var(--ink-muted); font-size:0.88rem;">Your shopping bag is currently empty.</p>`;
    return;
  }

  list.innerHTML = state.bag.map((b, idx) => `
    <div class="bag-item">
      <div style="width:44px; height:54px; border-radius:8px; background:${b.color}; border:1px solid var(--border); flex-shrink:0;"></div>
      <div style="flex:1;">
        <div style="font-weight:700; font-size:0.88rem;">${b.name}</div>
        <div style="font-size:0.74rem; color:var(--ink-muted);">Size ${b.size} • ${b.bustProfile}</div>
        <div style="font-weight:700; font-size:0.82rem; margin-top:0.2rem;">$${(b.price * b.qty).toFixed(2)}</div>
      </div>
      <div style="display:flex; align-items:center; gap:0.35rem;">
        <button class="btn" style="padding:0.2rem 0.55rem;" onclick="updateBagQty(${idx}, -1)">−</button>
        <span style="font-size:0.82rem; font-weight:700;">${b.qty}</span>
        <button class="btn" style="padding:0.2rem 0.55rem;" onclick="updateBagQty(${idx}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function updateBagQty(idx, delta) {
  state.bag[idx].qty += delta;
  if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
  localStorage.setItem("aurelia_bag", JSON.stringify(state.bag));
  renderBag();
}

function checkoutBag() {
  if (!state.bag.length) return showToast("Add a swimwear piece to your bag first");
  state.bag = [];
  localStorage.setItem("aurelia_bag", JSON.stringify(state.bag));
  renderBag();
  toggleDrawer("bagDrawer");
  showToast("Atelier custom-fit order confirmed!");
}

// =========================================================================
// 10. MODALS & DRAWERS
// =========================================================================
function openModal(id) {
  if (id === "sizeModal") calculateSizeGuide();
  document.getElementById(id).classList.add("open");
}
function closeModal(id) { document.getElementById(id).classList.remove("open"); }
function closeModalOnBg(e, id) { if (e.target.id === id) closeModal(id); }

function toggleDrawer(id) {
  document.getElementById(id).classList.toggle("open");
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

window.addEventListener("DOMContentLoaded", () => {
  renderCatalog();
  renderLookbook();
  renderBag();
  loadPresetModel(0, document.querySelector(".preset-btn"));
});
