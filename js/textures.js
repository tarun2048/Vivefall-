// Texture Atlas Generator supporting 5 distinct Texture Packs:
// 1. 'default'   - Faithful Classic 16x Pixel Art
// 2. 'realistic' - Photorealistic HD (detailed rock fissures, wood grain, organic soil pebbles)
// 3. 'fantasy'   - Enchanted RPG (Gothic castle cobblestone, runic moss, royal carved wood, mystical foliage)
// 4. 'cyberpunk' - Neo-Cyber (carbon-fiber panels, neon cyan/magenta circuit lines, tech stone)
// 5. 'smooth'    - Bare Bones Minimalist (ultra-clean vibrant cartoon gradients & crisp flat shading)

export function generateTextureAtlasCanvas(packName = 'default') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Palette & style configurations per texture pack
  const isSmooth = packName === 'smooth';
  const isReal = packName === 'realistic';
  const isFantasy = packName === 'fantasy';
  const isCyber = packName === 'cyberpunk';

  // Helper to paint high-quality noise-based textures with depth
  const paintNoise = (x, y, w, h, baseColor, noiseColors) => {
    ctx.fillStyle = baseColor;
    ctx.fillRect(x, y, w, h);
    if (isSmooth) return; // Clean flat cartoon surfaces for Smooth pack

    const step = isReal ? 1 : 2;
    const chance = isReal ? 0.35 : 0.42;

    for (let px = 0; px < w; px += step * 2) {
      for (let py = 0; py < h; py += step * 2) {
        if (Math.random() > chance) {
          ctx.fillStyle = noiseColors[Math.floor(Math.random() * noiseColors.length)];
          ctx.fillRect(x + px, y + py, step * 2, step * 2);
        }
      }
    }
  };

  const paintAO = (x, y, w, h) => {
    // Subtle top/left lighting, bottom/right shadow
    ctx.fillStyle = isCyber ? 'rgba(0, 255, 204, 0.12)' : (isFantasy ? 'rgba(253, 224, 71, 0.10)' : 'rgba(255, 255, 255, 0.08)');
    ctx.fillRect(x, y, w, 2);
    ctx.fillRect(x, y, 2, h);
    ctx.fillStyle = isCyber ? 'rgba(0, 0, 0, 0.4)' : 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(x, y + h - 2, w, 2);
    ctx.fillRect(x + w - 2, y, 2, h);
  };

  // ---------------------------------------------------------------------------
  // ROW 0: Grass, Dirt, Stone, Cobble, Wood, Leaves
  // ---------------------------------------------------------------------------

  // 0: Grass Top
  let grassBase = '#5c8e32';
  let grassNoise = ['#4d7529', '#70ab3e', '#3e5c21', '#669c37'];
  if (isReal) { grassBase = '#4d7c2a'; grassNoise = ['#3d6320', '#5b8f32', '#2f4d17', '#6ea73d']; }
  else if (isFantasy) { grassBase = '#22c55e'; grassNoise = ['#16a34a', '#4ade80', '#15803d', '#86efac']; }
  else if (isCyber) { grassBase = '#064e3b'; grassNoise = ['#047857', '#059669', '#10b981', '#022c22']; }
  else if (isSmooth) { grassBase = '#48bb78'; }
  paintNoise(0, 0, 64, 64, grassBase, grassNoise);
  if (isCyber) {
    // Neon digital circuit traces on cyber grass
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, 48, 48);
  }
  paintAO(0, 0, 64, 64);

  // 1: Grass Side
  let dirtBase = isCyber ? '#1e293b' : (isFantasy ? '#582f1b' : (isReal ? '#634731' : '#866043'));
  let dirtNoise = isCyber ? ['#0f172a', '#334155'] : ['#573d26', '#a0734f', '#6d4c33'];
  paintNoise(64, 0, 64, 64, dirtBase, dirtNoise);
  // Grass top border
  ctx.fillStyle = isReal ? '#3d6320' : '#3e5c21';
  ctx.fillRect(64, 16, 64, 4);
  for (let dx = 64; dx < 128; dx += 8) {
    ctx.fillRect(dx, 16, 8, 4 + Math.floor(Math.random() * 3) * 2);
  }
  ctx.fillStyle = grassBase;
  ctx.fillRect(64, 0, 64, 16);
  for (let dx = 64; dx < 128; dx += 8) {
    const h = 16 + Math.floor(Math.random() * 3) * 4;
    ctx.fillRect(dx, 0, 8, h);
  }
  paintAO(64, 0, 64, 64);

  // 2: Dirt
  paintNoise(128, 0, 64, 64, dirtBase, dirtNoise);
  if (isReal) {
    // Micro pebbles in soil
    ctx.fillStyle = '#8c7d70';
    ctx.fillRect(138, 14, 4, 3);
    ctx.fillRect(168, 38, 5, 4);
    ctx.fillRect(150, 48, 3, 3);
  }
  paintAO(128, 0, 64, 64);

  // 3: Stone
  let stoneBase = isCyber ? '#0f172a' : (isFantasy ? '#475569' : (isReal ? '#6b7280' : '#7c7c7c'));
  let stoneNoise = isCyber ? ['#1e293b', '#334155', '#0284c7'] : ['#525252', '#939393', '#676767'];
  paintNoise(192, 0, 64, 64, stoneBase, stoneNoise);
  // Fissures / veins
  ctx.fillStyle = isCyber ? '#38bdf8' : (isFantasy ? '#a855f7' : '#444444');
  ctx.fillRect(192 + 8, 12, 16, 2);
  ctx.fillRect(192 + 24, 14, 2, 8);
  ctx.fillRect(192 + 36, 44, 18, 2);
  ctx.fillRect(192 + 12, 32, 2, 12);
  paintAO(192, 0, 64, 64);

  // 4: Cobblestone
  let cobbleBase = isCyber ? '#111827' : (isFantasy ? '#334155' : (isReal ? '#525252' : '#757575'));
  paintNoise(256, 0, 64, 64, cobbleBase, stoneNoise);
  ctx.fillStyle = isCyber ? '#0284c7' : (isFantasy ? '#1e293b' : '#2d2d2d');
  ctx.fillRect(256, 12, 64, 2);
  ctx.fillRect(256, 28, 64, 2);
  ctx.fillRect(256, 44, 64, 2);
  ctx.fillRect(256, 60, 64, 2);
  ctx.fillRect(256 + 16, 0, 2, 12);
  ctx.fillRect(256 + 48, 0, 2, 12);
  ctx.fillRect(256 + 32, 12, 2, 16);
  ctx.fillRect(256 + 12, 28, 2, 16);
  ctx.fillRect(256 + 44, 28, 2, 16);
  ctx.fillRect(256 + 28, 44, 2, 16);
  if (isFantasy) {
    // Golden rune moss in cobblestone crevices
    ctx.fillStyle = '#eab308';
    ctx.fillRect(256 + 18, 14, 6, 2);
    ctx.fillRect(256 + 34, 46, 8, 2);
  }
  paintAO(256, 0, 64, 64);

  // 5: Wood Side
  let woodBase = isCyber ? '#1e1b4b' : (isFantasy ? '#451a03' : (isReal ? '#4b2f1f' : '#5c4033'));
  let woodNoise = isCyber ? ['#312e81', '#4338ca'] : ['#3c271c', '#755444', '#4b3328'];
  paintNoise(320, 0, 64, 64, woodBase, woodNoise);
  ctx.fillStyle = isCyber ? '#06b6d4' : (isReal ? '#201209' : '#22140e');
  ctx.fillRect(320 + 8, 0, 4, 64);
  ctx.fillRect(320 + 24, 0, 6, 64);
  ctx.fillRect(320 + 44, 0, 4, 64);
  ctx.fillRect(320 + 56, 0, 4, 64);
  paintAO(320, 0, 64, 64);

  // 6: Wood Top
  let woodTopBase = isCyber ? '#312e81' : (isFantasy ? '#78350f' : (isReal ? '#c89d7c' : '#dfbe9f'));
  paintNoise(384, 0, 64, 64, woodTopBase, ['#ccaa88', '#d0ac8b']);
  ctx.strokeStyle = isCyber ? '#06b6d4' : '#8b5a2b';
  ctx.lineWidth = 3;
  ctx.strokeRect(388, 4, 56, 56);
  ctx.strokeRect(396, 12, 40, 40);
  ctx.strokeRect(404, 20, 24, 24);
  paintAO(384, 0, 64, 64);

  // 7: Leaves
  let leafBase = isCyber ? '#064e3b' : (isFantasy ? '#065f46' : (isReal ? '#154113' : '#1b4d18'));
  let leafNoise = isCyber ? ['#10b981', '#34d399', '#059669'] : ['#10350d', '#286f24', '#0d220b', '#358a30'];
  paintNoise(448, 0, 64, 64, leafBase, leafNoise);
  if (isFantasy) {
    // Ethereal mystical blossoms in fantasy leaves
    ctx.fillStyle = '#ec4899';
    ctx.fillRect(458, 12, 4, 4);
    ctx.fillRect(488, 36, 4, 4);
  }
  paintAO(448, 0, 64, 64);

  // ---------------------------------------------------------------------------
  // ROW 1: Sand, Water, Glass, Crafting Table, Chest, Planks
  // ---------------------------------------------------------------------------

  // 8: Sand
  let sandBase = isCyber ? '#334155' : (isFantasy ? '#fde047' : (isReal ? '#d2c08c' : '#dfd59f'));
  paintNoise(0, 64, 64, 64, sandBase, ['#cfc38c', '#ebdca7', '#d0c386']);
  ctx.fillStyle = isCyber ? '#0284c7' : '#bfae70';
  ctx.fillRect(0, 76, 20, 2);
  ctx.fillRect(32, 84, 24, 2);
  paintAO(0, 64, 64, 64);

  // 9: Water
  let waterBase = isCyber ? '#0891b2' : (isFantasy ? '#0284c7' : (isReal ? '#2563eb' : '#4070da'));
  paintNoise(64, 64, 64, 64, waterBase, ['#355db5', '#5783eb', '#3f67cc', '#4f7beb']);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.fillRect(68, 72, 14, 3);
  ctx.fillRect(96, 80, 10, 3);
  ctx.fillRect(80, 96, 18, 3);
  paintAO(64, 64, 64, 64);

  // 10: Glass
  ctx.clearRect(128, 64, 64, 64);
  ctx.fillStyle = isCyber ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255, 255, 255, 0.1)';
  ctx.fillRect(128, 64, 64, 64);
  ctx.fillStyle = isCyber ? '#06b6d4' : '#ffffff';
  ctx.fillRect(128, 64, 64, 4);
  ctx.fillRect(128, 124, 64, 4);
  ctx.fillRect(128, 64, 4, 64);
  ctx.fillRect(188, 64, 4, 64);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.fillRect(138, 74, 8, 4);
  ctx.fillRect(144, 78, 4, 8);
  ctx.fillRect(158, 94, 16, 4);

  // 11: Crafting Table Top
  let craftBase = isCyber ? '#0f172a' : (isFantasy ? '#78350f' : '#ab7a4e');
  paintNoise(192, 64, 64, 64, craftBase, ['#7d512a', '#c7986b']);
  ctx.strokeStyle = isCyber ? '#38bdf8' : '#3d2511';
  ctx.lineWidth = 4;
  ctx.strokeRect(196, 68, 56, 56);
  ctx.beginPath();
  ctx.moveTo(224, 64); ctx.lineTo(224, 128);
  ctx.moveTo(192, 96); ctx.lineTo(256, 96);
  ctx.stroke();
  paintAO(192, 64, 64, 64);

  // 12: Crafting Table Side
  paintNoise(256, 64, 64, 64, craftBase, ['#6e4726', '#ab7a4e']);
  ctx.fillStyle = isCyber ? '#38bdf8' : '#555555';
  ctx.fillRect(272, 84, 4, 16); // saw blade
  ctx.fillRect(296, 80, 10, 6);  // hammer head
  paintAO(256, 64, 64, 64);

  // 13: Chest Side
  paintNoise(320, 64, 64, 64, isCyber ? '#1e293b' : '#7a4e2b', ['#533218', '#a06a3f']);
  ctx.fillStyle = isCyber ? '#00ffff' : '#373737';
  ctx.fillRect(324, 64, 6, 64);
  ctx.fillRect(374, 64, 6, 64);
  ctx.fillStyle = isCyber ? '#06b6d4' : '#ffd700';
  ctx.fillRect(348, 88, 8, 12);
  paintAO(320, 64, 64, 64);

  // 14: Chest Top
  paintNoise(384, 64, 64, 64, isCyber ? '#1e293b' : '#7a4e2b', ['#533218', '#a06a3f']);
  ctx.fillStyle = isCyber ? '#00ffff' : '#373737';
  ctx.fillRect(388, 64, 6, 64);
  ctx.fillRect(438, 64, 6, 64);
  paintAO(384, 64, 64, 64);

  // 15: Planks
  let plankBase = isCyber ? '#1e1b4b' : (isFantasy ? '#713f12' : (isReal ? '#8a623e' : '#ab7a4e'));
  paintNoise(448, 64, 64, 64, plankBase, ['#7d512a', '#c7986b']);
  ctx.fillStyle = isCyber ? '#4338ca' : '#3d2511';
  ctx.fillRect(448, 76, 64, 4);
  ctx.fillRect(448, 92, 64, 4);
  ctx.fillRect(448, 108, 64, 4);
  ctx.fillRect(480, 64, 4, 12);
  ctx.fillRect(464, 80, 4, 12);
  paintAO(448, 64, 64, 64);

  // ---------------------------------------------------------------------------
  // ROW 2: Bed, Cherry Trees, Flowers
  // ---------------------------------------------------------------------------

  // 16: Bed Head Top
  ctx.fillStyle = isCyber ? '#0284c7' : '#cc2222';
  ctx.fillRect(0, 128, 64, 64);
  ctx.fillStyle = '#eeeeee';
  ctx.fillRect(8, 136, 48, 18);
  paintAO(0, 128, 64, 64);

  // 17: Bed Foot Top
  ctx.fillStyle = isCyber ? '#0284c7' : '#cc2222';
  ctx.fillRect(64, 128, 64, 64);
  ctx.fillStyle = isCyber ? '#0369a1' : '#aa1111';
  ctx.fillRect(64, 144, 64, 4);
  ctx.fillRect(64, 168, 64, 4);
  paintAO(64, 128, 64, 64);

  // 18: Bed Side
  ctx.fillStyle = plankBase;
  ctx.fillRect(128, 128, 64, 64);
  ctx.fillStyle = isCyber ? '#0284c7' : '#cc2222';
  ctx.fillRect(128, 128, 64, 20);
  paintAO(128, 128, 64, 64);

  // 19: Cherry Leaves
  let cherryBase = isCyber ? '#ec4899' : (isFantasy ? '#f472b6' : '#ffb7d5');
  paintNoise(192, 128, 64, 64, cherryBase, ['#ff8da1', '#ffa4b8', '#ffccd5']);
  paintAO(192, 128, 64, 64);

  // 20: Cherry Log Side
  paintNoise(256, 128, 64, 64, '#4a2711', ['#5c341a', '#30160a']);
  ctx.fillStyle = '#220e05';
  ctx.fillRect(256 + 8, 128, 4, 64);
  ctx.fillRect(256 + 24, 128, 6, 64);
  paintAO(256, 128, 64, 64);

  // 21: Cherry Log Top
  paintNoise(320, 128, 64, 64, '#ffd1dc', ['#fbc6d3', '#ffa6c9']);
  ctx.strokeStyle = '#e67399';
  ctx.lineWidth = 3;
  ctx.strokeRect(324, 132, 56, 56);
  paintAO(320, 128, 64, 64);

  const drawFlower = (fx, fy, stemColor, petalColor, centerColor) => {
    ctx.clearRect(fx, fy, 64, 64);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(fx, fy, 64, 64);
    ctx.fillStyle = stemColor;
    ctx.fillRect(fx + 30, fy + 24, 4, 40);
    ctx.fillRect(fx + 24, fy + 36, 6, 4);
    ctx.fillRect(fx + 34, fy + 44, 6, 4);
    ctx.fillStyle = petalColor;
    ctx.fillRect(fx + 22, fy + 16, 20, 12);
    ctx.fillRect(fx + 26, fy + 8, 12, 28);
    ctx.fillStyle = centerColor;
    ctx.fillRect(fx + 30, fy + 16, 4, 4);
  };

  // 22: Red Flower
  drawFlower(384, 128, '#2e7d32', isCyber ? '#f43f5e' : '#d32f2f', '#ffeb3b');
  // 23: Yellow Flower
  drawFlower(448, 128, '#2e7d32', isCyber ? '#eab308' : '#fbc02d', '#f57c00');

  // ---------------------------------------------------------------------------
  // ROW 3: Blue/Pink Flower, Torch, TNT, Copper Wire, Lever, Button
  // ---------------------------------------------------------------------------

  // 24: Blue Flower
  drawFlower(0, 192, '#2e7d32', isCyber ? '#06b6d4' : '#1976d2', '#ffeb3b');
  // 25: Pink Flower
  drawFlower(64, 192, '#2e7d32', '#ec407a', '#ffeb3b');

  // 26: Torch
  ctx.clearRect(128, 192, 64, 64);
  ctx.fillStyle = '#8b5a2b';
  ctx.fillRect(128 + 26, 192 + 22, 12, 32);
  ctx.fillStyle = isCyber ? '#00ffff' : '#ff7700';
  ctx.fillRect(128 + 20, 192 + 2, 24, 14);
  ctx.fillStyle = isCyber ? '#e0f2fe' : '#ffcc00';
  ctx.fillRect(128 + 26, 192 + 6, 12, 8);

  // 27: TNT Top
  paintNoise(192, 192, 64, 64, '#d32f2f', ['#b71c1c', '#f44336']);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(192 + 16, 192 + 16, 32, 32);
  paintAO(192, 192, 64, 64);

  // 28: TNT Side
  paintNoise(256, 192, 64, 64, '#d32f2f', ['#b71c1c', '#f44336']);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(256, 192 + 20, 64, 24);
  ctx.fillStyle = '#000000';
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('TNT', 256 + 32, 192 + 38);
  paintAO(256, 192, 64, 64);

  // 29: Copper Wire
  ctx.clearRect(320, 192, 64, 64);
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(320 + 20, 192, 24, 64);
  ctx.fillRect(320, 192 + 20, 64, 24);
  ctx.fillStyle = isCyber ? '#06b6d4' : '#b45309';
  ctx.fillRect(320 + 26, 192, 12, 64);
  ctx.fillRect(320, 192 + 26, 64, 12);

  // 30: Lever Base
  paintNoise(384, 192, 64, 64, '#525252', ['#3c3c3c', '#686868']);
  paintAO(384, 192, 64, 64);

  // 31: Button
  paintNoise(448, 192, 64, 64, '#7c7c7c', ['#525252', '#939393']);
  paintAO(448, 192, 64, 64);

  // ---------------------------------------------------------------------------
  // ROW 4: Snow, Ice, Pine Wood & Leaves
  // ---------------------------------------------------------------------------

  // 32: Snow Grass Top
  paintNoise(0, 256, 64, 64, '#f8fafc', ['#ffffff', '#e2e8f0', '#cbd5e1']);
  paintAO(0, 256, 64, 64);

  // 33: Snow Grass Side
  paintNoise(64, 256, 64, 64, dirtBase, dirtNoise);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(64, 256, 64, 18);
  for (let dx = 64; dx < 128; dx += 8) {
    ctx.fillRect(dx, 256, 8, 18 + Math.floor(Math.random() * 3) * 4);
  }
  paintAO(64, 256, 64, 64);

  // 34: Snow Block
  paintNoise(128, 256, 64, 64, '#f8fafc', ['#ffffff', '#e2e8f0', '#cbd5e1']);
  paintAO(128, 256, 64, 64);

  // 35: Ice
  paintNoise(192, 256, 64, 64, '#93c5fd', ['#bfdbfe', '#60a5fa', '#3b82f6']);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.fillRect(192 + 8, 256 + 12, 16, 2);
  ctx.fillRect(192 + 36, 256 + 32, 20, 2);
  paintAO(192, 256, 64, 64);

  // 36: Pine Wood Side
  paintNoise(256, 256, 64, 64, '#382513', ['#251608', '#4d341d']);
  ctx.fillStyle = '#170c04';
  ctx.fillRect(256 + 8, 256, 6, 64);
  ctx.fillRect(256 + 34, 256, 8, 64);
  paintAO(256, 256, 64, 64);

  // 37: Pine Wood Top
  paintNoise(320, 256, 64, 64, '#b8860b', ['#996515', '#cc9900']);
  ctx.strokeStyle = '#382513';
  ctx.lineWidth = 3;
  ctx.strokeRect(324, 260, 56, 56);
  paintAO(320, 256, 64, 64);

  // 38: Pine Leaves
  let pineBase = isCyber ? '#042f2e' : '#143820';
  paintNoise(384, 256, 64, 64, pineBase, ['#0d2615', '#1d4d2d', '#08170c']);
  paintAO(384, 256, 64, 64);

  // 39: Jungle Wood Side
  paintNoise(448, 256, 64, 64, '#6b472b', ['#4a2e19', '#8a5c37']);
  ctx.fillStyle = '#301c0e';
  ctx.fillRect(448 + 12, 256, 4, 64);
  ctx.fillRect(448 + 36, 256, 4, 64);
  paintAO(448, 256, 64, 64);

  // ---------------------------------------------------------------------------
  // ROW 5: Jungle Wood Top, Jungle Leaves, Mossy Cobble, Glowing Blocks, Lanterns
  // ---------------------------------------------------------------------------

  // 40: Jungle Wood Top
  paintNoise(0, 320, 64, 64, '#a3754e', ['#8c603b', '#ba875c']);
  ctx.strokeStyle = '#4a2e19';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 324, 56, 56);
  paintAO(0, 320, 64, 64);

  // 41: Jungle Leaves
  paintNoise(64, 320, 64, 64, isCyber ? '#065f46' : '#2e8b57', ['#1f663e', '#3cb371']);
  ctx.fillStyle = isCyber ? '#38bdf8' : '#ff69b4';
  ctx.fillRect(64 + 16, 320 + 20, 4, 4);
  ctx.fillRect(64 + 44, 320 + 40, 4, 4);
  paintAO(64, 320, 64, 64);

  // 42: Mossy Cobblestone
  paintNoise(128, 320, 64, 64, cobbleBase, stoneNoise);
  ctx.fillStyle = isCyber ? '#10b981' : (isFantasy ? '#22c55e' : '#2d862d');
  ctx.fillRect(128 + 4, 320 + 4, 16, 12);
  ctx.fillRect(128 + 32, 320 + 18, 20, 14);
  ctx.fillRect(128 + 10, 320 + 40, 24, 16);
  paintAO(128, 320, 64, 64);

  // 43: Glowing Block Off
  paintNoise(192, 320, 64, 64, isCyber ? '#022c22' : '#0f766e', ['#115e59', '#134e4a']);
  ctx.strokeStyle = '#042f2e';
  ctx.lineWidth = 6;
  ctx.strokeRect(192, 320, 64, 64);
  paintAO(192, 320, 64, 64);

  // 44: Glowing Block On
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(256, 320, 64, 64);
  paintNoise(256 + 6, 320 + 6, 52, 52, isCyber ? '#00ffff' : '#f0fdfa', ['#ffffff', '#ccfbf1', '#99f6e4']);
  ctx.strokeStyle = isCyber ? '#0284c7' : '#0d9488';
  ctx.lineWidth = 6;
  ctx.strokeRect(256 + 3, 320 + 3, 58, 58);

  // 45: Lantern Metal Frame
  paintNoise(320, 320, 64, 64, isCyber ? '#0f172a' : (isFantasy ? '#451a03' : '#334155'), ['#1e293b', '#475569']);
  ctx.strokeStyle = isCyber ? '#00ffff' : '#0f172a';
  ctx.lineWidth = 3;
  ctx.strokeRect(320 + 2, 320 + 2, 60, 60);
  paintAO(320, 320, 64, 64);

  // 46: Lantern Glass Core Off
  paintNoise(384, 320, 64, 64, '#292524', ['#1c1917', '#44403c']);

  // 47: Lantern Glass Core On
  ctx.fillStyle = isCyber ? '#06b6d4' : '#ea580c';
  ctx.fillRect(448, 320, 64, 64);
  ctx.fillStyle = isCyber ? '#38bdf8' : '#f97316';
  ctx.fillRect(448 + 8, 320 + 8, 48, 48);
  ctx.fillStyle = isCyber ? '#e0f2fe' : '#fde047';
  ctx.fillRect(448 + 14, 320 + 14, 36, 36);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(448 + 24, 320 + 22, 16, 16);

  // ---------------------------------------------------------------------------
  // ROW 6: Slime Block (48), Slime Core (49), Chair Wood (50), Dining Table (51)
  // ---------------------------------------------------------------------------

  // 48: Slime Block (Translucent Bouncy Emerald Jelly)
  ctx.fillStyle = isCyber ? '#00ff88' : '#69db3b';
  ctx.fillRect(0, 384, 64, 64);
  // Outer rim
  ctx.strokeStyle = isCyber ? '#00b359' : '#49aa22';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 384 + 2, 60, 60);
  // Soft jelly bubbles and sheen
  ctx.fillStyle = isCyber ? '#80ffcc' : '#88f055';
  ctx.fillRect(8, 384 + 8, 20, 16);
  ctx.fillRect(36, 384 + 36, 16, 14);
  ctx.fillStyle = isCyber ? '#ffffff' : '#b2ff88';
  ctx.fillRect(12, 384 + 10, 8, 6);
  paintAO(0, 384, 64, 64);

  // 49: Slime Inner Jelly Core
  ctx.fillStyle = isCyber ? '#00b359' : '#3d9418';
  ctx.fillRect(64, 384, 64, 64);
  paintNoise(64 + 4, 384 + 4, 56, 56, isCyber ? '#00cc66' : '#46a81c', [isCyber ? '#00ff88' : '#57c726', isCyber ? '#008040' : '#2d7010']);

  // 50: Elegant Chair Carved Wood
  paintNoise(128, 384, 64, 64, isCyber ? '#1e293b' : (isFantasy ? '#582c12' : '#8c5835'), [
    isCyber ? '#334155' : '#734526',
    isCyber ? '#0f172a' : '#a26b42',
    isCyber ? '#475569' : '#5d351b'
  ]);
  ctx.strokeStyle = isCyber ? '#00ffff' : '#543018';
  ctx.lineWidth = 3;
  ctx.strokeRect(128 + 2, 384 + 2, 60, 60);
  paintAO(128, 384, 64, 64);

  // 51: Polished Mahogany Dining Tabletop
  paintNoise(192, 384, 64, 64, isCyber ? '#0f172a' : (isFantasy ? '#451a03' : '#6f3e1b'), [
    isCyber ? '#1e293b' : '#5b3215',
    isCyber ? '#38bdf8' : '#8a4e23',
    isCyber ? '#090d16' : '#542d13'
  ]);
  // Smooth wood grain line accents
  ctx.fillStyle = isCyber ? '#38bdf8' : '#8a4e23';
  ctx.fillRect(192 + 4, 384 + 16, 56, 4);
  ctx.fillRect(192 + 8, 384 + 36, 48, 4);
  ctx.fillRect(192 + 4, 384 + 52, 56, 3);
  ctx.strokeStyle = isCyber ? '#0284c7' : '#42220d';
  ctx.lineWidth = 4;
  ctx.strokeRect(192 + 2, 384 + 2, 60, 60);
  paintAO(192, 384, 64, 64);

  return canvas;
}

// Canonical filename mapping for bulk .zip texture pack unpacking
export const TEXTURE_FILE_MAP = {
  'grass_top': 0, 'grass_block_top': 0, 'grass': 0,
  'grass_side': 1, 'grass_block_side': 1,
  'dirt': 2,
  'stone': 3,
  'cobblestone': 4, 'cobble': 4,
  'wood_side': 5, 'wood': 5, 'log_oak': 5, 'log': 5, 'oak_log': 5,
  'wood_top': 6, 'log_oak_top': 6, 'oak_log_top': 6,
  'leaves': 7, 'oak_leaves': 7,
  'sand': 8,
  'water': 9, 'water_still': 9,
  'glass': 10,
  'crafting_table_top': 11,
  'crafting_table_side': 12,
  'chest_side': 13,
  'chest_top': 14,
  'planks': 15, 'oak_planks': 15,
  'coal_ore': 16,
  'iron_ore': 17,
  'gold_ore': 18,
  'cherry_leaves': 19,
  'cherry_wood': 20, 'cherry_log': 20,
  'diamond_ore': 21,
  'redstone_ore': 22,
  'obsidian': 23,
  'bedrock': 24,
  'furnace_side': 25,
  'torch': 26,
  'tnt_side': 27, 'tnt': 27,
  'tnt_top': 28,
  'tnt_bottom': 29,
  'dark_stone': 30,
  'dark_bricks': 31,
  'furnace_front': 32,
  'furnace_active': 33,
  'snow': 34,
  'ice': 35,
  'pine_wood': 36, 'pine_log': 36, 'spruce_log': 36,
  'pine_wood_top': 37, 'spruce_log_top': 37,
  'pine_leaves': 38, 'spruce_leaves': 38,
  'jungle_wood': 39, 'jungle_log': 39,
  'jungle_wood_top': 40, 'jungle_log_top': 40,
  'jungle_leaves': 41,
  'mossy_cobblestone': 42, 'mossy_cobble': 42,
  'glowstone': 44, 'glowing_block': 44,
  'lantern': 45,
  'slime_block': 48, 'slime': 48,
  'chair': 50,
  'table': 51, 'dining_table': 51
};
