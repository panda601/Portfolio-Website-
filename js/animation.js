/* =========================================================
   Sumi-Ink & Vermilion Procedural Canvas Renderer
   Drives all 10 illustrated scroll-reel chapters at 60fps
   ========================================================= */

(function () {
  "use strict";

  const canvas = document.getElementById("ink-stage");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 1440;
  let height = 900;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Target scroll progress (0..1) and smoothed progress for silky canvas feel
  let targetProgress = 0;
  let smoothProgress = 0;
  let timeSec = 0;

  // Preload Rahul's real project screenshots for Work #3 office monitors
  const monitorImages = [];
  ["assets/images/inventory_system.webp", "assets/images/prescription_analyzer.webp", "assets/images/student_portal.webp"].forEach((src) => {
    const img = new Image();
    img.src = src;
    monitorImages.push(img);
  });

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  // Deterministic pseudo-random helper so ink hatching never flickers
  function seeded(seed) {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function smoothstep(a, b, v) {
    const t = clamp((v - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // ---------- SHARED PRIMITIVES ----------

  function drawSun(cx, cy, r, color, shimmerOffset = 0, bandCount = 8) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    // Woodblock horizontal white mist lines slicing the sun
    ctx.fillStyle = "rgba(11,16,27,0.72)";
    for (let i = 0; i < bandCount; i++) {
      const y = cy - r * 0.72 + i * (r * 0.19) + Math.sin(shimmerOffset + i) * 1.2;
      const bw = r * (0.28 + seeded(i + 4) * 0.9);
      const bx = cx - r * 0.9 + seeded(i * 3.1) * (r * 1.15);
      const bh = 1.6 + seeded(i * 7.2) * 2.2;
      ctx.fillRect(bx, y, bw, bh);
    }
    ctx.restore();
  }

  function drawBirds(x, y, spread, count, t, color = "#9CA8BB") {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    for (let i = 0; i < count; i++) {
      const bx = x + (seeded(i * 5.2) - 0.5) * spread + Math.sin(t * 0.6 + i) * 4;
      const by = y + (seeded(i * 9.7) - 0.5) * (spread * 0.36) + Math.cos(t * 0.8 + i * 1.7) * 2.5;
      const wing = 5 + seeded(i * 3.4) * 9;
      const flap = Math.sin(t * 3.1 + i * 1.3) * 0.38;
      ctx.lineWidth = Math.max(1.2, wing * 0.16);
      ctx.beginPath();
      ctx.moveTo(bx - wing, by - wing * (0.22 + flap));
      ctx.quadraticCurveTo(bx - wing * 0.4, by - wing * 0.55, bx, by + 1);
      ctx.quadraticCurveTo(bx + wing * 0.4, by - wing * 0.55, bx + wing, by - wing * (0.22 + flap));
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSailboat(cx, waterY, scale, t, flip = false) {
    const bob = Math.sin(t * 2.1) * 2.5 * scale;
    const tilt = Math.sin(t * 1.45) * 0.03;
    ctx.save();
    ctx.translate(cx, waterY + bob);
    if (flip) ctx.scale(-1, 1);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);

    // Waving vermilion pennant flag
    const wave = Math.sin(t * 4.2) * 4;
    ctx.fillStyle = "#C9AD7F";
    ctx.strokeStyle = "#9CA8BB";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-2, -102);
    ctx.quadraticCurveTo(-24, -110 + wave, -44, -98 + wave * 0.8);
    ctx.quadraticCurveTo(-24, -92 + wave * 0.5, -2, -91);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Mast
    ctx.strokeStyle = "#9CA8BB";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-2, -104);
    ctx.lineTo(-2, -2);
    ctx.stroke();

    // Main curved sail (left) with woodblock ribs
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-4, -94);
    ctx.quadraticCurveTo(-48, -56, -42, -16);
    ctx.lineTo(-5, -16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#9CA8BB";
    ctx.lineWidth = 1.5;
    for (let i = 1; i <= 5; i++) {
      const f = i / 6;
      const sx = -4 - (38 * f);
      ctx.beginPath();
      ctx.moveTo(-4, -90 + f * 68);
      ctx.quadraticCurveTo(sx - 6, -54 + f * 24, sx, -16);
      ctx.stroke();
    }

    // Secondary triangular jib sail (right)
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(2, -88);
    ctx.quadraticCurveTo(26, -52, 40, -18);
    ctx.lineTo(2, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.lineWidth = 1.2;
    for (let i = 1; i <= 4; i++) {
      const y = -74 + i * 13;
      ctx.beginPath();
      ctx.moveTo(2, y);
      ctx.lineTo(2 + i * 8, y + 6);
      ctx.stroke();
    }

    // Hull
    ctx.fillStyle = "#151E2E";
    ctx.beginPath();
    ctx.moveTo(-54, -14);
    ctx.quadraticCurveTo(0, -4, 62, -22);
    ctx.lineTo(44, -2);
    ctx.quadraticCurveTo(0, 8, -42, -1);
    ctx.closePath();
    ctx.fill();

    // Crisp hull highlight stripe
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-40, -7);
    ctx.quadraticCurveTo(2, 1, 46, -12);
    ctx.stroke();

    ctx.restore();
  }

  function drawRollingWaves(baseY, t, accentTrailX = null) {
    ctx.save();
    // White crest layer
    ctx.fillStyle = "#151E2E"; ctx.fillRect(0, baseY - 22, width, height - baseY + 40);

    // Light ink contour waves
    ctx.strokeStyle = "#9CA8BB";
    ctx.lineWidth = 1.6;
    for (let row = 0; row < 4; row++) {
      const ry = baseY - 12 + row * 12;
      ctx.beginPath();
      for (let x = -20; x <= width + 20; x += 26) {
        const y = ry + Math.sin(x * 0.011 + t * (1 + row * 0.15) + row * 1.4) * (5 + row);
        if (x === -20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Foreground dark sumi-ink water mass
    ctx.fillStyle = "#080C15";
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width + 30; x += 24) {
      const y = baseY + 34 + Math.sin(x * 0.0085 + t * 0.9) * 9 + Math.cos(x * 0.022 - t * 0.6) * 4;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    // White woodblock wave foam slashes inside foreground ink
    ctx.strokeStyle = "rgba(255,255,255,0.68)";
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 18; i++) {
      const sx = (seeded(i * 11.3) * (width + 120) - 60);
      const sy = baseY + 42 + seeded(i * 4.7) * Math.max(24, height - baseY - 56);
      const sw = 40 + seeded(i * 2.9) * 110;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + sw * 0.5, sy - 9, sx + sw, sy + 2);
      ctx.stroke();
    }

    if (accentTrailX !== null) {
      ctx.fillStyle = "rgba(201,173,127,0.72)";
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(accentTrailX - 30 + i * 16 + Math.sin(t * 2 + i) * 6, baseY + 12 + i * 5, 28 - i * 2, 2.5);
      }
    }
    ctx.restore();
  }

  function drawSkyline(horizonY, startX, endX, seedBase, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    let x = startX;
    let idx = 0;
    while (x < endX) {
      const bw = 20 + seeded(seedBase + idx * 1.9) * 38;
      const bh = 22 + seeded(seedBase + idx * 3.7) * 74;
      ctx.fillStyle = idx % 3 === 0 ? "#d2d2d2" : "#ffffff";
      ctx.strokeStyle = "#181818";
      ctx.lineWidth = 1.25;
      ctx.fillRect(x, horizonY - bh, bw, bh);
      ctx.strokeRect(x, horizonY - bh, bw, bh);

      // Horizontal window line shading
      ctx.strokeStyle = "rgba(156,168,187,0.34)";
      ctx.lineWidth = 0.85;
      for (let wy = horizonY - bh + 8; wy < horizonY - 4; wy += 7) {
        ctx.beginPath();
        ctx.moveTo(x + 4, wy);
        ctx.lineTo(x + bw - 4, wy);
        ctx.stroke();
      }
      x += bw + 3 + seeded(seedBase + idx * 6.1) * 14;
      idx++;
    }
    ctx.restore();
  }

  // ---------- SCENE 1 & 10: HERO / CONTACT COVE ----------
  function drawCoveScene(boatXRatio, t, isContact = false) {
    const horizonY = height * 0.67;
    const sunR = Math.min(width * 0.086, height * 0.14);
    const sunCx = width * 0.5;
    const sunCy = horizonY - sunR * 0.04;

    // 1. Giant Vermilion Sun behind mountain valley
    drawSun(sunCx, sunCy, sunR, "#C9AD7F", t * 0.8, 7);

    // 2. Layered Organic Sumi-Ink Mountain Peaks (Left & Right flanking the sun)
    function drawMountainRange(isLeft) {
      const pts = [];
      const steps = 24;
      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        const x = isLeft ? width * (0.48 * (1 - f)) : width * (0.52 + 0.48 * f);
        const ridge = Math.pow(f, 1.32) * height * (isLeft ? 0.34 : 0.39);
        const peakNoise = Math.sin(f * 11 + (isLeft ? 1.2 : 3.8)) * 16 + Math.cos(f * 23 + (isLeft ? 0 : 2)) * 9;
        const y = horizonY + 8 - Math.max(0, ridge + peakNoise * Math.min(1, f * 1.8));
        pts.push([x, y]);
      }

      // Atmospheric ink wash fill
      const grad = ctx.createLinearGradient(0, horizonY - height * 0.38, 0, horizonY + 12);
      grad.addColorStop(0, "rgba(29,41,61,0.72)");
      grad.addColorStop(0.55, "rgba(21,30,46,0.42)");
      grad.addColorStop(1, "rgba(11,16,27,0.12)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], horizonY + 12);
      pts.forEach(([px, py]) => ctx.lineTo(px, py));
      ctx.lineTo(pts[pts.length - 1][0], horizonY + 12);
      ctx.closePath();
      ctx.fill();

      // Organic angled woodblock hatching strokes following slope
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = "rgba(156,168,187,0.22)";
      const dir = isLeft ? 1 : -1;
      for (let h = -80; h < width * 0.62; h += 5.5) {
        const sx = isLeft ? h : width - h;
        ctx.lineWidth = 0.6 + seeded(h * 1.7) * 1.25;
        ctx.beginPath();
        ctx.moveTo(sx, horizonY - height * 0.42);
        ctx.lineTo(sx + dir * (115 + seeded(h) * 40), horizonY + 18);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawMountainRange(true);
    drawMountainRange(false);

    // 3. Flying birds (positioned clear of hero display type on desktop & mobile)
    drawBirds(width * 0.78, height * 0.34, width * 0.14, 7, t);

    // 4. Water band & vermilion sun reflection
    ctx.fillStyle = "#0E1524";
    ctx.fillRect(0, horizonY, width, height - horizonY);

    // Crisp horizontal reflection shimmer lines with organic taper
    for (let i = 0; i < 22; i++) {
      const f = i / 21;
      const ry = horizonY + 7 + f * (height * 0.21);
      const rw = sunR * (1.35 - f * 0.78) + Math.sin(t * 1.8 + i * 1.4) * 16;
      const offsetX = Math.sin(t * 1.1 + i * 0.9) * 10;
      ctx.fillStyle = i % 2 === 0 ? "rgba(201,173,127,0.74)" : "rgba(201,173,127,0.36)";
      ctx.fillRect(sunCx - rw * 0.5 + offsetX, ry, rw, 1.8 + f * 3.1);
    }

    // Ink horizontal water lines
    ctx.strokeStyle = "rgba(156,168,187,0.34)";
    for (let i = 0; i < 20; i++) {
      const y = horizonY + 6 + i * ((height * 0.21) / 20);
      const lx = seeded(i * 6.3) * width * 0.38;
      const lw = 90 + seeded(i * 3.1) * width * 0.54;
      ctx.lineWidth = 0.7 + seeded(i * 2.2) * 1.05;
      ctx.beginPath();
      ctx.moveTo(lx, y);
      ctx.lineTo(lx + lw, y);
      ctx.stroke();
    }

    // 5. Rocky dark headlands on left & right edges with subtle pine tops
    ctx.fillStyle = "#9CA8BB";
    ctx.beginPath();
    ctx.moveTo(0, horizonY + 42);
    ctx.quadraticCurveTo(width * 0.06, horizonY - 26, width * 0.145, horizonY + 42);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(width, horizonY + 44);
    ctx.quadraticCurveTo(width * 0.92, horizonY - 38, width * 0.825, horizonY + 44);
    ctx.closePath();
    ctx.fill();

    // Small pine tree silhouettes rooted firmly into the headland mounds
    [[0.04, 18], [0.06, 26], [0.91, 24], [0.935, 32], [0.96, 20]].forEach(([rx, th]) => {
      const tx = width * rx;
      const ty = horizonY + 16;
      ctx.beginPath();
      ctx.moveTo(tx, ty - th - 12);
      ctx.lineTo(tx + th * 0.34, ty + 14);
      ctx.lineTo(tx - th * 0.34, ty + 14);
      ctx.closePath();
      ctx.fill();
    });

    // 6. Dark foreground sumi-ink shore
    const shoreY = height * 0.88;
    ctx.fillStyle = "#080C15";
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width + 30; x += 28) {
      const y = shoreY + Math.sin(x * 0.012) * 9 + Math.cos(x * 0.031) * 4;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    // Scattered ink pebbles/droplets
    ctx.fillStyle = "#9CA8BB";
    for (let i = 0; i < 26; i++) {
      const px = width * (0.08 + seeded(i * 8.1) * 0.84);
      const py = shoreY - 11 + seeded(i * 3.5) * 24;
      ctx.beginPath();
      ctx.ellipse(px, py, 2 + seeded(i) * 4.5, 1.3 + seeded(i + 2) * 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 7. Sailboat
    const boatScale = Math.min(width / 1280, height / 780) * (isContact ? 1.04 : 0.98);
    drawSailboat(width * boatXRatio, horizonY + height * 0.165, Math.max(0.6, boatScale), t, false);
  }

  // ---------- SCENE 2: INTRO / LIGHTHOUSE ----------
  function drawLighthouseScene(t, localP) {
    const horizonY = height * 0.78;
    const sunR = Math.min(width * 0.24, height * 0.36);
    const sunCx = width * 0.76;
    const sunCy = height * 0.48;

    // Sweeping translucent vermilion light beam
    ctx.save();
    ctx.translate(sunCx - sunR * 0.08, sunCy - sunR * 0.34);
    ctx.rotate(-0.18 + Math.sin(t * 0.7) * 0.09);
    const beamGrad = ctx.createLinearGradient(0, 0, -width * 0.65, -height * 0.2);
    beamGrad.addColorStop(0, "rgba(201,173,127,0.34)");
    beamGrad.addColorStop(1, "rgba(201,173,127,0)");
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(-width * 0.68, -height * 0.32);
    ctx.lineTo(-width * 0.68, -height * 0.02);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    drawSun(sunCx, sunCy, sunR, "#C9AD7F", t * 0.7, 9);
    drawSkyline(horizonY + 8, 0, width, 12, 0.9);

    // Striped Woodblock Lighthouse
    const lhX = sunCx - sunR * 0.08;
    const lhBottom = horizonY + 18;
    const lhTop = sunCy - sunR * 0.56;
    const lhH = lhBottom - lhTop;
    const baseW = sunR * 0.46;
    const topW = sunR * 0.26;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(lhX - topW * 0.5, lhTop + lhH * 0.22);
    ctx.lineTo(lhX + topW * 0.5, lhTop + lhH * 0.22);
    ctx.lineTo(lhX + baseW * 0.5, lhBottom);
    ctx.lineTo(lhX - baseW * 0.5, lhBottom);
    ctx.closePath();
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    // Red/White stripes
    ctx.save();
    ctx.clip();
    const stripeCount = 6;
    for (let s = 0; s < stripeCount; s++) {
      if (s % 2 === 0) {
        const sy = lhTop + lhH * 0.22 + (s * lhH * 0.78) / stripeCount;
        ctx.fillStyle = "#BFA172";
        ctx.fillRect(lhX - baseW, sy, baseW * 2, (lhH * 0.78) / stripeCount + 1);
      }
    }
    // Ink shadow hatching along right side
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(lhX + topW * 0.14, lhTop, baseW * 0.6, lhH);
    ctx.restore();

    ctx.strokeStyle = "#9CA8BB";
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Windows
    for (let w = 0; w < 5; w++) {
      const wy = lhTop + lhH * (0.28 + w * 0.13);
      ctx.fillStyle = "#0b0b0b";
      ctx.fillRect(lhX - 6, wy, 12, 19);
    }

    // Lantern Gallery & Roof
    const galY = lhTop + lhH * 0.16;
    ctx.fillStyle = "#0b0b0b";
    ctx.fillRect(lhX - topW * 0.72, galY, topW * 1.44, 22);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(lhX, galY - 12, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#C9AD7F";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Conical cap
    ctx.fillStyle = "#0b0b0b";
    ctx.beginPath();
    ctx.moveTo(lhX - topW * 0.65, galY - 26);
    ctx.lineTo(lhX, lhTop - 10);
    ctx.lineTo(lhX + topW * 0.65, galY - 26);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    drawRollingWaves(horizonY, t, width * 0.24);
    drawSailboat(width * (0.2 + localP * 0.14), horizonY + 18, Math.max(0.62, width / 1400), t);
  }

  // ---------- SCENE 3: JOURNEY / COMMUTER TRAIN ----------
  function drawJourneyScene(t, localP) {
    const horizonY = height * 0.76;
    const sunR = Math.min(width * 0.18, height * 0.28);
    const sunCx = width * 0.74;
    const sunCy = height * 0.44;

    drawSun(sunCx, sunCy, sunR, "#C9AD7F", t * 0.85, 8);
    drawBirds(sunCx - 20, sunCy - sunR * 0.35, sunR * 1.2, 6, t);
    drawSkyline(horizonY - 16, width * 0.42, width * 1.02, 42, 0.96);

    // Viaduct deck & pillars
    const deckY = horizonY - 6;
    ctx.fillStyle = "#0E1524";
    ctx.fillRect(width * 0.36, deckY, width * 0.7, 12);
    for (let px = width * 0.38; px < width; px += 52) {
      ctx.fillRect(px, deckY + 12, 16, 36);
    }

    // Commuter Train sliding in subtly with scroll
    const trainStart = width * (0.49 - localP * 0.08);
    const carW = 148;
    const carH = 44;
    for (let c = 0; c < 4; c++) {
      const cx = trainStart + c * (carW + 6);
      const cy = deckY - carH - 2;
      ctx.fillStyle = "#151E2E"; ctx.strokeStyle = "#C9AD7F";
      ctx.lineWidth = 2.4;
      ctx.fillRect(cx, cy, carW, carH);
      ctx.strokeRect(cx, cy, carW, carH);

      // Vermilion express stripe
      ctx.fillStyle = "#C9AD7F";
      ctx.fillRect(cx + 2, cy + 26, carW - 4, 10);

      // Dark windows
      ctx.fillStyle = "#121212";
      for (let w = 0; w < 5; w++) {
        ctx.fillRect(cx + 12 + w * 26, cy + 9, 18, 12);
      }
    }

    drawRollingWaves(horizonY + 14, t, width * 0.56);
    drawSailboat(width * (0.52 + localP * 0.09), horizonY + 26, Math.max(0.6, width / 1450), t);
  }

  // ---------- SCENE 4: TOOLKIT / VERMILION GLOBE ----------
  function drawToolkitScene(t, localP) {
    const horizonY = height * 0.8;
    const gx = width * 0.72;
    const gy = height * 0.45;
    const gr = Math.min(width * 0.19, height * 0.3);

    // Vermilion Globe sphere
    ctx.save();
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fillStyle = "#C9AD7F";
    ctx.fill();
    ctx.clip();

    // Stylized organic ink landmass continents (Eurasia + India + Australia)
    ctx.fillStyle = "#9CA8BB";
    ctx.beginPath();
    ctx.moveTo(gx - gr * 0.88, gy - gr * 0.18);
    ctx.bezierCurveTo(gx - gr * 0.72, gy - gr * 0.65, gx - gr * 0.2, gy - gr * 0.92, gx + gr * 0.35, gy - gr * 0.78);
    ctx.bezierCurveTo(gx + gr * 0.65, gy - gr * 0.62, gx + gr * 0.56, gy - gr * 0.28, gx + gr * 0.36, gy - gr * 0.14);
    ctx.bezierCurveTo(gx + gr * 0.22, gy - gr * 0.25, gx + gr * 0.08, gy - gr * 0.06, gx + gr * 0.14, gy + gr * 0.14);
    ctx.bezierCurveTo(gx - gr * 0.06, gy + gr * 0.24, gx - gr * 0.28, gy + gr * 0.04, gx - gr * 0.42, gy + gr * 0.18);
    ctx.bezierCurveTo(gx - gr * 0.65, gy + gr * 0.12, gx - gr * 0.82, gy + gr * 0.04, gx - gr * 0.88, gy - gr * 0.18);
    ctx.closePath();
    ctx.fill();

    // Australia / Island continent
    ctx.beginPath();
    ctx.moveTo(gx + gr * 0.28, gy + gr * 0.28);
    ctx.bezierCurveTo(gx + gr * 0.58, gy + gr * 0.16, gx + gr * 0.78, gy + gr * 0.38, gx + gr * 0.66, gy + gr * 0.62);
    ctx.bezierCurveTo(gx + gr * 0.46, gy + gr * 0.7, gx + gr * 0.24, gy + gr * 0.52, gx + gr * 0.28, gy + gr * 0.28);
    ctx.closePath();
    ctx.fill();

    // Lat/Long wireframe arcs
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 1.1;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.ellipse(gx, gy, Math.max(8, Math.abs(gr * Math.cos(i * 0.45))), gr, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(gx - gr, gy + i * gr * 0.28);
      ctx.lineTo(gx + gr, gy + i * gr * 0.28);
      ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = "#9CA8BB";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.stroke();

    // Curved network arcs radiating from India node
    const hubX = gx - gr * 0.18;
    const hubY = gy - gr * 0.18;
    const targets = [
      [gx - gr * 0.42, gy - gr * 0.92],
      [gx + gr * 0.55, gy - gr * 0.42],
      [gx + gr * 0.62, gy + gr * 0.68],
      [gx - gr * 0.68, gy + gr * 0.48],
    ];
    targets.forEach(([tx, ty]) => {
      ctx.strokeStyle = "#9CA8BB";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(hubX, hubY);
      ctx.quadraticCurveTo((hubX + tx) * 0.5, Math.min(hubY, ty) - gr * 0.52, tx, ty);
      ctx.stroke();

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.fillStyle = "#151E2E"; ctx.strokeStyle = "#C9AD7F";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(tx, ty, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Hub dot
    ctx.fillStyle = "#C9AD7F";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(hubX, hubY, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Orbiting Satellite
    const satX = gx - gr * 1.18 + Math.sin(t * 1.2) * 8;
    const satY = gy + gr * 0.52 + Math.cos(t * 1.2) * 6;
    ctx.save();
    ctx.translate(satX, satY);
    ctx.rotate(0.2);
    ctx.fillStyle = "#0f0f0f";
    ctx.fillRect(-38, -11, 24, 22);
    ctx.fillRect(14, -11, 24, 22);
    ctx.fillStyle = "#151E2E"; ctx.strokeStyle = "#C9AD7F";
    ctx.lineWidth = 2;
    ctx.fillRect(-10, -14, 20, 28);
    ctx.strokeRect(-10, -14, 20, 28);
    ctx.restore();

    drawBirds(gx + gr * 0.9, gy - gr * 0.72, 95, 5, t);
    drawRollingWaves(horizonY, t, width * 0.85);
    drawSailboat(width * (0.82 + localP * 0.06), horizonY + 14, Math.max(0.58, width / 1450), t);
  }

  // ---------- SCENE 5: WORK #1 — DARK MAGENTA COMIC ----------
  function drawWorkComicScene(t) {
    ctx.fillStyle = "#0B101B";
    ctx.fillRect(0, 0, width, height);

    // Jagged electric magenta & white wave corner splatter (right side)
    ctx.save();
    const waveStartX = width * 0.68;
    ctx.beginPath();
    ctx.moveTo(width, height);
    ctx.lineTo(width, 0);
    for (let y = 0; y <= height; y += 22) {
      const f = y / height;
      const jx = waveStartX + (1 - f) * (width * 0.29) + Math.sin(y * 0.045 + t) * 14 + (seeded(y) - 0.5) * 18;
      ctx.lineTo(jx, y);
    }
    ctx.closePath();
    ctx.fillStyle = "#C9AD7F";
    ctx.fill();

    // Inner dark serrated wave lines
    for (let l = 0; l < 12; l++) {
      ctx.strokeStyle = l % 3 === 0 ? "#C9AD7F" : "rgba(255,255,255,0.28)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let y = 0; y <= height; y += 16) {
        const f = y / height;
        const x = waveStartX + 44 + l * 22 + (1 - f) * (width * 0.28) + Math.sin(y * 0.08 + l) * 9;
        if (y === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();

    // Diagonal magenta & silver ink footprints (kept clear below top nav)
    const steps = 6;
    for (let i = 0; i < steps; i++) {
      const fx = width * (0.52 + (i % 2 === 0 ? 0 : 0.068) + i * 0.025);
      const fy = height * (0.87 - i * 0.118);
      const col = i % 2 === 0 ? "#C9AD7F" : "#7c7c85";
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(i % 2 === 0 ? -0.18 : 0.1);
      ctx.fillStyle = col;
      // Sole
      ctx.beginPath();
      ctx.ellipse(0, -14, 15, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      // Heel
      ctx.beginPath();
      ctx.ellipse(2, 26, 11, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      // Tread cuts
      ctx.strokeStyle = "#0B101B";
      ctx.lineWidth = 2.4;
      for (let g = -32; g <= 34; g += 8) {
        ctx.beginPath();
        ctx.moveTo(-18, g);
        ctx.lineTo(18, g + 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // ---------- SCENE 6: WORK #2 — IVORY STOREFRONT ----------
  function drawWorkIvoryScene() {
    ctx.fillStyle = "#151E2E";
    ctx.fillRect(0, 0, width, height);

    // Comic-panel border frame
    const pad = Math.min(28, width * 0.028);
    ctx.strokeStyle = "#151E2E";
    ctx.lineWidth = Math.max(8, pad * 0.65);
    ctx.strokeRect(pad * 0.5, pad * 0.5, width - pad, height - pad);

    // Subtle ground hatching
    const groundY = height * 0.84;
    ctx.strokeStyle = "rgba(201,173,127,0.22)";
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 42; i++) {
      const gx = width * (0.28 + seeded(i * 4.1) * 0.68);
      const gy = groundY + seeded(i * 2.3) * 60;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx + 28 + seeded(i) * 44, gy);
      ctx.stroke();
    }

    // Storefront Building on right side
    const sw = Math.min(width * 0.44, 540);
    const sh = Math.min(height * 0.64, 460);
    const sx = width * 0.48;
    const sy = groundY - sh;

    // Shadow backdrop brick block
    ctx.fillStyle = "rgba(201,173,127,0.08)";
    ctx.fillRect(sx - 34, sy + 28, sw + 68, sh - 28);

    // Main burgundy body
    ctx.fillStyle = "#1D293D";
    ctx.strokeStyle = "#1f080c";
    ctx.lineWidth = 3;
    ctx.fillRect(sx, sy + sh * 0.28, sw, sh * 0.72);
    ctx.strokeRect(sx, sy + sh * 0.28, sw, sh * 0.72);

    // Striped Awning
    const awningH = sh * 0.16;
    const stripes = 12;
    for (let i = 0; i < stripes; i++) {
      const aw = (sw + 18) / stripes;
      const ax = sx - 9 + i * aw;
      ctx.fillStyle = i % 2 === 0 ? "#C9AD7F" : "#151E2E";
      ctx.fillRect(ax, sy + sh * 0.12, aw + 1, awningH);
      ctx.beginPath();
      ctx.arc(ax + aw * 0.5, sy + sh * 0.28, aw * 0.5, 0, Math.PI);
      ctx.fill();
    }

    // Fascia signboard
    ctx.fillStyle = "#151E2E";
    ctx.fillRect(sx, sy + sh * 0.29, sw, sh * 0.14);
    ctx.strokeStyle = "#F5F3EE";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(sx + 10, sy + sh * 0.305, sw - 20, sh * 0.11);

    ctx.fillStyle = "#151E2E";
    ctx.font = `italic 600 ${Math.round(sw * 0.068)}px "Fraunces", Georgia, serif`;
    ctx.textAlign = "center";
    ctx.fillText("Student Portal", sx + sw * 0.5, sy + sh * 0.368);
    ctx.font = `600 ${Math.round(sw * 0.024)}px "DM Sans", sans-serif`;
    ctx.fillStyle = "#F5F3EE";
    ctx.fillText("SALESFORCE ONBOARDING", sx + sw * 0.5, sy + sh * 0.402);

    // Open double doors with ivory checkered floor hint
    const dw = sw * 0.26;
    const dh = sh * 0.44;
    const dx = sx + (sw - dw) * 0.5;
    const dy = groundY - dh;
    ctx.fillStyle = "#151E2E";
    ctx.fillRect(dx, dy, dw, dh);
    ctx.strokeStyle = "#1f080c";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(dx, dy, dw, dh);
    ctx.beginPath();
    ctx.moveTo(dx + dw * 0.5, dy);
    ctx.lineTo(dx + dw * 0.5, dy + dh);
    ctx.stroke();

    // Arched side windows
    [sx + sw * 0.18, sx + sw * 0.82].forEach((wx) => {
      ctx.fillStyle = "#0B101B";
      ctx.beginPath();
      ctx.arc(wx, dy + dh * 0.38, sw * 0.11, Math.PI, 0);
      ctx.lineTo(wx + sw * 0.11, dy + dh * 0.72);
      ctx.lineTo(wx - sw * 0.11, dy + dh * 0.72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    // Potted crimson shrub accents
    [sx - 12, sx + sw + 12].forEach((px) => {
      ctx.fillStyle = "#C9AD7F";
      ctx.beginPath();
      ctx.arc(px, groundY - 46, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1D293D";
      ctx.fillRect(px - 22, groundY - 30, 44, 30);
    });
  }

  // ---------- SCENE 7: WORK #3 — PANORAMIC OFFICE & MONITORS ----------
  function drawWorkOfficeScene(t) {
    ctx.fillStyle = "#0F1726";
    ctx.fillRect(0, 0, width, height);

    // Panoramic window cerulean sun
    drawSun(width * 0.76, height * 0.34, Math.min(width * 0.11, height * 0.16), "#C9AD7F", t * 0.5, 5);

    // Distant cerulean skyline silhouette
    const deskY = height * 0.74;
    let bx = 0;
    let i = 0;
    while (bx < width) {
      const bw = 28 + seeded(90 + i * 2.1) * 48;
      const bh = height * (0.18 + seeded(90 + i * 5.7) * 0.34);
      ctx.fillStyle = i % 2 === 0 ? "rgba(156,168,187,0.36)" : "rgba(201,173,127,0.22)";
      ctx.fillRect(bx, deskY - bh, bw, bh);
      bx += bw + 6;
      i++;
    }

    // Window mullions (positioned clear of masthead nav links)
    ctx.strokeStyle = "#1D293D";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(width * 0.028, 0);
    ctx.lineTo(width * 0.028, deskY);
    ctx.moveTo(width * 0.972, 0);
    ctx.lineTo(width * 0.972, deskY);
    ctx.stroke();

    // Long desk plane
    ctx.fillStyle = "#151E2E";
    ctx.strokeStyle = "#1D293D";
    ctx.lineWidth = 2.5;
    ctx.fillRect(0, deskY - 24, width, height - deskY + 40);
    ctx.beginPath();
    ctx.moveTo(0, deskY - 24);
    ctx.lineTo(width, deskY - 24);
    ctx.stroke();

    // Row of 3 sleek monitors showing Rahul's actual project screenshots
    const monCount = 3;
    const monW = Math.min(width * 0.24, 290);
    const monH = monW * 0.62;
    const gap = Math.min(width * 0.05, 64);
    const totalW = monCount * monW + (monCount - 1) * gap;
    const startX = (width - totalW) * 0.5;
    const monY = deskY - monH - 18;

    for (let m = 0; m < monCount; m++) {
      const mx = startX + m * (monW + gap);
      // Monitor stand
      ctx.fillStyle = "#1D293D";
      ctx.fillRect(mx + monW * 0.44, monY + monH, monW * 0.12, 22);
      ctx.fillRect(mx + monW * 0.34, monY + monH + 20, monW * 0.32, 6);

      // Monitor bezel
      ctx.fillStyle = "#1D293D";
      ctx.fillRect(mx - 6, monY - 6, monW + 12, monH + 12);

      // Render loaded screenshot or crisp cerulean fallback UI
      const img = monitorImages[m];
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, mx, monY, monW, monH);
      } else {
        ctx.fillStyle = m === 1 ? "#09678d" : "#eef4f6";
        ctx.fillRect(mx, monY, monW, monH);
        ctx.fillStyle = m === 1 ? "#ffffff" : "#1D293D";
        ctx.fillRect(mx + 14, monY + 14, monW * 0.45, 8);
        ctx.fillRect(mx + 14, monY + 32, monW * 0.72, 6);
      }

      // Office chair back silhouette
      ctx.fillStyle = "#101b22";
      ctx.beginPath();
      ctx.roundRect(mx + monW * 0.28, deskY + 26, monW * 0.44, height * 0.18, 22);
      ctx.fill();
    }
  }

  // ---------- SCENE 8: AWARDS — MOUNTAIN TRAVELER ----------
  function drawAwardsScene(t, localP) {
    // Soft distant ink mountain silhouette
    const ridgeY = height * 0.62;
    const grad = ctx.createLinearGradient(0, height * 0.14, 0, height * 0.85);
    grad.addColorStop(0, "rgba(29,41,61,0.34)");
    grad.addColorStop(1, "rgba(15,23,38,0.08)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(width * 0.25, height);
    ctx.lineTo(width * 0.48, height * 0.26);
    ctx.lineTo(width * 0.62, height * 0.36);
    ctx.lineTo(width * 0.78, height * 0.15);
    ctx.lineTo(width, height * 0.48);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    // Tall ink pine silhouettes on right & background
    [[0.84, 0.08, 0.62], [0.38, 0.48, 0.84], [0.3, 0.56, 0.86]].forEach(([px, topR, botR]) => {
      const x = width * px;
      const topY = height * topR;
      const botY = height * botR;
      ctx.fillStyle = "#1D293D";
      ctx.beginPath();
      ctx.moveTo(x, topY);
      ctx.lineTo(x + (botY - topY) * 0.14, botY);
      ctx.lineTo(x - (botY - topY) * 0.14, botY);
      ctx.closePath();
      ctx.fill();
    });

    drawBirds(width * 0.56, height * 0.22, width * 0.18, 8, t);

    // Sweeping rocky slope descending left-to-right
    ctx.fillStyle = "#151E2E";
    ctx.strokeStyle = "#161616";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.quadraticCurveTo(width * 0.48, height * 0.72, width, height * 0.42);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Mountain Traveler Silhouette walking up the ridge
    const tx = width * (0.64 + Math.sin(localP * Math.PI) * 0.04);
    const ty = height * (0.68 - Math.sin(localP * Math.PI) * 0.03);
    ctx.save();
    ctx.translate(tx, ty);
    const sc = Math.max(0.75, Math.min(width / 1250, 1.15));
    ctx.scale(sc, sc);

    // Ground shadow
    ctx.fillStyle = "rgba(0,0,0,0.16)";
    ctx.beginPath();
    ctx.ellipse(12, 54, 48, 12, -0.1, 0, Math.PI * 2);
    ctx.fill();

    // Body cloak
    ctx.fillStyle = "#9CA8BB";
    ctx.beginPath();
    ctx.moveTo(-18, -54);
    ctx.lineTo(14, -52);
    ctx.lineTo(22, 16);
    ctx.lineTo(-28, 14);
    ctx.closePath();
    ctx.fill();

    // Legs in stride
    ctx.strokeStyle = "#181818";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-10, 8);
    ctx.lineTo(-32, 46);
    ctx.moveTo(10, 8);
    ctx.lineTo(18, 48);
    ctx.stroke();

    // Iconic Conical Hat
    ctx.fillStyle = "#C9AD7F";
    ctx.strokeStyle = "#0E1524";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-36, -64);
    ctx.lineTo(2, -90);
    ctx.lineTo(40, -64);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing Vermilion Lantern Badge
    const glowR = 38 + Math.sin(t * 2.8) * 5;
    const g = ctx.createRadialGradient(0, -4, 4, 0, -4, glowR);
    g.addColorStop(0, "rgba(201,173,127,0.72)");
    g.addColorStop(1, "rgba(201,173,127,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, -4, glowR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#C9AD7F";
    ctx.strokeStyle = "#9CA8BB";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-22, -16, 44, 24, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-16, -12, 32, 6);

    ctx.restore();
  }

  // ---------- SCENE 9: COMMUNITY / GDG RANCHI ----------
  function drawCommunityScene(t) {
    const horizonY = height * 0.78;
    const cx = width * 0.74;
    const cy = height * 0.44;
    drawSun(cx, cy, Math.min(width * 0.14, height * 0.22), "#C9AD7F", t * 0.65, 6);

    // Connected developer community node constellation around the sun
    const pts = [];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + t * 0.12;
      const rad = Math.min(width * 0.19, height * 0.3) + (i % 2 === 0 ? 12 : -18);
      pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]);
    }
    ctx.strokeStyle = "rgba(156,168,187,0.34)";
    ctx.lineWidth = 1.4;
    for (let i = 0; i < pts.length; i++) {
      const next = pts[(i + 1) % pts.length];
      ctx.beginPath();
      ctx.moveTo(pts[i][0], pts[i][1]);
      ctx.lineTo(next[0], next[1]);
      ctx.stroke();
    }
    pts.forEach(([px, py]) => {
      ctx.fillStyle = "#151E2E"; ctx.strokeStyle = "#C9AD7F";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    drawRollingWaves(horizonY, t, width * 0.62);
    drawSailboat(width * 0.62, horizonY + 14, Math.max(0.6, width / 1450), t);
  }

  // ---------- MAIN RENDER LOOP ----------
  function renderScene(sceneName, alpha, p, t) {
    if (alpha <= 0.004) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    switch (sceneName) {
      case "hero":
        drawCoveScene(0.16 + p * 0.25, t, false);
        break;
      case "bio":
        drawLighthouseScene(t, clamp((p - 0.04) / 0.1, 0, 1));
        break;
      case "journey":
        drawJourneyScene(t, clamp((p - 0.13) / 0.1, 0, 1));
        break;
      case "toolkit":
        drawToolkitScene(t, clamp((p - 0.22) / 0.1, 0, 1));
        break;
      case "work1":
        drawWorkComicScene(t);
        break;
      case "work2":
        drawWorkIvoryScene();
        break;
      case "work3":
        drawWorkOfficeScene(t);
        break;
      case "awards":
        drawAwardsScene(t, clamp((p - 0.69) / 0.18, 0, 1));
        break;
      case "community":
        drawCommunityScene(t);
        break;
      case "contact":
        drawCoveScene(0.6, t, true);
        break;
    }
    ctx.restore();
  }

  // Scene window definitions matching js/script.js choreography
  const SCENES = [
    { name: "hero", start: -0.05, end: 0.065, fade: 0.025 },
    { name: "bio", start: 0.045, end: 0.15, fade: 0.025 },
    { name: "journey", start: 0.13, end: 0.24, fade: 0.025 },
    { name: "toolkit", start: 0.22, end: 0.325, fade: 0.025 },
    { name: "work1", start: 0.305, end: 0.44, fade: 0.028 },
    { name: "work2", start: 0.42, end: 0.56, fade: 0.028 },
    { name: "work3", start: 0.54, end: 0.69, fade: 0.028 },
    { name: "awards", start: 0.67, end: 0.88, fade: 0.03 },
    { name: "community", start: 0.86, end: 0.955, fade: 0.025 },
    { name: "contact", start: 0.935, end: 1.05, fade: 0.025 },
  ];

  function sceneAlpha(p, s) {
    if (p < s.start || p > s.end) return 0;
    const enter = s.start < 0 ? 1 : smoothstep(s.start, s.start + s.fade, p);
    const exit = s.end > 1 ? 1 : 1 - smoothstep(s.end - s.fade, s.end, p);
    return enter * exit;
  }

  window.setReelProgress = function (p) {
    targetProgress = clamp(p, 0, 1);
  };

  function tick(now) {
    timeSec = reducedMotion ? 0 : now * 0.001;
    smoothProgress += (targetProgress - smoothProgress) * (reducedMotion ? 1 : 0.16);

    ctx.clearRect(0, 0, width, height);
    SCENES.forEach((s) => renderScene(s.name, sceneAlpha(smoothProgress, s), smoothProgress, timeSec));

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
