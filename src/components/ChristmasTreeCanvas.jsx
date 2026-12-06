import React, { useEffect, useRef } from 'react';
import { ORNAMENTS } from '../data/presets';

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpColor(c1, c2, t) {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ];
}

function sampleGradient(stops, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (stops.length - 1);
  const idx = Math.min(stops.length - 2, Math.floor(scaled));
  const localT = scaled - idx;
  return lerpColor(stops[idx], stops[idx + 1], localT);
}

const THEME_STOPS = {
  rainbow: [
    [255, 136, 92],   // warm coral/orange top
    [250, 200, 90],   // warm gold
    [252, 238, 128],  // bright yellow
    [138, 236, 158],  // mint green
    [118, 212, 245],  // sky cyan
    [138, 178, 255],  // cornflower blue
    [194, 162, 255],  // soft lavender bottom
  ],
  classic: [
    [167, 243, 208],
    [52, 211, 153],
    [16, 185, 129],
    [5, 150, 105],
    [6, 120, 86],
  ],
  frost: [
    [255, 255, 255],
    [224, 242, 254],
    [186, 230, 253],
    [125, 211, 252],
    [96, 165, 250],
  ],
  rosegold: [
    [254, 243, 199],
    [253, 216, 177],
    [253, 164, 175],
    [251, 113, 133],
    [244, 63, 94],
  ],
};

function generateTreeParticles(themeId) {
  const particles = [];
  const stops = THEME_STOPS[themeId] || THEME_STOPS.rainbow;
  const tiers = 7;
  const total = 2700;

  for (let i = 0; i < total; i++) {
    // Biased slightly toward lower tiers which have more volume
    const u = Math.pow(Math.random(), 0.72);
    const tierFloat = u * tiers;
    const tierIndex = Math.floor(tierFloat);
    const withinTier = tierFloat - tierIndex;

    // Bough shape: flares out within each tier, resets slightly at next tier
    const baseRadius = 0.04 + u * 0.94;
    const boughFlare = 0.72 + 0.38 * Math.pow(withinTier, 0.75);
    // Individual branch rays per tier
    const branchCount = 6 + Math.floor(u * 7);
    const branchAngle = (Math.floor(Math.random() * branchCount) / branchCount) * Math.PI * 2 + tierIndex * 0.65;
    const angleJitter = (Math.random() - 0.5) * (Math.PI / branchCount) * 1.45;
    const theta = branchAngle + angleJitter;

    const radialDist = (0.28 + 0.72 * Math.pow(Math.random(), 0.55)) * baseRadius * boughFlare;
    const branchDroop = Math.pow(radialDist, 1.3) * 0.045;
    const yNorm = u + branchDroop + (Math.random() - 0.5) * 0.025;

    const x = Math.cos(theta) * radialDist;
    const z = Math.sin(theta) * radialDist;

    let rgb = sampleGradient(stops, u);

    // Classic theme accent lights (warm gold & ruby)
    const isLight = Math.random() < (themeId === 'classic' ? 0.14 : 0.09);
    if (themeId === 'classic' && isLight) {
      const r = Math.random();
      rgb = r < 0.5 ? [255, 224, 130] : r < 0.8 ? [255, 107, 129] : [255, 255, 255];
    } else if (isLight) {
      rgb = [
        Math.min(255, rgb[0] + 55),
        Math.min(255, rgb[1] + 55),
        Math.min(255, rgb[2] + 55),
      ];
    }

    particles.push({
      x,
      y: Math.min(1.04, Math.max(0.01, yNorm)),
      z,
      rgb,
      size: isLight ? 2.2 + Math.random() * 1.6 : 1.0 + Math.random() * 1.5,
      twinkleSpeed: 1.5 + Math.random() * 3.5,
      twinklePhase: Math.random() * Math.PI * 2,
      alphaBase: isLight ? 0.92 : 0.55 + Math.random() * 0.35,
    });
  }

  // Trunk particles
  for (let i = 0; i < 160; i++) {
    const theta = Math.random() * Math.PI * 2;
    const r = 0.03 + Math.random() * 0.055;
    const y = 0.98 + Math.random() * 0.14;
    particles.push({
      x: Math.cos(theta) * r,
      y,
      z: Math.sin(theta) * r,
      rgb: [175 + Math.floor(Math.random() * 45), 120 + Math.floor(Math.random() * 35), 45],
      size: 1.5 + Math.random() * 1.4,
      twinkleSpeed: 1.2,
      twinklePhase: Math.random() * Math.PI * 2,
      alphaBase: 0.8,
    });
  }

  return particles;
}

function generateSnowflakes(count) {
  return Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.0 + Math.random() * 2.2,
    vy: 0.025 + Math.random() * 0.045,
    vx: (Math.random() - 0.5) * 0.015,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.25 + Math.random() * 0.55,
  }));
}

function drawHeartTopper(ctx, cx, cy, size, time) {
  const pulse = 1 + Math.sin(time * 2.4) * 0.045;
  const s = size * pulse;
  ctx.save();
  ctx.translate(cx, cy);

  // Soft outer glow
  const glow = ctx.createRadialGradient(0, 0, s * 0.1, 0, 0, s * 1.9);
  glow.addColorStop(0, 'rgba(255, 130, 160, 0.55)');
  glow.addColorStop(0.5, 'rgba(255, 90, 125, 0.18)');
  glow.addColorStop(1, 'rgba(255, 90, 125, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, s * 1.9, 0, Math.PI * 2);
  ctx.fill();

  // 3D Heart silhouette
  ctx.beginPath();
  ctx.moveTo(0, s * 0.68);
  ctx.bezierCurveTo(-s * 1.25, s * 0.05, -s * 1.05, -s * 0.95, 0, -s * 0.35);
  ctx.bezierCurveTo(s * 1.05, -s * 0.95, s * 1.25, s * 0.05, 0, s * 0.68);
  ctx.closePath();

  const grad = ctx.createRadialGradient(-s * 0.28, -s * 0.32, s * 0.08, 0, 0, s * 1.15);
  grad.addColorStop(0, '#ffd4de');
  grad.addColorStop(0.28, '#ff7b94');
  grad.addColorStop(0.75, '#e64262');
  grad.addColorStop(1, '#9e1b38');
  ctx.fillStyle = grad;
  ctx.fill();

  // Glossy specular highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
  ctx.beginPath();
  ctx.ellipse(-s * 0.36, -s * 0.36, s * 0.19, s * 0.11, -0.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawStarTopper(ctx, cx, cy, size, time) {
  const pulse = 1 + Math.sin(time * 2.5) * 0.05;
  const outer = size * 0.95 * pulse;
  const inner = outer * 0.42;
  ctx.save();
  ctx.translate(cx, cy);

  const glow = ctx.createRadialGradient(0, 0, outer * 0.1, 0, 0, outer * 2.2);
  glow.addColorStop(0, 'rgba(255, 226, 120, 0.72)');
  glow.addColorStop(0.5, 'rgba(250, 204, 21, 0.22)');
  glow.addColorStop(1, 'rgba(250, 204, 21, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, outer * 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  const grad = ctx.createRadialGradient(-outer * 0.15, -outer * 0.2, 2, 0, 0, outer);
  grad.addColorStop(0, '#fffbeb');
  grad.addColorStop(0.45, '#fde047');
  grad.addColorStop(1, '#d97706');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
}

function drawSnowflakeTopper(ctx, cx, cy, size, time) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(time * 0.25);

  const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, size * 2);
  glow.addColorStop(0, 'rgba(224, 242, 254, 0.8)');
  glow.addColorStop(1, 'rgba(125, 211, 252, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, size * 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#e0f2fe';
  ctx.lineWidth = Math.max(2, size * 0.11);
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -size * 0.85);
    ctx.moveTo(0, -size * 0.45);
    ctx.lineTo(-size * 0.22, -size * 0.65);
    ctx.moveTo(0, -size * 0.45);
    ctx.lineTo(size * 0.22, -size * 0.65);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawTrainTrack(ctx, cx, cy, rx, ry) {
  ctx.save();
  // Sleepers around ellipse
  const ties = 42;
  ctx.strokeStyle = 'rgba(145, 98, 42, 0.72)';
  ctx.lineWidth = 3;
  for (let i = 0; i < ties; i++) {
    const a = (i / ties) * Math.PI * 2;
    const x1 = cx + Math.cos(a) * (rx - 8);
    const y1 = cy + Math.sin(a) * (ry - 3.5);
    const x2 = cx + Math.cos(a) * (rx + 8);
    const y2 = cy + Math.sin(a) * (ry + 3.5);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // Outer & inner golden rails
  ctx.strokeStyle = 'rgba(218, 172, 78, 0.85)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx + 5, ry + 2.2, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(cx, cy, rx - 5, ry - 2.2, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawToyTrain(ctx, cx, cy, rx, ry, angle, isFrontArc) {
  // Draw 3 cute train cars along the track
  const cars = [
    { offset: 0, type: 'loco' },
    { offset: -0.22, type: 'green' },
    { offset: -0.43, type: 'red' },
  ];

  // Sort back-to-front by sin(carAngle)
  const positioned = cars
    .map((c) => {
      const a = angle + c.offset;
      const sinA = Math.sin(a);
      return { ...c, a, sinA };
    })
    .filter((c) => (isFrontArc ? c.sinA >= 0 : c.sinA < 0))
    .sort((a, b) => a.sinA - b.sinA);

  positioned.forEach((car) => {
    const x = cx + Math.cos(car.a) * rx;
    const y = cy + Math.sin(car.a) * ry;
    const depthScale = 0.8 + 0.28 * ((car.sinA + 1) / 2);
    // Tangent direction
    const tx = -Math.sin(car.a) * rx;
    const ty = Math.cos(car.a) * ry;
    const facingLeft = tx < 0;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(depthScale * (facingLeft ? -1 : 1), depthScale);
    ctx.rotate(Math.atan2(ty, Math.abs(tx)) * 0.45);

    // Soft shadow on track
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 18, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    if (car.type === 'loco') {
      // Cream cab & emerald boiler
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(-16, -16, 13, 15);
      ctx.fillStyle = '#0f766e';
      ctx.fillRect(-4, -12, 18, 11);
      // Red roof & chimney
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-18, -19, 16, 4);
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(7, -20, 5, 8);
      // Tiny golden headlight
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(15, -7, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (car.type === 'green') {
      ctx.fillStyle = '#15803d';
      ctx.fillRect(-15, -13, 30, 12);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(-15, -15, 30, 3);
      // Tiny gifts inside
      ctx.fillStyle = '#f87171';
      ctx.fillRect(-8, -20, 8, 6);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(2, -19, 7, 5);
    } else {
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-15, -13, 30, 12);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(-15, -15, 30, 3);
      // Tiny pine tree on back car (matches screenshot!)
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(-7, -15);
      ctx.lineTo(7, -15);
      ctx.closePath();
      ctx.fill();
    }

    // Red wheels with gold hubs
    [-9, 0, 9].forEach((wx) => {
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.arc(wx, 1, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(wx, 1, 1.3, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  });
}

export default function ChristmasTreeCanvas({
  config,
  wishes,
  onSelectWish,
  selectedWishId,
  hoveredWishId,
  setHoveredWishId,
}) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const snowRef = useRef(generateSnowflakes(85));
  const rotationRef = useRef(0);
  const dragRef = useRef({ active: false, lastX: 0, velocity: 0, moved: false });
  const ornamentHitboxesRef = useRef([]);

  // Regenerate particles when theme changes
  useEffect(() => {
    particlesRef.current = generateTreeParticles(config.theme);
  }, [config.theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let lastTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const render = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now / 1000;

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      // Update gentle auto-rotation + drag inertia
      if (!dragRef.current.active) {
        rotationRef.current += (0.24 + dragRef.current.velocity) * dt;
        dragRef.current.velocity *= Math.pow(0.08, dt);
      }
      const rot = rotationRef.current;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);

      // Tree layout geometry in viewport
      const treeHeight = Math.min(height * 0.57, width * 0.96, 460);
      const treeRadius = treeHeight * 0.44;
      const apexY = height * 0.25;
      const centerX = width * 0.5;
      const baseY = apexY + treeHeight;

      // Subtle warm glow under the tree
      const floorGlow = ctx.createRadialGradient(centerX, baseY + 12, 8, centerX, baseY + 12, treeRadius * 1.45);
      floorGlow.addColorStop(0, 'rgba(255, 200, 120, 0.22)');
      floorGlow.addColorStop(0.6, 'rgba(210, 130, 80, 0.08)');
      floorGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = floorGlow;
      ctx.beginPath();
      ctx.ellipse(centerX, baseY + 14, treeRadius * 1.45, treeRadius * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();

      // Draw track on floor & back half of toy train behind tree
      const trackRx = treeRadius * 1.18;
      const trackRy = treeRadius * 0.27;
      const trackCy = baseY + treeHeight * 0.085;
      const trainAngle = t * 0.55;

      if (config.showTrain) {
        drawTrainTrack(ctx, centerX, trackCy, trackRx, trackRy);
        drawToyTrain(ctx, centerX, trackCy, trackRx, trackRy, trainAngle, false);
      }

      // Project 3D tree particles
      const particles = particlesRef.current;
      const projected = new Array(particles.length);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const rx = p.x * cosR - p.z * sinR;
        const rz = p.x * sinR + p.z * cosR;
        const persp = 2.6 / (2.6 - rz);
        const sx = centerX + rx * treeRadius * persp;
        const sy = apexY + p.y * treeHeight + rz * 10;
        projected[i] = {
          p,
          sx,
          sy,
          rz,
          persp,
        };
      }

      projected.sort((a, b) => a.rz - b.rz);

      // Additive sparkling tree particles
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < projected.length; i++) {
        const { p, sx, sy, persp } = projected[i];
        const twinkle = 0.62 + 0.38 * Math.sin(t * p.twinkleSpeed + p.twinklePhase);
        const alpha = p.alphaBase * twinkle;
        const radius = p.size * persp;

        ctx.fillStyle = `rgba(${p.rgb[0]}, ${p.rgb[1]}, ${p.rgb[2]}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Golden magic-dust spiral ribbon wrapping around the tree
      const spiralCount = 135;
      for (let i = 0; i < spiralCount; i++) {
        const frac = i / spiralCount;
        const spiralAngle = frac * Math.PI * 5.5 - t * 0.8 + rot * 0.5;
        const r = (0.06 + frac * 0.98) * 1.07;
        const x = Math.cos(spiralAngle) * r;
        const z = Math.sin(spiralAngle) * r;
        const persp = 2.6 / (2.6 - z);
        const sx = centerX + x * treeRadius * persp;
        const sy = apexY + frac * treeHeight + Math.sin(t * 2 + i) * 2;
        const shimmer = 0.35 + 0.65 * Math.abs(Math.sin(t * 3.2 + i * 0.35));
        const size = (1.1 + (i % 3) * 0.65) * persp;

        ctx.fillStyle = `rgba(255, 232, 165, ${(0.55 * shimmer * (z > -0.2 ? 1 : 0.35)).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Draw front half of toy train in front of the tree base
      if (config.showTrain) {
        drawToyTrain(ctx, centerX, trackCy, trackRx, trackRy, trainAngle, true);
      }

      // Draw 3D topper at apex
      const topperSize = Math.max(20, treeHeight * 0.088);
      if (config.topper === 'heart') {
        drawHeartTopper(ctx, centerX, apexY - topperSize * 0.48, topperSize, t);
      } else if (config.topper === 'star') {
        drawStarTopper(ctx, centerX, apexY - topperSize * 0.55, topperSize, t);
      } else {
        drawSnowflakeTopper(ctx, centerX, apexY - topperSize * 0.55, topperSize, t);
      }

      // Project & draw interactive hanging ornaments (wishes)
      const projectedWishes = wishes.map((w, idx) => {
        const h = Math.max(0.18, Math.min(0.88, w.heightRatio ?? (0.24 + (idx % 5) * 0.14)));
        const baseA = w.angle ?? idx * 1.65;
        const r = (0.08 + h * 0.82) * 0.96;
        const ox = Math.cos(baseA) * r;
        const oz = Math.sin(baseA) * r;
        const rx = ox * cosR - oz * sinR;
        const rz = ox * sinR + oz * cosR;
        const persp = 2.6 / (2.6 - rz);
        const sway = Math.sin(t * 1.9 + idx * 1.3) * 2.5;
        const sx = centerX + rx * treeRadius * persp + sway;
        const sy = apexY + h * treeHeight + rz * 10;
        return { wish: w, sx, sy, rz, persp };
      });

      projectedWishes.sort((a, b) => a.rz - b.rz);

      const hitboxes = [];
      projectedWishes.forEach(({ wish, sx, sy, rz, persp }) => {
        const orn = ORNAMENTS.find((o) => o.id === wish.ornamentId) || ORNAMENTS[0];
        const isFront = rz > -0.15;
        const isSelected = wish.id === selectedWishId;
        const isHovered = wish.id === hoveredWishId;
        const badgeR = (isHovered || isSelected ? 19 : 15.5) * (0.86 + 0.18 * persp);

        // Golden hanger thread
        ctx.save();
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(sx, sy - badgeR - 7);
        ctx.lineTo(sx, sy - badgeR + 2);
        ctx.stroke();

        ctx.globalAlpha = isFront ? 1 : 0.55;

        // Glowing aura
        const aura = ctx.createRadialGradient(sx, sy, 2, sx, sy, badgeR * 1.75);
        aura.addColorStop(0, isSelected || isHovered ? 'rgba(255, 255, 255, 0.65)' : orn.bg);
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(sx, sy, badgeR * 1.75, 0, Math.PI * 2);
        ctx.fill();

        // Frosted glass bauble disc
        ctx.fillStyle = 'rgba(22, 10, 14, 0.65)';
        ctx.beginPath();
        ctx.arc(sx, sy, badgeR, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isHovered || isSelected ? '#ffffff' : orn.color;
        ctx.lineWidth = isHovered || isSelected ? 2.2 : 1.5;
        ctx.stroke();

        // Ornament emoji
        ctx.font = `${Math.round(badgeR * 1.25)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(orn.emoji, sx, sy + 1);
        ctx.restore();

        hitboxes.push({ wish, sx, sy, r: badgeR + 6 });
      });

      ornamentHitboxesRef.current = hitboxes;

      // Gentle falling snow overlay
      const snowCount = Math.floor(snowRef.current.length * (config.snowIntensity ?? 1));
      ctx.save();
      for (let i = 0; i < snowCount; i++) {
        const f = snowRef.current[i];
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(t * 1.1 + f.phase) * 0.008) * dt;
        if (f.y > 1.02) {
          f.y = -0.02;
          f.x = Math.random();
        }
        if (f.x < 0) f.x = 1;
        if (f.x > 1) f.x = 0;

        ctx.fillStyle = `rgba(255, 250, 245, ${f.alpha})`;
        ctx.beginPath();
        ctx.arc(f.x * width, f.y * height, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [config, wishes, selectedWishId, hoveredWishId]);

  const findHitWish = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const list = ornamentHitboxesRef.current;
    for (let i = list.length - 1; i >= 0; i--) {
      const h = list[i];
      const dx = x - h.sx;
      const dy = y - h.sy;
      if (dx * dx + dy * dy <= h.r * h.r) {
        return h.wish;
      }
    }
    return null;
  };

  const handlePointerDown = (e) => {
    dragRef.current = {
      active: true,
      lastX: e.clientX,
      velocity: 0,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.lastX;
      if (Math.abs(dx) > 3) dragRef.current.moved = true;
      rotationRef.current += dx * 0.008;
      dragRef.current.velocity = dx * 0.04;
      dragRef.current.lastX = e.clientX;
      return;
    }

    const hit = findHitWish(e.clientX, e.clientY);
    setHoveredWishId(hit ? hit.id : null);
  };

  const handlePointerUp = (e) => {
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    if (!wasMoved) {
      const hit = findHitWish(e.clientX, e.clientY);
      if (hit) {
        onSelectWish(hit);
      }
    }
  };

  return (
    <canvas
      ref={canvasRef}
      className="tree-canvas"
      style={{ cursor: hoveredWishId ? 'pointer' : 'grab' }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        dragRef.current.active = false;
        setHoveredWishId(null);
      }}
    />
  );
}
