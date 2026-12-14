// =========================================================================
// 1. 20 UNIQUE BOUTIQUE SEAMLESS ONE-PIECE SWIMWEAR COLLECTION
// =========================================================================
const BUST_PROFILES = [
  { label: "Petite / Natural (AA–B)", scale: 0.78, spread: 0.94, lift: -3, supportNote: "Featherlight seamless micro-lining" },
  { label: "Balanced Full (C–DD)", scale: 1.0, spread: 1.0, lift: 0, supportNote: "Contoured seamless underbust knit" },
  { label: "Voluptuous Sculpted (E–G)", scale: 1.24, spread: 1.07, lift: 4, supportNote: "360° power-mesh bust sling + wide U-neck tension" },
  { label: "Full-Bust Heavy (H–J)", scale: 1.46, spread: 1.14, lift: 8, supportNote: "Double-ply compression cradle + reinforced spaghetti straps" },
  { label: "Macromastia Custom Fit (K–N+)", scale: 1.70, spread: 1.21, lift: 13, supportNote: "Atelier architectural bust hammock + high-elasticity seamless recovery" }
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
// 2. APPLICATION STATE
// =========================================================================
let state = {
  selectedSwimId: 1,
  bustIndex: 2,
  filter: "all",
  splitPercent: 50,
  overlayOpacity: 1.0,
  activePreset: 0,
  customModelImg: null,
  geminiApiKey: localStorage.getItem("aurelia_gemini_key") || "",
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

  ctx.strokeStyle = "rgba(255,255,255,0.25)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx - 43, 186);
  ctx.quadraticCurveTo(cx, 194, cx + 43, 186);
  ctx.stroke();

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
  runVirtualTryOn();
}

function syncBustSelection(val) {
  state.bustIndex = parseInt(val, 10);
  document.getElementById("mannequinBustSelect").value = state.bustIndex;
  document.getElementById("bustSlider").value = state.bustIndex;
  document.getElementById("bustReadout").textContent = BUST_PROFILES[state.bustIndex].label;
  renderCatalog();
  runVirtualTryOn();
}

// =========================================================================
// 6. STUDIO SUBJECT PRESETS & CUSTOM MODEL PHOTO UPLOADER
// =========================================================================
const MODEL_PRESETS = [
  { name: "Studio Model A", bgTop: "#EFE7DC", bgBot: "#D9CBB8", skin: "#E7B99B", hair: "#2B1E1A", origSuit: "#3A3635" },
  { name: "Resort Model B", bgTop: "#D9E8EE", bgBot: "#EFE3CE", skin: "#C68B66", hair: "#1B1513", origSuit: "#2B4C59" },
  { name: "Editorial C", bgTop: "#EAE2DA", bgBot: "#CFC2B4", skin: "#F0C9B1", hair: "#6E432C", origSuit: "#4A3F3B" }
];

function drawPresetSubject(ctx, w, h, presetIdx) {
  const p = MODEL_PRESETS[presetIdx];
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, p.bgTop);
  bg.addColorStop(1, p.bgBot);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const cx = w / 2;

  ctx.fillStyle = p.hair;
  ctx.beginPath();
  ctx.ellipse(cx, 128, 52, 82, 0, 0, Math.PI * 2);
  ctx.fill();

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

  ctx.fillStyle = p.skin;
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

  ctx.strokeStyle = "rgba(90,55,40,0.45)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx, 103);
  ctx.lineTo(cx - 2, 114);
  ctx.lineTo(cx + 2, 115);
  ctx.stroke();

  ctx.fillStyle = "#C4746B";
  ctx.beginPath();
  ctx.ellipse(cx, 125, 8.5, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = p.origSuit;
  ctx.beginPath();
  ctx.moveTo(cx - 42, 174);
  ctx.lineTo(cx + 42, 174);
  ctx.lineTo(cx + 52, 232);
  ctx.lineTo(cx + 46, 326);
  ctx.quadraticCurveTo(cx + 68, 378, cx + 66, 415);
  ctx.quadraticCurveTo(cx, 435, cx - 66, 415);
  ctx.quadraticCurveTo(cx - 68, 378, cx - 46, 326);
  ctx.lineTo(cx - 52, 232);
  ctx.closePath();
  ctx.fill();
}

function loadPresetModel(idx, btn) {
  state.activePreset = idx;
  state.customModelImg = null;
  document.querySelectorAll(".preset-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  runVirtualTryOn();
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
      showToast("Photo uploaded • Face, hair & background locked");
      runVirtualTryOn();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// =========================================================================
// 7. VIRTUAL TRY-ON ENGINE (GEMINI AI API + REAL-TIME CANVAS FIT ENGINE)
// =========================================================================
async function runVirtualTryOn() {
  const origCanvas = document.getElementById("canvasOriginal");
  const resCanvas = document.getElementById("canvasResult");
  const w = origCanvas.width = resCanvas.width = 450;
  const h = origCanvas.height = resCanvas.height = 600;

  const oCtx = origCanvas.getContext("2d");
  const rCtx = resCanvas.getContext("2d");

  if (state.customModelImg) {
    const scale = Math.max(w / state.customModelImg.width, h / state.customModelImg.height);
    const dw = state.customModelImg.width * scale;
    const dh = state.customModelImg.height * scale;
    oCtx.drawImage(state.customModelImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
  } else {
    drawPresetSubject(oCtx, w, h, state.activePreset);
  }

  rCtx.drawImage(origCanvas, 0, 0);

  const item = SWIMWEAR_CATALOG.find(s => s.id === state.selectedSwimId);
  const prof = BUST_PROFILES[state.bustIndex];

  if (state.geminiApiKey && state.customModelImg) {
    await runGeminiApiTryOn(origCanvas, rCtx, item, prof);
  } else {
    compositeSwimwearOnSubject(rCtx, w, h, item, prof);
  }

  updateComparisonView();
}

function compositeSwimwearOnSubject(ctx, w, h, item, prof) {
  const cx = w / 2;
  const patternCanvas = createFabricPatternCanvas(item, 260);
  const fabricPattern = ctx.createPattern(patternCanvas, "repeat");

  const bustRadius = 31 * prof.scale;
  const bustOffsetX = 29 * prof.spread;
  const bustCenterY = 248 + prof.lift * 0.55;
  const uNeckBottomY = 276 + prof.lift * 0.45;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - 50, 172);
  ctx.lineTo(cx - 48, 212);
  ctx.bezierCurveTo(
    cx - bustOffsetX - bustRadius * 1.15, bustCenterY - 14,
    cx - bustOffsetX - bustRadius * 1.15, bustCenterY + bustRadius * 0.95,
    cx - 50, 326
  );
  ctx.quadraticCurveTo(cx - 76, 378, cx - 72, 412);
  ctx.quadraticCurveTo(cx - 32, 428, cx - 10, 464);
  ctx.lineTo(cx + 10, 464);
  ctx.quadraticCurveTo(cx + 32, 428, cx + 72, 412);
  ctx.quadraticCurveTo(cx + 76, 378, cx + 50, 326);
  ctx.bezierCurveTo(
    cx + bustOffsetX + bustRadius * 1.15, bustCenterY + bustRadius * 0.95,
    cx + bustOffsetX + bustRadius * 1.15, bustCenterY - 14,
    cx + 48, 212
  );
  ctx.lineTo(cx + 50, 172);
  ctx.lineTo(cx + 42, 172);
  ctx.bezierCurveTo(
    cx + 40, uNeckBottomY,
    cx - 40, uNeckBottomY,
    cx - 42, 172
  );
  ctx.closePath();

  ctx.fillStyle = fabricPattern;
  ctx.fill();

  ctx.strokeStyle = item.accentColor;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  [-1, 1].forEach(dir => {
    const bx = cx + dir * bustOffsetX;
    const by = bustCenterY;
    const bGrad = ctx.createRadialGradient(
      bx - dir * 6, by - 8, bustRadius * 0.12,
      bx, by + 4, bustRadius * 1.08
    );
    bGrad.addColorStop(0, "rgba(255,255,255,0.34)");
    bGrad.addColorStop(0.65, "rgba(255,255,255,0.03)");
    bGrad.addColorStop(1, "rgba(45,28,22,0.28)");
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.arc(bx, by, bustRadius, 0, Math.PI * 2);
    ctx.fill();

    const apexX = bx + dir * (bustRadius * 0.14);
    const apexY = by + bustRadius * 0.16;
    const aGrad = ctx.createRadialGradient(apexX - 1.5, apexY - 1.5, 0.5, apexX, apexY, 6);
    aGrad.addColorStop(0, "rgba(255,255,255,0.52)");
    aGrad.addColorStop(0.55, "rgba(75,45,35,0.22)");
    aGrad.addColorStop(1, "rgba(75,45,35,0)");
    ctx.fillStyle = aGrad;
    ctx.beginPath();
    ctx.arc(apexX, apexY, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

async function runGeminiApiTryOn(origCanvas, rCtx, item, prof) {
  const btn = document.getElementById("generateBtn");
  btn.textContent = "⏳ Gemini AI Rendering...";
  btn.disabled = true;

  try {
    const base64Image = origCanvas.toDataURL("image/jpeg", 0.9).split(",")[1];
    const prompt = [
      `Virtual swimwear try-on edit. Dress the person in the exact swimwear described: `,
      `${item.name} (${item.cut}, ${item.fabric}, soft base color ${item.baseColor} with ${item.pattern} print). `,
      `Adjust bust silhouette and seamless fabric fit to match: ${prof.label} (${prof.supportNote}). `,
      `CRITICAL PRESERVATION RULES: Keep the person's exact uploaded face, facial features, expression, exact hair style and color, skin tone, pose, and exact original background 100% unchanged. Only replace the torso swimwear garment.`
    ].join("");

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${encodeURIComponent(state.geminiApiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: prompt },
              { inlineData: { mimeType: "image/jpeg", data: base64Image } }
            ]
          }]
        })
      }
    );

    const data = await resp.json();
    const part = data?.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
    if (part?.inlineData?.data) {
      const outImg = new Image();
      outImg.onload = () => {
        rCtx.clearRect(0, 0, origCanvas.width, origCanvas.height);
        rCtx.drawImage(outImg, 0, 0, origCanvas.width, origCanvas.height);
        updateComparisonView();
        showToast("Gemini AI Virtual Try-On complete!");
      };
      outImg.src = `data:${part.inlineData.mimeType || "image/png"};base64,${part.inlineData.data}`;
    } else {
      throw new Error("Fallback to Studio Fit Engine");
    }
  } catch (err) {
    compositeSwimwearOnSubject(rCtx, origCanvas.width, origCanvas.height, item, prof);
    showToast("Applied Studio Canvas Fit Engine (check API key quota if needed)");
  } finally {
    btn.textContent = "✨ Generate Try-On";
    btn.disabled = false;
  }
}

// =========================================================================
// 8. BEFORE/AFTER SPLIT SLIDER & FIT OVERLAY OPACITY SLIDER
// =========================================================================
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
}

(function initViewportDrag() {
  const vp = document.getElementById("comparisonViewport");
  let dragging = false;

  const handleMove = clientX => {
    const rect = vp.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, Math.round(((clientX - rect.left) / rect.width) * 100)));
    updateSplit(pct);
  };

  vp.addEventListener("pointerdown", e => { dragging = true; handleMove(e.clientX); });
  window.addEventListener("pointermove", e => { if (dragging) handleMove(e.clientX); });
  window.addEventListener("pointerup", () => { dragging = false; });
})();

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
    thumb: merge.toDataURL("image/jpeg", 0.82)
  });

  localStorage.setItem("aurelia_lookbook", JSON.stringify(state.lookbook));
  renderLookbook();
  showToast("Saved look to your Lookbook History");
}

function renderLookbook() {
  document.getElementById("lookCount").textContent = state.lookbook.length;
  const list = document.getElementById("lookbookList");
  if (!state.lookbook.length) {
    list.innerHTML = `<p style="color:var(--ink-muted); font-size:0.88rem;">No saved looks yet. Generate a try-on and click <strong>Save Lookbook</strong>.</p>`;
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
      Recommended Atelier Size: <span style="color:var(--accent-dark);">${dressSize}</span> • Bust Profile: <span style="color:var(--accent-dark);">${cupDesc}</span>
    </div>
    <div style="font-size:0.8rem; color:var(--ink-muted);">
      Bust Differential: <strong>${diff} cm</strong>. Engineered with ${BUST_PROFILES[bustIdx].supportNote.toLowerCase()} to maintain wide deep U-neck elegance without strap dig.
    </div>
  `;
}

function applyCalculatedBust() {
  syncBustSelection(state.recommendedBustIdx);
  closeModal("sizeModal");
  showToast(`Applied ${BUST_PROFILES[state.recommendedBustIdx].label} to Studio`);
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
// 10. MODALS, DRAWERS & API KEY CONTROLS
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

function saveApiKey() {
  const val = document.getElementById("geminiKeyInput").value.trim();
  state.geminiApiKey = val;
  localStorage.setItem("aurelia_gemini_key", val);
  updateApiBadge();
  closeModal("apiModal");
  showToast(val ? "Gemini AI Studio enabled" : "Switched to Built-In Fit Engine");
}

function clearApiKey() {
  state.geminiApiKey = "";
  localStorage.removeItem("aurelia_gemini_key");
  document.getElementById("geminiKeyInput").value = "";
  updateApiBadge();
  closeModal("apiModal");
  showToast("Using Built-In Studio Fit Engine");
}

function updateApiBadge() {
  const badge = document.getElementById("engineModeBadge");
  const btn = document.getElementById("apiStatusBtn");
  if (state.geminiApiKey) {
    badge.textContent = "Gemini AI Connected";
    badge.style.background = "var(--success)";
    btn.textContent = "Gemini AI: Active";
  } else {
    badge.textContent = "Studio Fit Engine Ready";
    badge.style.background = "var(--ink)";
    btn.textContent = "Gemini AI Key";
  }
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("geminiKeyInput").value = state.geminiApiKey;
  updateApiBadge();
  renderCatalog();
  renderLookbook();
  renderBag();
  runVirtualTryOn();
});
