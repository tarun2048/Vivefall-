import * as THREE from 'three';
import { generateTextureAtlasCanvas } from './textures.js?v=8';

// Block ID declarations
export const BLOCK = {
  AIR: 0,
  GRASS: 1,
  DIRT: 2,
  STONE: 3,
  COBBLESTONE: 4,
  WOOD: 5,
  LEAVES: 6,
  SAND: 7,
  WATER: 8,
  GLASS: 9,
  CRAFTING_TABLE: 10,
  CHEST: 11,
  PLANKS: 12,
  BED_HEAD: 13,
  BED_FOOT: 14,
  CHERRY_LEAVES: 15,
  CHERRY_WOOD: 16,
  FLOWER_RED: 17,
  FLOWER_YELLOW: 18,
  FLOWER_BLUE: 19,
  FLOWER_PINK: 20,
  TORCH: 21,
  TNT: 22,
  COPPER_WIRE: 23,
  REDSTONE_WIRE: 23, // Alias
  LEVER: 24,
  BUTTON: 25,
  SNOW_GRASS: 26,
  SNOW: 27,
  ICE: 28,
  PINE_WOOD: 29,
  PINE_LEAVES: 30,
  JUNGLE_WOOD: 31,
  JUNGLE_LEAVES: 32,
  MOSSY_COBBLE: 33,
  LANTERN: 34,
  LANTERN_ON: 35,
  GLOW_BLOCK: 36,
  GLOW_BLOCK_ON: 37,
  SLIME_BLOCK: 38,
  CHAIR: 39,
  TABLE: 40,
  BENCH: 41
};

// Define block characteristics
export const BLOCK_DEFS = {
  [BLOCK.AIR]: { name: 'Air', solid: false, transparent: true },
  [BLOCK.GRASS]: { name: 'Grass Block', solid: true, transparent: false, top: 0, side: 1, bottom: 2 },
  [BLOCK.DIRT]: { name: 'Dirt', solid: true, transparent: false, top: 2, side: 2, bottom: 2 },
  [BLOCK.STONE]: { name: 'Stone', solid: true, transparent: false, top: 3, side: 3, bottom: 3 },
  [BLOCK.COBBLESTONE]: { name: 'Cobblestone', solid: true, transparent: false, top: 4, side: 4, bottom: 4 },
  [BLOCK.WOOD]: { name: 'Wood Log', solid: true, transparent: false, top: 6, side: 5, bottom: 6 },
  [BLOCK.LEAVES]: { name: 'Leaves', solid: true, transparent: true, top: 7, side: 7, bottom: 7 },
  [BLOCK.SAND]: { name: 'Sand', solid: true, transparent: false, top: 8, side: 8, bottom: 8, gravity: true },
  [BLOCK.WATER]: { name: 'Water', solid: false, transparent: true, top: 9, side: 9, bottom: 9, liquid: true },
  [BLOCK.GLASS]: { name: 'Glass', solid: true, transparent: true, top: 10, side: 10, bottom: 10 },
  [BLOCK.CRAFTING_TABLE]: { name: 'Crafting Table', solid: true, transparent: false, top: 11, side: 12, bottom: 15 },
  [BLOCK.CHEST]: { name: 'Chest', solid: true, transparent: false, top: 14, side: 13, bottom: 13 },
  [BLOCK.PLANKS]: { name: 'Wooden Planks', solid: true, transparent: false, top: 15, side: 15, bottom: 15 },
  [BLOCK.BED_HEAD]: { name: 'Bed', solid: true, transparent: false, top: 16, side: 18, bottom: 15 },
  [BLOCK.BED_FOOT]: { name: 'Bed', solid: true, transparent: false, top: 17, side: 18, bottom: 15 },
  [BLOCK.CHERRY_LEAVES]: { name: 'Cherry Leaves', solid: true, transparent: true, top: 19, side: 19, bottom: 19 },
  [BLOCK.CHERRY_WOOD]: { name: 'Cherry Log', solid: true, transparent: false, top: 21, side: 20, bottom: 21 },
  [BLOCK.FLOWER_RED]: { name: 'Red Flower', solid: false, transparent: true, top: 22, side: 22, bottom: 22 },
  [BLOCK.FLOWER_YELLOW]: { name: 'Yellow Flower', solid: false, transparent: true, top: 23, side: 23, bottom: 23 },
  [BLOCK.FLOWER_BLUE]: { name: 'Blue Flower', solid: false, transparent: true, top: 24, side: 24, bottom: 24 },
  [BLOCK.FLOWER_PINK]: { name: 'Pink Flower', solid: false, transparent: true, top: 25, side: 25, bottom: 25 },
  [BLOCK.TORCH]: { name: 'Torch', solid: false, transparent: true, top: 26, side: 26, bottom: 26 },
  [BLOCK.TNT]: { name: 'TNT', solid: true, transparent: false, top: 27, side: 28, bottom: 27 },
  [BLOCK.COPPER_WIRE]: { name: 'Copper Wire', solid: false, transparent: true, top: 29, side: 29, bottom: 29 },
  [BLOCK.LEVER]: { name: 'Lever', solid: false, transparent: true, top: 30, side: 30, bottom: 30 },
  [BLOCK.BUTTON]: { name: 'Button', solid: false, transparent: true, top: 31, side: 31, bottom: 31 },
  [BLOCK.SNOW_GRASS]: { name: 'Snow Grass', solid: true, transparent: false, top: 32, side: 33, bottom: 2 },
  [BLOCK.SNOW]: { name: 'Snow Block', solid: true, transparent: false, top: 34, side: 34, bottom: 34 },
  [BLOCK.ICE]: { name: 'Ice', solid: true, transparent: true, top: 35, side: 35, bottom: 35 },
  [BLOCK.PINE_WOOD]: { name: 'Pine Log', solid: true, transparent: false, top: 37, side: 36, bottom: 37 },
  [BLOCK.PINE_LEAVES]: { name: 'Pine Leaves', solid: true, transparent: true, top: 38, side: 38, bottom: 38 },
  [BLOCK.JUNGLE_WOOD]: { name: 'Jungle Log', solid: true, transparent: false, top: 40, side: 39, bottom: 40 },
  [BLOCK.JUNGLE_LEAVES]: { name: 'Jungle Leaves', solid: true, transparent: true, top: 41, side: 41, bottom: 41 },
  [BLOCK.MOSSY_COBBLE]: { name: 'Mossy Cobblestone', solid: true, transparent: false, top: 42, side: 42, bottom: 42 },
  [BLOCK.LANTERN]: { name: 'Lantern (Off)', solid: false, transparent: true, isCustomMesh: true, light: 0 },
  [BLOCK.LANTERN_ON]: { name: 'Lantern', solid: false, transparent: true, isCustomMesh: true, light: 15 },
  [BLOCK.GLOW_BLOCK]: { name: 'Glowing Block (Off)', solid: true, transparent: false, top: 43, side: 43, bottom: 43, light: 0 },
  [BLOCK.GLOW_BLOCK_ON]: { name: 'Glowing Block', solid: true, transparent: false, top: 44, side: 44, bottom: 44, light: 15 },
  [BLOCK.SLIME_BLOCK]: { name: 'Slime Block', solid: true, transparent: true, top: 48, side: 48, bottom: 48, bouncy: true },
  [BLOCK.CHAIR]: { name: 'Wooden Chair', solid: true, transparent: false, isCustomMesh: true, top: 50, side: 50, bottom: 50 },
  [BLOCK.TABLE]: { name: 'Dining Table', solid: true, transparent: false, isCustomMesh: true, top: 51, side: 51, bottom: 51 },
  [BLOCK.BENCH]: { name: 'Park Bench', solid: true, transparent: false, isCustomMesh: true, top: 50, side: 50, bottom: 50 }
};

export class World {
  static BLOCK = BLOCK;
  static BLOCK_DEFS = BLOCK_DEFS;

  constructor(engine) {
    this.engine = engine;
    this.chunkSize = 16;
    this.chunkHeight = 64;
    this.renderDistance = 4; // radius in chunks
    this.seaLevel = 20;

    this.chunks = new Map(); // Key: 'cx,cz' -> Chunk data
    this.decoratedChunks = new Set(); // Key: 'cx,cz' -> Chunks that generated decorations
    this.chunkMeshes = new Map(); // Key: 'cx,cz' -> THREE.Mesh
    this.dirtyChunks = new Set(); // Key: 'cx,cz' -> Chunks requiring mesh rebuild
    this.modifications = {}; // Key: 'x,y,z' -> blockId
    this.modsByChunk = new Map(); // Key: 'cx,cz' -> Array of { x, y, z, key }
    this.waterFlowLevels = new Map(); // Key: 'x,y,z' -> spread distance (0 = source, max 4)
    this._lastPlayerChunkKey = null;

    this.textureAtlas = null;
    this.material = null;
    this.waterMaterial = null;
    
    // Create the procedural texture atlas and materials
    this.createTextureAtlas();
    
    // Keep track of active block placement adjustments to be processed by physics
    this.fallingBlocks = [];
    this.flowingWater = [];
    this.loadedTorches = new Map(); // Key: 'cx,cz' -> Array of {x, y, z} torch positions in that chunk
    this.customBlockOverrides = {}; // Map: tileIndex -> dataUrl (base64)
    this.voxelShape = 'boxy'; // 'boxy' | 'beveled' | 'circular'
    this.wireframeMode = false;
  }

  // Generates 64 textures on a single 512x512 canvas supporting multiple texture packs
  createTextureAtlas() {
    this.currentTexturePack = this.currentTexturePack || 'default';
    const canvas = generateTextureAtlasCanvas(this.currentTexturePack);

    // Apply any active custom block overrides onto canvas
    this.paintAllCustomOverrides(canvas);

    this.textureAtlas = new THREE.CanvasTexture(canvas);
    this.textureAtlas.magFilter = THREE.NearestFilter;
    this.textureAtlas.minFilter = THREE.NearestFilter;

    // Solid Materials (opaque blocks with baked vertex Ambient Occlusion!)
    this.material = new THREE.MeshLambertMaterial({
      map: this.textureAtlas,
      side: THREE.FrontSide,
      vertexColors: true
    });

    // Transparent materials (glass, slime block, lanterns - NO wind sway)
    this.transparentMaterial = new THREE.MeshLambertMaterial({
      map: this.textureAtlas,
      side: THREE.DoubleSide,
      transparent: true,
      alphaTest: 0.1
    });
    this.transparentMaterial.customProgramCacheKey = () => 'vivefall_transparent_stationary';
    this.transparentMaterial.onBeforeCompile = (shader) => {};

    // Foliage Materials (leaves, flowers) - reacts to wind sway shader
    this.foliageMaterial = new THREE.MeshLambertMaterial({
      map: this.textureAtlas,
      side: THREE.DoubleSide,
      transparent: true,
      alphaTest: 0.1
    });

    // Liquid Materials (water) - shiny standard material for realistic reflections
    this.waterMaterial = new THREE.MeshStandardMaterial({
      map: this.textureAtlas,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
      roughness: 0.15,
      metalness: 0.1,
      color: 0x3d70e0
    });
  }

  // Live Texture Pack switcher - instantaneously updates the entire world without reloading or mesh rebuilding
  setTexturePack(packName = 'default') {
    this.currentTexturePack = packName;
    const canvas = generateTextureAtlasCanvas(packName);
    this.paintAllCustomOverrides(canvas);

    if (!this.textureAtlas) {
      this.createTextureAtlas();
    } else {
      this.textureAtlas.image = canvas;
      this.textureAtlas.needsUpdate = true;
    }
  }

  // Paint all saved custom block overrides onto a target canvas
  paintAllCustomOverrides(canvas) {
    if (!this.customBlockOverrides) return;
    const ctx = canvas.getContext('2d');
    for (const [tileIndexStr, dataUrl] of Object.entries(this.customBlockOverrides)) {
      const tileIndex = parseInt(tileIndexStr, 10);
      if (isNaN(tileIndex)) continue;
      const col = tileIndex % 8;
      const row = Math.floor(tileIndex / 8);

      const img = new Image();
      img.onload = () => {
        ctx.clearRect(col * 64, row * 64, 64, 64);
        ctx.drawImage(img, col * 64, row * 64, 64, 64);
        if (this.textureAtlas) this.textureAtlas.needsUpdate = true;
      };
      img.src = dataUrl;
    }
  }

  // Overrides a single block texture on the live atlas (tileIndex 0..47)
  applyCustomBlockOverride(tileIndex, dataUrl) {
    if (typeof tileIndex !== 'number' || tileIndex < 0 || tileIndex > 63) return;
    this.customBlockOverrides[tileIndex] = dataUrl;

    if (!this.textureAtlas || !this.textureAtlas.image) return;
    const canvas = this.textureAtlas.image;
    const ctx = canvas.getContext('2d');
    const col = tileIndex % 8;
    const row = Math.floor(tileIndex / 8);

    const img = new Image();
    img.onload = () => {
      ctx.clearRect(col * 64, row * 64, 64, 64);
      ctx.drawImage(img, col * 64, row * 64, 64, 64);
      this.textureAtlas.needsUpdate = true;
    };
    img.src = dataUrl;
  }

  // Bulk applies an entire dictionary of overrides: { tileIndex: dataUrl }
  applyCustomBlockOverrides(overridesDict) {
    if (!overridesDict || typeof overridesDict !== 'object') return;
    for (const [tileIndexStr, dataUrl] of Object.entries(overridesDict)) {
      const tileIndex = parseInt(tileIndexStr, 10);
      if (!isNaN(tileIndex) && dataUrl) {
        this.applyCustomBlockOverride(tileIndex, dataUrl);
      }
    }
  }

  // Clears all custom texture overrides and resets to active pack
  resetCustomBlockOverrides() {
    this.customBlockOverrides = {};
    this.setTexturePack(this.currentTexturePack);
  }

  // Live Voxel Shape switcher ('boxy' | 'beveled' | 'circular' | 'mesh')
  setVoxelShape(shape) {
    if (!['boxy', 'beveled', 'circular', 'mesh'].includes(shape)) return;
    this.voxelShape = shape;
    this.rebuildAllMeshes();
  }

  // Evaluates continuous watertight 3D position for any integer grid point (gx, gy, gz)
  getCornerPosition(gx, gy, gz, isWater = false) {
    if (isWater || !this.voxelShape || this.voxelShape === 'boxy' || this.voxelShape === 'beveled') {
      return [gx, gy, gz];
    }

    if (this.voxelShape === 'circular') {
      // Sample 8 surrounding voxel cells around grid vertex (gx, gy, gz)
      let solidCount = 0;
      let sumX = 0, sumY = 0, sumZ = 0;

      for (let bx = gx - 1; bx <= gx; bx++) {
        for (let by = gy - 1; by <= gy; by++) {
          for (let bz = gz - 1; bz <= gz; bz++) {
            const b = this.getBlock(bx, by, bz);
            if (BLOCK_DEFS[b]?.solid) {
              solidCount++;
              sumX += bx + 0.5;
              sumY += by + 0.5;
              sumZ += bz + 0.5;
            }
          }
        }
      }

      // If corner is exterior convex edge (1 to 3 solid neighbors), round towards solid mass
      if (solidCount >= 1 && solidCount <= 3) {
        const avgX = sumX / solidCount;
        const avgY = sumY / solidCount;
        const avgZ = sumZ / solidCount;
        const dx = avgX - gx;
        const dy = avgY - gy;
        const dz = avgZ - gz;
        const dist = Math.hypot(dx, dy, dz) || 1;
        const pull = 0.22;
        return [
          gx + (dx / dist) * pull,
          gy + (dy / dist) * pull,
          gz + (dz / dist) * pull
        ];
      }
      return [gx, gy, gz];
    }

    if (this.voxelShape === 'mesh') {
      // Deterministic continuous low-poly mesh displacement
      const s = Math.sin(gx * 12.9898 + gy * 78.233 + gz * 45.164);
      const h = Math.abs((s * 43758.5453) % 1);
      const s2 = Math.sin(gx * 39.349 + gy * 11.753 + gz * 83.192);
      const h2 = Math.abs((s2 * 23421.631) % 1);

      return [
        gx + (h - 0.5) * 0.16,
        gy + (h2 - 0.5) * 0.14,
        gz + ((h + h2) * 0.5 - 0.5) * 0.16
      ];
    }

    return [gx, gy, gz];
  }

  // Toggle wireframe polygon mesh overlay
  setWireframeMode(enabled) {
    this.wireframeMode = !!enabled;
    if (this.material) this.material.wireframe = this.wireframeMode;
    if (this.transparentMaterial) this.transparentMaterial.wireframe = this.wireframeMode;
    if (this.foliageMaterial) this.foliageMaterial.wireframe = this.wireframeMode;
    if (this.waterMaterial) this.waterMaterial.wireframe = this.wireframeMode;
  }

  // Reset to default classic Minecraft boxy voxels
  resetVoxelShape() {
    this.voxelShape = 'boxy';
    this.wireframeMode = false;
    if (this.material) this.material.wireframe = false;
    if (this.transparentMaterial) this.transparentMaterial.wireframe = false;
    if (this.foliageMaterial) this.foliageMaterial.wireframe = false;
    if (this.waterMaterial) this.waterMaterial.wireframe = false;
    this.rebuildAllMeshes();
  }

  // Rebuilds all currently loaded chunk meshes with the active shape
  rebuildAllMeshes() {
    for (const chunkKey of this.chunks.keys()) {
      const [cx, cz] = chunkKey.split(',').map(Number);
      this.generateChunkMesh(cx, cz);
    }
  }

  // Get block ID at world coordinates
  getBlock(x, y, z) {
    const cx = Math.floor(x / this.chunkSize);
    const cz = Math.floor(z / this.chunkSize);
    const chunkKey = `${cx},${cz}`;
    const chunk = this.chunks.get(chunkKey);
    if (!chunk) return BLOCK.AIR;

    const lx = ((x % this.chunkSize) + this.chunkSize) % this.chunkSize;
    const lz = ((z % this.chunkSize) + this.chunkSize) % this.chunkSize;

    if (y < 0 || y >= this.chunkHeight) return BLOCK.AIR;
    
    return chunk[(lx * this.chunkSize + lz) * this.chunkHeight + y];
  }

  // Set block ID at world coordinates and regenerate local chunk mesh
  setBlock(x, y, z, blockId, updateMesh = true) {
    const cx = Math.floor(x / this.chunkSize);
    const cz = Math.floor(z / this.chunkSize);
    const chunkKey = `${cx},${cz}`;
    const chunk = this.chunks.get(chunkKey);
    if (!chunk) return false;

    const lx = ((x % this.chunkSize) + this.chunkSize) % this.chunkSize;
    const lz = ((z % this.chunkSize) + this.chunkSize) % this.chunkSize;

    if (y < 0 || y >= this.chunkHeight) return false;
    
    const index = (lx * this.chunkSize + lz) * this.chunkHeight + y;
    const oldBlock = chunk[index];
    chunk[index] = blockId;

    // Helper to register dynamic light sources (torches, lit lanterns, lit glow blocks)
    const isLightBlock = (id) => id === BLOCK.TORCH || id === BLOCK.LANTERN_ON || id === BLOCK.GLOW_BLOCK_ON;
    const getLightType = (id) => id === BLOCK.GLOW_BLOCK_ON ? 'glow' : (id === BLOCK.LANTERN_ON ? 'lantern' : 'torch');

    if (isLightBlock(blockId)) {
      if (!this.loadedTorches.has(chunkKey)) {
        this.loadedTorches.set(chunkKey, []);
      }
      const list = this.loadedTorches.get(chunkKey);
      const existing = list.find(t => t.x === x && t.y === y && t.z === z);
      if (existing) {
        existing.type = getLightType(blockId);
      } else {
        list.push({ x, y, z, type: getLightType(blockId) });
      }
    } else if (isLightBlock(oldBlock)) {
      const list = this.loadedTorches.get(chunkKey);
      if (list) {
        const idx = list.findIndex(t => t.x === x && t.y === y && t.z === z);
        if (idx !== -1) list.splice(idx, 1);
      }
    }

    // Track block modification & keep O(1) chunk index updated
    const modKey = `${x},${y},${z}`;
    this.modifications[modKey] = blockId;
    if (!this.modsByChunk.has(chunkKey)) {
      this.modsByChunk.set(chunkKey, []);
    }
    const cMods = this.modsByChunk.get(chunkKey);
    if (!cMods.some(m => m.key === modKey)) {
      cMods.push({ x, y, z, key: modKey });
    }

    // Multiplayer delta sync hook
    if (this.engine && this.engine.multiplayer && !this._isApplyingRemoteDelta) {
      this.engine.multiplayer.onLocalBlockChange(x, y, z, blockId, oldBlock);
    }

    if (updateMesh) {
      this.generateChunkMesh(cx, cz);
      
      // Update adjacent chunk meshes if block is on the border
      if (lx === 0) this.generateChunkMesh(cx - 1, cz);
      if (lx === this.chunkSize - 1) this.generateChunkMesh(cx + 1, cz);
      if (lz === 0) this.generateChunkMesh(cx, cz - 1);
      if (lz === this.chunkSize - 1) this.generateChunkMesh(cx, cz + 1);
    }

    // Trigger physics triggers for this block
    this.triggerBlockUpdates(x, y, z, blockId, oldBlock);
    return true;
  }

  // Trigger sand falling or water flowing around a newly modified block
  triggerBlockUpdates(x, y, z, blockId, oldBlock) {
    // Check neighbor blocks (above, sides) to see if they need updates
    this.checkBlockStability(x, y + 1, z);
    this.checkBlockStability(x + 1, y, z);
    this.checkBlockStability(x - 1, y, z);
    this.checkBlockStability(x, y, z + 1);
    this.checkBlockStability(x, y, z - 1);

    // Also check self if placed sand or water
    this.checkBlockStability(x, y, z);
  }

  checkBlockStability(x, y, z) {
    const bid = this.getBlock(x, y, z);
    if (BLOCK_DEFS[bid]?.gravity) {
      if (!this.fallingBlocks.some(b => b.x === x && b.y === y && b.z === z)) {
        this.fallingBlocks.push({ x, y, z });
      }
    }
    if (BLOCK_DEFS[bid]?.liquid) {
      if (!this.flowingWater.some(b => b.x === x && b.y === y && b.z === z)) {
        this.flowingWater.push({ x, y, z });
      }
    }
  }

  // Get the highest solid or opaque block Y at world coordinates (x, z)
  // Essential for stopping rain/snow from penetrating roofs, ceilings and overhangs
  getHighestBlockY(x, z, startY = 63) {
    const bx = Math.floor(x);
    const bz = Math.floor(z);
    const cx = Math.floor(bx / this.chunkSize);
    const cz = Math.floor(bz / this.chunkSize);
    const chunk = this.chunks.get(`${cx},${cz}`);
    
    if (chunk) {
      const lx = ((bx % this.chunkSize) + this.chunkSize) % this.chunkSize;
      const lz = ((bz % this.chunkSize) + this.chunkSize) % this.chunkSize;
      const colBase = (lx * this.chunkSize + lz) * this.chunkHeight;
      const maxY = Math.min(this.chunkHeight - 1, Math.floor(startY));
      
      for (let y = maxY; y >= 0; y--) {
        const bid = chunk[colBase + y];
        if (bid !== BLOCK.AIR && bid !== BLOCK.WATER) {
          const def = BLOCK_DEFS[bid];
          // Any solid block, glass, leaves, or ceiling acts as a roof that blocks rain
          if (def?.solid || bid === BLOCK.GLASS || bid === BLOCK.LEAVES || 
              bid === BLOCK.CHERRY_LEAVES || bid === BLOCK.PINE_LEAVES || bid === BLOCK.JUNGLE_LEAVES) {
            return y + 1; // Top surface of this blocking block
          }
        }
      }
    }
    
    // Fallback to terrain baseline height
    return this.getTerrainHeight(bx, bz);
  }

  // Get terrain height for spawning
  getTerrainHeight(x, z) {
    const noise = this.engine.noise;
    
    // Determine biome first
    const biome = this.getBiome(x, z);
    let height = 24; // baseline height

    if (biome === 'mountains') {
      const hn = noise.fbm2D(x * 0.008, z * 0.008, 4) * 26;
      height = 32 + hn; // Dramatic high peaks up to 58 blocks!
    } else if (biome === 'snow') {
      const hn = noise.fbm2D(x * 0.006, z * 0.006, 3) * 8;
      height += hn + 2; // Cold rolling tundra
    } else if (biome === 'jungle') {
      const hn = noise.fbm2D(x * 0.009, z * 0.009, 3) * 12;
      height += hn + 3; // Dense tropical hills
    } else if (biome === 'desert') {
      const hn = noise.fbm2D(x * 0.008, z * 0.008, 2) * 8;
      height += hn; // desert is flat with minor dunes
    } else if (biome === 'forest') {
      const hn = noise.fbm2D(x * 0.012, z * 0.012, 4) * 16;
      height += hn + 4; // forest is hilly
    } else if (biome === 'cherry_blossom') {
      const hn = noise.fbm2D(x * 0.01, z * 0.01, 3) * 12;
      height += hn + 2; // cherry blossom biome is rolling pink hills
    } else if (biome === 'floral') {
      const hn = noise.fbm2D(x * 0.006, z * 0.006, 3) * 7;
      height += hn; // floral biome is relatively flat meadow
    } else { // plains
      const hn = noise.fbm2D(x * 0.005, z * 0.005, 3) * 6;
      height += hn; // plains is relatively flat
    }
    
    return Math.floor(height);
  }

  // Resolve Biome type with balanced exploration scale (~200 to 350 blocks wide per biome)
  getBiome(x, z) {
    const noise = this.engine.noise;
    // Scale 0.0018 creates balanced biome regions (~15-20 chunks wide) so players encounter diverse biomes while traveling!
    const moisture = noise.noise2D(x * 0.0018, z * 0.0018);
    const temperature = noise.noise2D((x + 3000) * 0.0018, (z + 3000) * 0.0018);
    const elevation = noise.fbm2D(x * 0.0025, z * 0.0025, 3);

    // 1. Cold Biomes (Snow / Mountain peaks)
    if (temperature < -0.22) {
      if (elevation > 0.35) return 'mountains';
      return 'snow';
    }

    // 2. Hot Biomes (Desert / Jungle)
    if (temperature > 0.25) {
      if (moisture < -0.15) return 'desert';
      if (moisture > 0.15) return 'jungle';
      if (elevation > 0.38) return 'mountains';
      return 'forest';
    }

    // 3. Temperate Biomes (Cherry Blossom, Floral, Forest, Plains)
    if (elevation > 0.42) return 'mountains';
    if (moisture > 0.30) return 'cherry_blossom';
    if (moisture > 0.05 && moisture <= 0.30) return 'floral';
    if (moisture < -0.2) return 'desert';
    if (moisture < 0.05 && temperature < -0.05) return 'forest';
    return 'plains';
  }

  // Ensure a chunk is allocated and has basic terrain blocks (but no decorations yet)
  ensureChunkExists(cx, cz) {
    const chunkKey = `${cx},${cz}`;
    if (this.chunks.has(chunkKey)) {
      return this.chunks.get(chunkKey);
    }

    const chunk = new Uint8Array(this.chunkSize * this.chunkSize * this.chunkHeight);
    this.chunks.set(chunkKey, chunk);

    // Fill blocks based on height map noise
    for (let lx = 0; lx < this.chunkSize; lx++) {
      for (let lz = 0; lz < this.chunkSize; lz++) {
        const wx = cx * this.chunkSize + lx;
        const wz = cz * this.chunkSize + lz;

        const groundY = this.getTerrainHeight(wx, wz);
        const biome = this.getBiome(wx, wz);

        for (let y = 0; y < this.chunkHeight; y++) {
          const index = (lx * this.chunkSize + lz) * this.chunkHeight + y;
          
          if (y === 0) {
            chunk[index] = BLOCK.STONE; // Bedrock bottom
          } else if (y <= groundY) {
            // Under ground
            if (y === groundY) {
              // Surface block
              if (biome === 'desert') {
                chunk[index] = BLOCK.SAND;
              } else if (biome === 'snow') {
                chunk[index] = BLOCK.SNOW_GRASS;
              } else if (biome === 'mountains') {
                if (y >= 44) chunk[index] = BLOCK.SNOW;
                else if (y >= 32) chunk[index] = BLOCK.STONE;
                else chunk[index] = BLOCK.GRASS;
              } else if (biome === 'jungle') {
                chunk[index] = (Math.random() < 0.15) ? BLOCK.MOSSY_COBBLE : BLOCK.GRASS;
              } else {
                chunk[index] = BLOCK.GRASS;
              }
            } else if (y > groundY - 4) {
              // Subsurface block
              if (biome === 'desert') {
                chunk[index] = BLOCK.SAND;
              } else if (biome === 'snow') {
                chunk[index] = BLOCK.DIRT;
              } else if (biome === 'mountains') {
                if (y >= 42) chunk[index] = BLOCK.SNOW;
                else chunk[index] = BLOCK.STONE;
              } else {
                chunk[index] = BLOCK.DIRT;
              }
            } else {
              chunk[index] = BLOCK.STONE; // deep stone
            }
          } else {
            // Above ground, check for water / ice
            if (y <= this.seaLevel) {
              if (biome === 'desert') {
                chunk[index] = BLOCK.AIR;
              } else if (biome === 'snow') {
                chunk[index] = (y === this.seaLevel) ? BLOCK.ICE : BLOCK.WATER;
              } else {
                chunk[index] = BLOCK.WATER;
              }
            } else {
              chunk[index] = BLOCK.AIR;
            }
          }
        }
      }
    }
    return chunk;
  }

  // Generate blocks in a chunk
  rebuildModsIndex() {
    this.modsByChunk.clear();
    if (!this.modifications) return;
    for (const key of Object.keys(this.modifications)) {
      const parts = key.split(',');
      const x = Number(parts[0]), y = Number(parts[1]), z = Number(parts[2]);
      const ccx = Math.floor(x / this.chunkSize);
      const ccz = Math.floor(z / this.chunkSize);
      const cKey = `${ccx},${ccz}`;
      if (!this.modsByChunk.has(cKey)) this.modsByChunk.set(cKey, []);
      this.modsByChunk.get(cKey).push({ x, y, z, key });
    }
  }

  generateChunkData(cx, cz) {
    const chunkKey = `${cx},${cz}`;
    
    // Ensure basic terrain is initialized
    this.ensureChunkExists(cx, cz);

    // Run decorations only once per chunk
    if (!this.decoratedChunks.has(chunkKey)) {
      this.decoratedChunks.add(chunkKey);
      if (this.engine.structures) {
        this.engine.structures.generateDecorations(cx, cz);
      }
    }

    // Apply player block modifications for this chunk in O(1) lookup!
    const chunk = this.chunks.get(chunkKey);
    const cMods = this.modsByChunk.get(chunkKey);
    if (chunk && cMods && cMods.length > 0) {
      for (let i = 0; i < cMods.length; i++) {
        const m = cMods[i];
        const blockId = this.modifications[m.key];
        if (blockId === undefined) continue;
        const lx = ((m.x % this.chunkSize) + this.chunkSize) % this.chunkSize;
        const lz = ((m.z % this.chunkSize) + this.chunkSize) % this.chunkSize;
        if (m.y >= 0 && m.y < this.chunkHeight) {
          const index = (lx * this.chunkSize + lz) * this.chunkHeight + m.y;
          chunk[index] = blockId;
        }
      }
    }
  }

  // Optimized chunk geometry builder. Emits faces exposed to transparency
  generateChunkMesh(cx, cz) {
    const chunkKey = `${cx},${cz}`;
    const chunk = this.chunks.get(chunkKey);
    if (!chunk) return;

    const chunkTorches = [];

    // Remove old mesh if exists
    const oldMesh = this.chunkMeshes.get(chunkKey);
    if (oldMesh) {
      this.engine.scene.remove(oldMesh);
      oldMesh.traverse(child => {
        if (child.geometry) child.geometry.dispose();
      });
      this.chunkMeshes.delete(chunkKey);
    }

    // Lists to accumulate solid (with baked AO vertex colors!), transparent, foliage, and water geometry separately
    const solidData = { positions: [], normals: [], uvs: [], colors: [] };
    const transData = { positions: [], normals: [], uvs: [] };
    const foliageData = { positions: [], normals: [], uvs: [] };
    const waterData = { positions: [], normals: [], uvs: [] };

    // Helper: returns true if voxel at (x,y,z) casts ambient occlusion shadows
    const isOccluder = (ox, oy, oz) => {
      const ob = this.getBlock(ox, oy, oz);
      if (ob === BLOCK.AIR || ob === BLOCK.WATER) return false;
      const od = BLOCK_DEFS[ob];
      return !!(od && od.solid && !od.transparent && !od.isCustomMesh);
    };

    // Classic Minecraft-style vertex ambient occlusion (0.58 deep corner -> 1.0 open sky)
    const vertexAO = (side1, side2, corner) => {
      if (side1 && side2) return 0.56;
      const occ = (side1 ? 1 : 0) + (side2 ? 1 : 0) + (corner ? 1 : 0);
      return [1.0, 0.84, 0.70, 0.56][occ];
    };

    const computeCornerAO = (bx, by, bz, norm, vx, vy, vz) => {
      // Tangent axes orthogonal to face normal
      const sx = vx === 0 ? -1 : 1;
      const sy = vy === 0 ? -1 : 1;
      const sz = vz === 0 ? -1 : 1;
      const nx = bx + norm[0];
      const ny = by + norm[1];
      const nz = bz + norm[2];

      if (norm[1] !== 0) {
        const s1 = isOccluder(nx + sx, ny, nz);
        const s2 = isOccluder(nx, ny, nz + sz);
        const c = isOccluder(nx + sx, ny, nz + sz);
        return vertexAO(s1, s2, c);
      } else if (norm[0] !== 0) {
        const s1 = isOccluder(nx, ny + sy, nz);
        const s2 = isOccluder(nx, ny, nz + sz);
        const c = isOccluder(nx, ny + sy, nz + sz);
        return vertexAO(s1, s2, c);
      } else {
        const s1 = isOccluder(nx + sx, ny, nz);
        const s2 = isOccluder(nx, ny + sy, nz);
        const c = isOccluder(nx + sx, ny + sy, nz);
        return vertexAO(s1, s2, c);
      }
    };

    // Offsets for 6 faces
    const faces = [
      { dir: [0, 1, 0],  uvRow: 'top',    verts: [ [0,1,1], [1,1,1], [0,1,0], [1,1,0] ], norm: [0, 1, 0] },    // Up
      { dir: [0, -1, 0], uvRow: 'bottom', verts: [ [0,0,0], [1,0,0], [0,0,1], [1,0,1] ], norm: [0, -1, 0] },   // Down
      { dir: [-1, 0, 0], uvRow: 'side',   verts: [ [0,0,0], [0,0,1], [0,1,0], [0,1,1] ], norm: [-1, 0, 0] },   // Left (West)
      { dir: [1, 0, 0],  uvRow: 'side',   verts: [ [1,0,1], [1,0,0], [1,1,1], [1,1,0] ], norm: [1, 0, 0] },    // Right (East)
      { dir: [0, 0, -1], uvRow: 'side',   verts: [ [1,0,0], [0,0,0], [1,1,0], [0,1,0] ], norm: [0, 0, -1] },   // Back (North)
      { dir: [0, 0, 1],  uvRow: 'side',   verts: [ [0,0,1], [1,0,1], [0,1,1], [1,1,1] ], norm: [0, 0, 1] }     // Front (South)
    ];

    for (let lx = 0; lx < this.chunkSize; lx++) {
      for (let lz = 0; lz < this.chunkSize; lz++) {
        const wx = cx * this.chunkSize + lx;
        const wz = cz * this.chunkSize + lz;

        for (let y = 0; y < this.chunkHeight; y++) {
          const index = (lx * this.chunkSize + lz) * this.chunkHeight + y;
          const blockId = chunk[index];

          if (blockId === BLOCK.AIR) continue;

          const def = BLOCK_DEFS[blockId];
          const isLiquid = def.liquid;
          const isTransparent = def.transparent;

          const isFlower = blockId === BLOCK.FLOWER_RED || blockId === BLOCK.FLOWER_YELLOW || blockId === BLOCK.FLOWER_BLUE || blockId === BLOCK.FLOWER_PINK;
          if (isFlower) {
            const list = foliageData;
            let tileIndex = def.top;
            const tileCol = tileIndex % 8;
            const tileRow = Math.floor(tileIndex / 8);
            const u0 = tileCol / 8 + 0.0005;
            const u1 = (tileCol + 1) / 8 - 0.0005;
            const v0 = (7 - tileRow) / 8 + 0.0005;
            const v1 = (8 - tileRow) / 8 - 0.0005;

            // Diagonal 1
            list.positions.push(
              wx, y, wz,
              wx + 1, y, wz + 1,
              wx, y + 1, wz,
              
              wx, y + 1, wz,
              wx + 1, y, wz + 1,
              wx + 1, y + 1, wz + 1
            );

            // Diagonal 2
            list.positions.push(
              wx + 1, y, wz,
              wx, y, wz + 1,
              wx + 1, y + 1, wz,
              
              wx + 1, y + 1, wz,
              wx, y, wz + 1,
              wx, y + 1, wz + 1
            );

            const norm1 = [0.707, 0, -0.707];
            const norm2 = [0.707, 0, 0.707];
            list.normals.push(...norm1, ...norm1, ...norm1, ...norm1, ...norm1, ...norm1);
            list.normals.push(...norm2, ...norm2, ...norm2, ...norm2, ...norm2, ...norm2);

            list.uvs.push(
              u0, v0, u1, v0, u0, v1,
              u0, v1, u1, v0, u1, v1,
              
              u0, v0, u1, v0, u0, v1,
              u0, v1, u1, v0, u1, v1
            );
            continue;
          }

          const isTorch = blockId === BLOCK.TORCH;
          if (isTorch) {
            chunkTorches.push({ x: wx, y: y, z: wz, type: 'torch' });
            const list = transData;
            
            // --- Part 1: Wooden Stick ---
            // Use Wood Log Side texture (tile index 5)
            const stickTile = 5;
            const sCol = stickTile % 8;
            const sRow = Math.floor(stickTile / 8);
            const su0 = sCol / 8 + 0.005;
            const su1 = (sCol + 1) / 8 - 0.005;
            const sv0 = (7 - sRow) / 8 + 0.005;
            const sv1 = (8 - sRow) / 8 - 0.005;

            const sx0 = wx + 0.46, sx1 = wx + 0.54;
            const sz0 = wz + 0.46, sz1 = wz + 0.54;
            const sy0 = y, sy1 = y + 0.42;

            const stickFaces = [
              // Up
              { verts: [ [sx0,sy1,sz1], [sx1,sy1,sz1], [sx0,sy1,sz0], [sx1,sy1,sz0] ], norm: [0, 1, 0] },
              // Down
              { verts: [ [sx0,sy0,sz0], [sx1,sy0,sz0], [sx0,sy0,sz1], [sx1,sy0,sz1] ], norm: [0, -1, 0] },
              // Left
              { verts: [ [sx0,sy0,sz0], [sx0,sy0,sz1], [sx0,sy1,sz0], [sx0,sy1,sz1] ], norm: [-1, 0, 0] },
              // Right
              { verts: [ [sx1,sy0,sz1], [sx1,sy0,sz0], [sx1,sy1,sz1], [sx1,sy1,sz0] ], norm: [1, 0, 0] },
              // Back
              { verts: [ [sx1,sy0,sz0], [sx0,sy0,sz0], [sx1,sy1,sz0], [sx0,sy1,sz0] ], norm: [0, 0, -1] },
              // Front
              { verts: [ [sx0,sy0,sz1], [sx1,sy0,sz1], [sx0,sy1,sz1], [sx1,sy1,sz1] ], norm: [0, 0, 1] }
            ];

            for (let tf = 0; tf < stickFaces.length; tf++) {
              const tface = stickFaces[tf];
              const tv = tface.verts;
              list.positions.push(...tv[0], ...tv[1], ...tv[2]);
              list.positions.push(...tv[2], ...tv[1], ...tv[3]);
              for (let i = 0; i < 6; i++) list.normals.push(...tface.norm);
              list.uvs.push(
                su0, sv0, su1, sv0, su0, sv1,
                su0, sv1, su1, sv0, su1, sv1
              );
            }

            // --- Part 2: Burning Flame Top ---
            // Use Torch texture (tile index 26)
            const flameTile = 26;
            const fCol = flameTile % 8;
            const fRow = Math.floor(flameTile / 8);
            
            // Map strictly to the burning flame sprite area inside the tile
            const fu0 = (fCol + 20/64) / 8;
            const fu1 = (fCol + 44/64) / 8;
            const fv0 = (7 - fRow + 48/64) / 8;
            const fv1 = (7 - fRow + 62/64) / 8;

            const fx0 = wx + 0.42, fx1 = wx + 0.58;
            const fz0 = wz + 0.42, fz1 = wz + 0.58;
            const fy0 = y + 0.42, fy1 = y + 0.62;

            const flameFaces = [
              // Up
              { verts: [ [fx0,fy1,fz1], [fx1,fy1,fz1], [fx0,fy1,fz0], [fx1,fy1,fz0] ], norm: [0, 1, 0] },
              // Down
              { verts: [ [fx0,fy0,fz0], [fx1,fy0,fz0], [fx0,fy0,fz1], [fx1,fy0,fz1] ], norm: [0, -1, 0] },
              // Left
              { verts: [ [fx0,fy0,fz0], [fx0,fy0,fz1], [fx0,fy1,fz0], [fx0,fy1,fz1] ], norm: [-1, 0, 0] },
              // Right
              { verts: [ [fx1,fy0,fz1], [fx1,fy0,fz0], [fx1,fy1,fz1], [fx1,fy1,fz0] ], norm: [1, 0, 0] },
              // Back
              { verts: [ [fx1,fy0,fz0], [fx0,fy0,fz0], [fx1,fy1,fz0], [fx0,fy1,fz0] ], norm: [0, 0, -1] },
              // Front
              { verts: [ [fx0,fy0,fz1], [fx1,fy0,fz1], [fx0,fy1,fz1], [fx1,fy1,fz1] ], norm: [0, 0, 1] }
            ];

            for (let tf = 0; tf < flameFaces.length; tf++) {
              const tface = flameFaces[tf];
              const tv = tface.verts;
              list.positions.push(...tv[0], ...tv[1], ...tv[2]);
              list.positions.push(...tv[2], ...tv[1], ...tv[3]);
              for (let i = 0; i < 6; i++) list.normals.push(...tface.norm);
              list.uvs.push(
                fu0, fv0, fu1, fv0, fu0, fv1,
                fu0, fv1, fu1, fv0, fu1, fv1
              );
            }
            continue;
          }

          // --- Helper: Add 3D Textured Box to mesh data ---
          const addBox = (list, x0, y0, z0, x1, y1, z1, tileIndex) => {
            const tCol = tileIndex % 8;
            const tRow = Math.floor(tileIndex / 8);
            const u0 = tCol / 8 + 0.003;
            const u1 = (tCol + 1) / 8 - 0.003;
            const v0 = (7 - tRow) / 8 + 0.003;
            const v1 = (8 - tRow) / 8 - 0.003;

            const boxFaces = [
              // Up
              { verts: [ [x0, y1, z1], [x1, y1, z1], [x0, y1, z0], [x1, y1, z0] ], norm: [0, 1, 0] },
              // Down
              { verts: [ [x0, y0, z0], [x1, y0, z0], [x0, y0, z1], [x1, y0, z1] ], norm: [0, -1, 0] },
              // Left (West)
              { verts: [ [x0, y0, z0], [x0, y0, z1], [x0, y1, z0], [x0, y1, z1] ], norm: [-1, 0, 0] },
              // Right (East)
              { verts: [ [x1, y0, z1], [x1, y0, z0], [x1, y1, z1], [x1, y1, z0] ], norm: [1, 0, 0] },
              // Back (North)
              { verts: [ [x1, y0, z0], [x0, y0, z0], [x1, y1, z0], [x0, y1, z0] ], norm: [0, 0, -1] },
              // Front (South)
              { verts: [ [x0, y0, z1], [x1, y0, z1], [x0, y1, z1], [x1, y1, z1] ], norm: [0, 0, 1] }
            ];

            for (let bf = 0; bf < boxFaces.length; bf++) {
              const face = boxFaces[bf];
              const v = face.verts;
              list.positions.push(...v[0], ...v[1], ...v[2]);
              list.positions.push(...v[2], ...v[1], ...v[3]);
              for (let k = 0; k < 6; k++) list.normals.push(...face.norm);
              list.uvs.push(u0, v0, u1, v0, u0, v1, u0, v1, u1, v0, u1, v1);
              if (list.colors) {
                // Subtle directional furniture shading (bright top, softer underside)
                const shade = face.norm[1] > 0 ? 1.0 : (face.norm[1] < 0 ? 0.72 : 0.90);
                for (let k = 0; k < 6; k++) list.colors.push(shade, shade, shade);
              }
            }
          };

          // --- 1. Custom 3D Model: Realistic Copper Wire ---
          const isCopperWire = blockId === BLOCK.COPPER_WIRE || blockId === BLOCK.REDSTONE_WIRE;
          if (isCopperWire) {
            const list = transData;
            const wireTile = 29; // Copper wire texture

            // Check adjacent neighbor connections
            const nNorth = this.getBlock(wx, y, wz - 1);
            const nSouth = this.getBlock(wx, y, wz + 1);
            const nWest = this.getBlock(wx - 1, y, wz);
            const nEast = this.getBlock(wx + 1, y, wz);

            const isConnectable = (id) => id === BLOCK.COPPER_WIRE || id === BLOCK.REDSTONE_WIRE || id === BLOCK.LEVER || id === BLOCK.BUTTON || id === BLOCK.TNT || id === BLOCK.LANTERN || id === BLOCK.LANTERN_ON || id === BLOCK.GLOW_BLOCK || id === BLOCK.GLOW_BLOCK_ON;

            const connN = isConnectable(nNorth);
            const connS = isConnectable(nSouth);
            const connW = isConnectable(nWest);
            const connE = isConnectable(nEast);

            // Center junction terminal node
            addBox(list, wx + 0.36, y, wz + 0.36, wx + 0.64, y + 0.05, wz + 0.64, wireTile);

            // Connecting wire arms
            if (connN || (!connN && !connS && !connW && !connE)) {
              addBox(list, wx + 0.40, y, wz, wx + 0.60, y + 0.05, wz + 0.36, wireTile);
            }
            if (connS || (!connN && !connS && !connW && !connE)) {
              addBox(list, wx + 0.40, y, wz + 0.64, wx + 0.60, y + 0.05, wz + 1.0, wireTile);
            }
            if (connW) {
              addBox(list, wx, y, wz + 0.40, wx + 0.36, y + 0.05, wz + 0.60, wireTile);
            }
            if (connE) {
              addBox(list, wx + 0.64, y, wz + 0.40, wx + 1.0, y + 0.05, wz + 0.60, wireTile);
            }
            continue;
          }

          // --- 2. Custom 3D Model: Heavy Stone Mount Lever with Wood/Knob Handle ---
          const isLever = blockId === BLOCK.LEVER;
          if (isLever) {
            const list = transData;
            
            // Part A: Heavy Cobblestone Mount Base
            addBox(list, wx + 0.22, y, wz + 0.18, wx + 0.78, y + 0.14, wz + 0.82, 4);

            // Part B: Steel Hinge Bracket
            addBox(list, wx + 0.38, y + 0.14, wz + 0.40, wx + 0.62, y + 0.22, wz + 0.60, 3);

            // Part C: Angled Wood Lever Handle Shaft
            addBox(list, wx + 0.44, y + 0.20, wz + 0.38, wx + 0.56, y + 0.60, wz + 0.66, 5);

            // Part D: Ergonomic Orange Grip Knob Head
            addBox(list, wx + 0.40, y + 0.58, wz + 0.60, wx + 0.60, y + 0.72, wz + 0.76, 20);
            continue;
          }

          // --- 3. Custom 3D Model: Tactile Stone Push Button ---
          const isButton = blockId === BLOCK.BUTTON;
          if (isButton) {
            const list = transData;
            
            // Part A: Mounting Base Plate
            addBox(list, wx + 0.20, y, wz + 0.26, wx + 0.80, y + 0.04, wz + 0.74, 3);

            // Part B: Raised Tactile Push Button Cap
            addBox(list, wx + 0.28, y + 0.04, wz + 0.34, wx + 0.72, y + 0.18, wz + 0.66, 15);
            continue;
          }

          // --- 4. Custom 3D Model: Medieval Slate Metal Lantern with Stepped Cap & Fire Core (Screenshot 1) ---
          const isLantern = blockId === BLOCK.LANTERN || blockId === BLOCK.LANTERN_ON;
          if (isLantern) {
            if (blockId === BLOCK.LANTERN_ON) chunkTorches.push({ x: wx, y: y, z: wz, type: 'lantern' });
            const list = transData;
            const isLit = blockId === BLOCK.LANTERN_ON;
            const coreTile = isLit ? 47 : 46;

            // Base Rim (Dark Slate Frame)
            addBox(list, wx + 0.22, y, wz + 0.22, wx + 0.78, y + 0.08, wz + 0.78, 45);

            // 4 Corner Metal Pillars
            addBox(list, wx + 0.22, y + 0.08, wz + 0.22, wx + 0.32, y + 0.60, wz + 0.32, 45);
            addBox(list, wx + 0.68, y + 0.08, wz + 0.22, wx + 0.78, y + 0.60, wz + 0.32, 45);
            addBox(list, wx + 0.22, y + 0.08, wz + 0.68, wx + 0.32, y + 0.60, wz + 0.78, 45);
            addBox(list, wx + 0.68, y + 0.08, wz + 0.68, wx + 0.78, y + 0.60, wz + 0.78, 45);

            // Inner Radiant Luminous Core
            addBox(list, wx + 0.28, y + 0.08, wz + 0.28, wx + 0.72, y + 0.60, wz + 0.72, coreTile);

            // Stepped Roof Cap (Lower Tier)
            addBox(list, wx + 0.20, y + 0.60, wz + 0.20, wx + 0.80, y + 0.68, wz + 0.80, 45);

            // Stepped Roof Cap (Upper Tier)
            addBox(list, wx + 0.26, y + 0.68, wz + 0.26, wx + 0.74, y + 0.80, wz + 0.74, 45);

            // Top Handle Loop Ring
            addBox(list, wx + 0.38, y + 0.80, wz + 0.44, wx + 0.44, y + 0.94, wz + 0.56, 45);
            addBox(list, wx + 0.56, y + 0.80, wz + 0.44, wx + 0.62, y + 0.94, wz + 0.56, 45);
            addBox(list, wx + 0.38, y + 0.90, wz + 0.44, wx + 0.62, y + 0.96, wz + 0.56, 45);
            continue;
          }

          // --- 5. Custom 3D Model: Elegant Wooden Dining Chair (Solid, completely stationary) ---
          if (blockId === BLOCK.CHAIR) {
            const list = solidData;
            const chairTile = 50;

            // 4 Legs
            addBox(list, wx + 0.14, y, wz + 0.14, wx + 0.24, y + 0.44, wz + 0.24, chairTile);
            addBox(list, wx + 0.76, y, wz + 0.14, wx + 0.86, y + 0.44, wz + 0.24, chairTile);
            addBox(list, wx + 0.14, y, wz + 0.76, wx + 0.24, y + 0.44, wz + 0.86, chairTile);
            addBox(list, wx + 0.76, y, wz + 0.76, wx + 0.86, y + 0.44, wz + 0.86, chairTile);

            // Seat Cushion / Slab
            addBox(list, wx + 0.10, y + 0.44, wz + 0.10, wx + 0.90, y + 0.54, wz + 0.90, chairTile);

            // Backrest Vertical Posts
            addBox(list, wx + 0.14, y + 0.54, wz + 0.14, wx + 0.24, y + 1.00, wz + 0.22, chairTile);
            addBox(list, wx + 0.76, y + 0.54, wz + 0.14, wx + 0.86, y + 1.00, wz + 0.22, chairTile);

            // Backrest Ergonomic Crossbar Slat
            addBox(list, wx + 0.22, y + 0.76, wz + 0.15, wx + 0.78, y + 0.96, wz + 0.21, chairTile);
            continue;
          }

          // --- 6. Custom 3D Model: Polished Dining Table (Solid, completely stationary) ---
          if (blockId === BLOCK.TABLE) {
            const list = solidData;
            const tableTile = 51;

            // 4 Sturdy Corner Legs
            addBox(list, wx + 0.08, y, wz + 0.08, wx + 0.20, y + 0.84, wz + 0.20, tableTile);
            addBox(list, wx + 0.80, y, wz + 0.08, wx + 0.92, y + 0.84, wz + 0.20, tableTile);
            addBox(list, wx + 0.08, y, wz + 0.80, wx + 0.20, y + 0.84, wz + 0.92, tableTile);
            addBox(list, wx + 0.80, y, wz + 0.80, wx + 0.92, y + 0.84, wz + 0.92, tableTile);

            // Broad Smooth Tabletop Surface
            addBox(list, wx, y + 0.84, wz, wx + 1.0, y + 0.98, wz + 1.0, tableTile);
            continue;
          }

          // --- 7. Slime Block Inner Jelly Core ---
          if (blockId === BLOCK.SLIME_BLOCK) {
            // Render inner darker green bouncy core cube inside translucent shell
            addBox(transData, wx + 0.22, y + 0.22, wz + 0.22, wx + 0.78, y + 0.78, wz + 0.78, 49);
          }

          // Register lit Glow Blocks for dynamic cyan point lighting
          if (blockId === BLOCK.GLOW_BLOCK_ON) {
            chunkTorches.push({ x: wx, y: y, z: wz, type: 'glow' });
          }

          // --- 8. Custom 3D Model: Park / Garden Bench (Solid, completely stationary) ---
          if (blockId === BLOCK.BENCH) {
            const list = solidData;
            const woodTile = 50;
            const ironTile = 45; // Dark slate / iron metal frame

            // 4 Dark Metal Corner Legs
            addBox(list, wx + 0.08, y, wz + 0.16, wx + 0.18, y + 0.44, wz + 0.26, ironTile);
            addBox(list, wx + 0.82, y, wz + 0.16, wx + 0.92, y + 0.44, wz + 0.26, ironTile);
            addBox(list, wx + 0.08, y, wz + 0.74, wx + 0.18, y + 0.44, wz + 0.84, ironTile);
            addBox(list, wx + 0.82, y, wz + 0.74, wx + 0.92, y + 0.44, wz + 0.84, ironTile);

            // Wide Wooden Slatted Seat (Spans the bench for 2+ persons)
            addBox(list, wx + 0.04, y + 0.44, wz + 0.18, wx + 0.96, y + 0.52, wz + 0.38, woodTile);
            addBox(list, wx + 0.04, y + 0.44, wz + 0.42, wx + 0.96, y + 0.52, wz + 0.62, woodTile);
            addBox(list, wx + 0.04, y + 0.44, wz + 0.66, wx + 0.96, y + 0.52, wz + 0.84, woodTile);

            // Backrest Vertical Support Posts
            addBox(list, wx + 0.08, y + 0.52, wz + 0.16, wx + 0.18, y + 0.96, wz + 0.24, ironTile);
            addBox(list, wx + 0.82, y + 0.52, wz + 0.16, wx + 0.92, y + 0.96, wz + 0.24, ironTile);
            addBox(list, wx + 0.45, y + 0.52, wz + 0.16, wx + 0.55, y + 0.96, wz + 0.24, ironTile);

            // Backrest Horizontal Wood Slats
            addBox(list, wx + 0.02, y + 0.58, wz + 0.17, wx + 0.98, y + 0.72, wz + 0.23, woodTile);
            addBox(list, wx + 0.02, y + 0.78, wz + 0.17, wx + 0.98, y + 0.92, wz + 0.23, woodTile);

            // Left & Right Armrests
            addBox(list, wx + 0.06, y + 0.52, wz + 0.24, wx + 0.14, y + 0.66, wz + 0.80, woodTile);
            addBox(list, wx + 0.86, y + 0.52, wz + 0.24, wx + 0.94, y + 0.66, wz + 0.80, woodTile);
            continue;
          }

          // Check all 6 faces
          for (let f = 0; f < faces.length; f++) {
            const face = faces[f];
            const nx = wx + face.dir[0];
            const ny = y + face.dir[1];
            const nz = wz + face.dir[2];

            const neighborId = this.getBlock(nx, ny, nz);
            const neighborDef = BLOCK_DEFS[neighborId];

            // Render face if neighbor is transparent (Air, Water, Glass)
            // Water doesn't render faces against other water blocks to avoid interior water walls!
            let shouldRender = false;
            if (neighborId === BLOCK.AIR) {
              shouldRender = true;
            } else if (neighborDef.transparent || neighborDef.isCustomMesh) {
              if (isLiquid && neighborId === BLOCK.WATER) {
                shouldRender = false; // Skip water adjacent to water
              } else if (blockId === neighborId && !neighborDef.isCustomMesh) {
                shouldRender = false; // Skip adjacent identical transparent blocks (e.g. interior glass walls)
              } else {
                shouldRender = true;
              }
            }

            if (shouldRender) {
              // Pick target buffer list
              let list = solidData;
              if (isLiquid) list = waterData;
              else if (blockId === BLOCK.LEAVES || blockId === BLOCK.CHERRY_LEAVES || blockId === BLOCK.PINE_LEAVES || blockId === BLOCK.JUNGLE_LEAVES) list = foliageData;
              else if (isTransparent) list = transData;

              // Append vertex positions
              const v = face.verts;
              // Map corners to world coordinates
              const g0 = [wx + v[0][0], ny === y + 1 && isLiquid ? y + 0.88 : y + v[0][1], wz + v[0][2]];
              const g1 = [wx + v[1][0], ny === y + 1 && isLiquid ? y + 0.88 : y + v[1][1], wz + v[1][2]];
              const g2 = [wx + v[2][0], ny === y + 1 && isLiquid ? y + 0.88 : y + v[2][1], wz + v[2][2]];
              const g3 = [wx + v[3][0], ny === y + 1 && isLiquid ? y + 0.88 : y + v[3][1], wz + v[3][2]];

              // Determine UVs in Texture Atlas
              let tileIndex = def[face.uvRow] !== undefined ? def[face.uvRow] : def.top;
              const tileCol = tileIndex % 8;
              const tileRow = Math.floor(tileIndex / 8);
              const u0 = tileCol / 8 + 0.0005;
              const u1 = (tileCol + 1) / 8 - 0.0005;
              const v0 = (7 - tileRow) / 8 + 0.0005;
              const v1 = (8 - tileRow) / 8 - 0.0005;

              if (this.voxelShape === 'beveled' && !isLiquid && !def.isCustomMesh) {
                // Beveled 3D Relief Mesh with NO GAPS:
                // Outer corners g0..g3 stay flush at boundary. Inset inner plateau i0..i3 creates chamfer slopes
                const fc = [
                  (g0[0] + g1[0] + g2[0] + g3[0]) * 0.25,
                  (g0[1] + g1[1] + g2[1] + g3[1]) * 0.25,
                  (g0[2] + g1[2] + g2[2] + g3[2]) * 0.25
                ];

                const inset = (c) => [
                  c[0] + (fc[0] - c[0]) * 0.14 + face.norm[0] * 0.02,
                  c[1] + (fc[1] - c[1]) * 0.14 + face.norm[1] * 0.02,
                  c[2] + (fc[2] - c[2]) * 0.14 + face.norm[2] * 0.02
                ];

                const i0 = inset(g0);
                const i1 = inset(g1);
                const i2 = inset(g2);
                const i3 = inset(g3);

                // Central plateau quad (Tri 1: i0, i1, i2; Tri 2: i2, i1, i3)
                list.positions.push(...i0, ...i1, ...i2, ...i2, ...i1, ...i3);
                for (let k = 0; k < 6; k++) list.normals.push(...face.norm);
                list.uvs.push(
                  u0, v0,  u1, v0,  u0, v1,
                  u0, v1,  u1, v0,  u1, v1
                );
                if (list.colors) {
                  for (let k = 0; k < 6; k++) list.colors.push(1.0, 1.0, 1.0);
                }

                // 4 Chamfer Bevel Skirt Slopes (connecting outer flush border g0..g3 to inner i0..i3)
                const addChamfer = (p0, p1, p2, p3, uvA, uvB, uvC, uvD) => {
                  const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
                  const vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
                  const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
                  const nlen = Math.hypot(nx, ny, nz) || 1;
                  const snorm = [nx / nlen, ny / nlen, nz / nlen];

                  list.positions.push(...p0, ...p1, ...p2, ...p2, ...p1, ...p3);
                  for (let k = 0; k < 6; k++) list.normals.push(...snorm);
                  list.uvs.push(
                    uvA[0], uvA[1],  uvB[0], uvB[1],  uvC[0], uvC[1],
                    uvC[0], uvC[1],  uvB[0], uvB[1],  uvD[0], uvD[1]
                  );
                  if (list.colors) {
                    for (let k = 0; k < 6; k++) list.colors.push(0.88, 0.88, 0.88);
                  }
                };

                addChamfer(g0, g1, i0, i1, [u0, v0], [u1, v0], [u0, v0], [u1, v0]);
                addChamfer(g1, g3, i1, i3, [u1, v0], [u1, v1], [u1, v0], [u1, v1]);
                addChamfer(g3, g2, i3, i2, [u1, v1], [u0, v1], [u1, v1], [u0, v1]);
                addChamfer(g2, g0, i2, i0, [u0, v1], [u0, v0], [u0, v1], [u0, v0]);

              } else {
                // Continuous seamless grid displacement (Watertight, NO gaps!)
                const c0 = this.getCornerPosition(g0[0], g0[1], g0[2], isLiquid);
                const c1 = this.getCornerPosition(g1[0], g1[1], g1[2], isLiquid);
                const c2 = this.getCornerPosition(g2[0], g2[1], g2[2], isLiquid);
                const c3 = this.getCornerPosition(g3[0], g3[1], g3[2], isLiquid);

                // Compute smooth Ambient Occlusion per corner on opaque solid blocks!
                let ao0 = 1, ao1 = 1, ao2 = 1, ao3 = 1;
                let flipDiag = false;
                if (list.colors) {
                  const sideTint = face.norm[1] > 0 ? 1.0 : (face.norm[1] < 0 ? 0.68 : (face.norm[0] !== 0 ? 0.92 : 0.86));
                  ao0 = computeCornerAO(wx, y, wz, face.norm, v[0][0], v[0][1], v[0][2]) * sideTint;
                  ao1 = computeCornerAO(wx, y, wz, face.norm, v[1][0], v[1][1], v[1][2]) * sideTint;
                  ao2 = computeCornerAO(wx, y, wz, face.norm, v[2][0], v[2][1], v[2][2]) * sideTint;
                  ao3 = computeCornerAO(wx, y, wz, face.norm, v[3][0], v[3][1], v[3][2]) * sideTint;
                  // Anisotropy fix: flip quad diagonal so AO interpolation is always symmetric
                  flipDiag = (ao0 + ao3) < (ao1 + ao2);
                }

                if (flipDiag) {
                  list.positions.push(...c0, ...c1, ...c3, ...c0, ...c3, ...c2);
                } else {
                  list.positions.push(...c0, ...c1, ...c2, ...c2, ...c1, ...c3);
                }

                if (list.colors) {
                  if (flipDiag) {
                    list.colors.push(
                      ao0, ao0, ao0,  ao1, ao1, ao1,  ao3, ao3, ao3,
                      ao0, ao0, ao0,  ao3, ao3, ao3,  ao2, ao2, ao2
                    );
                  } else {
                    list.colors.push(
                      ao0, ao0, ao0,  ao1, ao1, ao1,  ao2, ao2, ao2,
                      ao2, ao2, ao2,  ao1, ao1, ao1,  ao3, ao3, ao3
                    );
                  }
                }

                if (this.voxelShape === 'mesh' && !isLiquid && !def.isCustomMesh) {
                  // Faceted polygon normals for Tri 1 and Tri 2
                  const calcNorm = (pA, pB, pC) => {
                    const uX = pB[0] - pA[0], uY = pB[1] - pA[1], uZ = pB[2] - pA[2];
                    const vX = pC[0] - pA[0], vY = pC[1] - pA[1], vZ = pC[2] - pA[2];
                    const cX = uY * vZ - uZ * vY, cY = uZ * vX - uX * vZ, cZ = uX * vY - uY * vX;
                    const len = Math.hypot(cX, cY, cZ) || 1;
                    return [cX / len, cY / len, cZ / len];
                  };
                  const norm1 = flipDiag ? calcNorm(c0, c1, c3) : calcNorm(c0, c1, c2);
                  const norm2 = flipDiag ? calcNorm(c0, c3, c2) : calcNorm(c2, c1, c3);
                  list.normals.push(...norm1, ...norm1, ...norm1, ...norm2, ...norm2, ...norm2);
                } else if (this.voxelShape === 'circular' && !isLiquid && !def.isCustomMesh) {
                  // Smooth spherical curvature normals based on displacement
                  const getSmoothNorm = (c, origG) => {
                    const dX = c[0] - origG[0];
                    const dY = c[1] - origG[1];
                    const dZ = c[2] - origG[2];
                    if (Math.abs(dX) + Math.abs(dY) + Math.abs(dZ) > 0.01) {
                      const len = Math.hypot(dX, dY, dZ) || 1;
                      return [
                        face.norm[0] * 0.5 + (dX / len) * 0.5,
                        face.norm[1] * 0.5 + (dY / len) * 0.5,
                        face.norm[2] * 0.5 + (dZ / len) * 0.5
                      ];
                    }
                    return face.norm;
                  };
                  const sn0 = getSmoothNorm(c0, g0);
                  const sn1 = getSmoothNorm(c1, g1);
                  const sn2 = getSmoothNorm(c2, g2);
                  const sn3 = getSmoothNorm(c3, g3);
                  if (flipDiag) {
                    list.normals.push(...sn0, ...sn1, ...sn3, ...sn0, ...sn3, ...sn2);
                  } else {
                    list.normals.push(...sn0, ...sn1, ...sn2, ...sn2, ...sn1, ...sn3);
                  }
                } else {
                  for (let i = 0; i < 6; i++) {
                    list.normals.push(...face.norm);
                  }
                }

                if (flipDiag) {
                  list.uvs.push(
                    u0, v0,  u1, v0,  u1, v1,
                    u0, v0,  u1, v1,  u0, v1
                  );
                } else {
                  list.uvs.push(
                    u0, v0,  u1, v0,  u0, v1,
                    u0, v1,  u1, v0,  u1, v1
                  );
                }
              }
            }
          }
        }
      }
    }

    // Build the combined meshes for the chunk
    const chunkGroup = new THREE.Group();
    chunkGroup.position.set(0, 0, 0);

    const makeMesh = (data, mat, cast, receive) => {
      if (data.positions.length === 0) return null;
      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.Float32BufferAttribute(data.positions, 3));
      geom.setAttribute('normal', new THREE.Float32BufferAttribute(data.normals, 3));
      geom.setAttribute('uv', new THREE.Float32BufferAttribute(data.uvs, 2));
      if (data.colors && data.colors.length > 0) {
        geom.setAttribute('color', new THREE.Float32BufferAttribute(data.colors, 3));
      }
      geom.computeBoundingSphere();
      
      const mesh = new THREE.Mesh(geom, mat);
      mesh.castShadow = cast;
      mesh.receiveShadow = receive;
      return mesh;
    };

    const solidMesh = makeMesh(solidData, this.material, true, true);
    if (solidMesh) chunkGroup.add(solidMesh);

    const transMesh = makeMesh(transData, this.transparentMaterial, true, true);
    if (transMesh) chunkGroup.add(transMesh);

    const foliageMesh = makeMesh(foliageData, this.foliageMaterial, true, true);
    if (foliageMesh) chunkGroup.add(foliageMesh);

    const waterMesh = makeMesh(waterData, this.waterMaterial, false, true);
    if (waterMesh) chunkGroup.add(waterMesh);

    if (chunkGroup.children.length > 0) {
      this.engine.scene.add(chunkGroup);
      this.chunkMeshes.set(chunkKey, chunkGroup);
    }

    if (chunkTorches.length > 0) {
      this.loadedTorches.set(chunkKey, chunkTorches);
    } else {
      this.loadedTorches.delete(chunkKey);
    }
  }

  // Generates terrain chunks dynamically around where player is standing
  generateAroundPlayer() {
    const px = this.engine.player ? this.engine.player.position.x : 0;
    const pz = this.engine.player ? this.engine.player.position.z : 0;

    const pcx = Math.floor(px / this.chunkSize);
    const pcz = Math.floor(pz / this.chunkSize);

    // 1. Generate chunk grid data & decorations first (+2 padding so structures up to 2 chunks wide decorate fully before mesh building)
    const pad = this.renderDistance + 2;
    for (let x = -pad; x <= pad; x++) {
      for (let z = -pad; z <= pad; z++) {
        const cx = pcx + x;
        const cz = pcz + z;
        this.generateChunkData(cx, cz);
      }
    }

    // 2. Build or rebuild meshes after all local block structures are placed
    for (let x = -this.renderDistance; x <= this.renderDistance; x++) {
      for (let z = -this.renderDistance; z <= this.renderDistance; z++) {
        const cx = pcx + x;
        const cz = pcz + z;
        const chunkKey = `${cx},${cz}`;
        if (!this.chunkMeshes.has(chunkKey) || this.dirtyChunks.has(chunkKey)) {
          this.generateChunkMesh(cx, cz);
        }
      }
    }

    this.dirtyChunks.clear();
  }

  // Dynamic chunk loading & cleanup (deterministic on chunk-border crossing — zero random stutter!)
  update(delta) {
    if (!this.engine.player) return;

    const px = this.engine.player.position.x;
    const pz = this.engine.player.position.z;
    const pcx = Math.floor(px / this.chunkSize);
    const pcz = Math.floor(pz / this.chunkSize);
    const currentKey = `${pcx},${pcz},${this.renderDistance}`;

    if (this._lastPlayerChunkKey !== currentKey || this.dirtyChunks.size > 0) {
      this._lastPlayerChunkKey = currentKey;
      this.generateAroundPlayer();
      this.unloadDistantChunks(pcx, pcz);
    }

    // Update block physics events
    this.updateVoxelPhysics();
  }

  unloadDistantChunks(pcx, pcz) {
    // Collect keys to delete
    for (const [key, mesh] of this.chunkMeshes.entries()) {
      const [cx, cz] = key.split(',').map(Number);
      if (Math.abs(cx - pcx) > this.renderDistance + 1 || Math.abs(cz - pcz) > this.renderDistance + 1) {
        this.engine.scene.remove(mesh);
        // Dispose geometries
        mesh.traverse(child => {
          if (child.geometry) child.geometry.dispose();
        });
        this.chunkMeshes.delete(key);
        this.loadedTorches.delete(key);
      }
    }
  }

  // Simple cell-by-cell water flow simulation & sand gravity updates
  updateVoxelPhysics() {
    // 1. Falling blocks (Sand)
    if (this.fallingBlocks.length > 0 && Math.random() < 0.15) {
      const active = [...this.fallingBlocks];
      this.fallingBlocks = [];

      active.forEach(fb => {
        const bid = this.getBlock(fb.x, fb.y, fb.z);
        if (BLOCK_DEFS[bid]?.gravity) {
          const belowId = this.getBlock(fb.x, fb.y - 1, fb.z);
          if (belowId === BLOCK.AIR || belowId === BLOCK.WATER) {
            // Block falls!
            this.setBlock(fb.x, fb.y, fb.z, BLOCK.AIR, true);
            this.setBlock(fb.x, fb.y - 1, fb.z, bid, true);
            
            // Queue below and surrounding updates
            this.checkBlockStability(fb.x, fb.y - 1, fb.z);
            this.checkBlockStability(fb.x, fb.y + 1, fb.z);
          }
        }
      });
    }

    // 2. Bounded Liquid Flow (Water spreads up to 4 blocks from source — never floods infinitely!)
    if (this.flowingWater.length > 0 && Math.random() < 0.25) {
      const active = [...this.flowingWater];
      this.flowingWater = [];
      const MAX_WATER_SPREAD = 4;

      active.forEach(water => {
        const bid = this.getBlock(water.x, water.y, water.z);
        if (bid !== BLOCK.WATER) return;

        const wKey = `${water.x},${water.y},${water.z}`;
        const level = water.level !== undefined ? water.level : (this.waterFlowLevels.get(wKey) ?? 0);

        // Check downwards first (falling water resets level slightly to form waterfalls)
        const belowId = this.getBlock(water.x, water.y - 1, water.z);
        if (belowId === BLOCK.AIR && water.y > 1) {
          const bKey = `${water.x},${water.y - 1},${water.z}`;
          this.waterFlowLevels.set(bKey, Math.min(level, 1));
          this.setBlock(water.x, water.y - 1, water.z, BLOCK.WATER, true);
          this.flowingWater.push({ x: water.x, y: water.y - 1, z: water.z, level: Math.min(level, 1) });
        } else if (belowId !== BLOCK.WATER && level < MAX_WATER_SPREAD) {
          const nextLevel = level + 1;
          const sides = [[1, 0], [-1, 0], [0, 1], [0, -1]];
          sides.forEach(dir => {
            const nx = water.x + dir[0];
            const nz = water.z + dir[1];
            const nKey = `${nx},${water.y},${nz}`;
            if (this.getBlock(nx, water.y, nz) === BLOCK.AIR && !this.waterFlowLevels.has(nKey)) {
              this.waterFlowLevels.set(nKey, nextLevel);
              this.setBlock(nx, water.y, nz, BLOCK.WATER, true);
              if (nextLevel < MAX_WATER_SPREAD) {
                this.flowingWater.push({ x: nx, y: water.y, z: nz, level: nextLevel });
              }
            }
          });
        }
      });
    }
  }
}
