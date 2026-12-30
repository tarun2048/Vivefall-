import { BLOCK } from './world.js?v=8';

export class Structures {
  constructor(engine) {
    this.engine = engine;
  }

  // Generates trees and villages inside a newly created chunk
  generateDecorations(cx, cz) {
    const world = this.engine.world;
    const chunkSize = world.chunkSize;
    const chunkHeight = world.chunkHeight;

    const baseWX = cx * chunkSize;
    const baseWZ = cz * chunkSize;

    // Check if this chunk is designated as a village center
    // We place villages in plains biomes on a grid
    const centerWX = baseWX + Math.floor(chunkSize / 2);
    const centerWZ = baseWZ + Math.floor(chunkSize / 2);
    const biome = world.getBiome(centerWX, centerWZ);

    // Check if Dark Castle needs to be auto-generated in new chunk
    if (this.engine.darkCastleReady && !this.engine.darkCastleSpawned && (Math.abs(cx) >= 3 || Math.abs(cz) >= 3)) {
      this.engine.darkCastleSpawned = true;
      const groundY = world.getTerrainHeight(centerWX, centerWZ);
      this.generateDarkCastle(centerWX, groundY, centerWZ);
      this.engine.darkCastleCoords = { x: centerWX, y: groundY, z: centerWZ };
      return;
    }

    const isVillageChunk = (cx === 1 && cz === 0) || ((Math.abs(cx) % 12 === 0) && (Math.abs(cz) % 12 === 0) && (cx !== 0 || cz !== 0));

    const validVillageBiomes = ['plains', 'snow', 'forest', 'floral', 'cherry_blossom', 'jungle', 'desert'];
    if (isVillageChunk && validVillageBiomes.includes(biome)) {
      this.generateVillage(centerWX, centerWZ);
      return; // Skip standard tree spawning inside village area
    }

    // Standard decorations: Trees & Cacti
    const noise = this.engine.noise;
    
    // Seeded random for the chunk (strictly positive values)
    let seedVal = Math.abs(Math.sin(cx * 12.9898 + cz * 78.233) * 43758.5453);
    const chunkRandom = () => {
      seedVal = (seedVal * 9301 + 49297) % 233280;
      return Math.abs(seedVal) / 233280;
    };

    for (let lx = 1; lx < chunkSize - 1; lx++) {
      for (let lz = 1; lz < chunkSize - 1; lz++) {
        const wx = baseWX + lx;
        const wz = baseWZ + lz;

        const groundY = world.getTerrainHeight(wx, wz);
        const cellBiome = world.getBiome(wx, wz);
        
        // Ensure coordinate is within height limits
        if (groundY <= 0 || groundY >= chunkHeight - 8) continue;

        // Skip decorations directly at the player spawn point
        if (Math.abs(wx) < 6 && Math.abs(wz) < 6) continue;

        if (cellBiome === 'forest') {
          // Forest has medium density of trees (0.6% chance per column)
          if (chunkRandom() < 0.006) {
            this.generateTree(wx, groundY + 1, wz, chunkRandom);
          }
        } else if (cellBiome === 'snow') {
          // Snow has pine trees (0.8% chance) and ice spikes (0.2% chance)
          const rand = chunkRandom();
          if (rand < 0.008) {
            this.generatePineTree(wx, groundY + 1, wz, chunkRandom);
          } else if (rand < 0.010) {
            this.generateIceSpike(wx, groundY + 1, wz, chunkRandom);
          }
        } else if (cellBiome === 'mountains') {
          // Mountains have pine trees on lower ledges (0.4% chance)
          if (groundY < 44 && chunkRandom() < 0.004) {
            this.generatePineTree(wx, groundY + 1, wz, chunkRandom);
          }
        } else if (cellBiome === 'jungle') {
          // Jungle has high density giant jungle trees (1.5% chance)
          if (chunkRandom() < 0.015) {
            this.generateJungleTree(wx, groundY + 1, wz, chunkRandom);
          }
        } else if (cellBiome === 'plains') {
          // Plains has very low tree density (0.05% chance)
          if (chunkRandom() < 0.0005) {
            this.generateTree(wx, groundY + 1, wz, chunkRandom);
          }
        } else if (cellBiome === 'desert') {
          // Desert has cacti (0.15% chance)
          if (chunkRandom() < 0.0015) {
            this.generateCactus(wx, groundY + 1, wz, chunkRandom);
          }
        } else if (cellBiome === 'cherry_blossom') {
          // Cherry Blossom has cherry trees (1% chance) and pink petals (5% chance)
          const rand = chunkRandom();
          if (rand < 0.01) {
            this.generateCherryTree(wx, groundY + 1, wz, chunkRandom);
          } else if (rand < 0.06) {
            this.placeRawBlock(wx, groundY + 1, wz, BLOCK.FLOWER_PINK);
          }
        } else if (cellBiome === 'floral') {
          // Floral biome has dense flowers (8% chance) and occasional standard tree (0.1% chance)
          const rand = chunkRandom();
          if (rand < 0.001) {
            this.generateTree(wx, groundY + 1, wz, chunkRandom);
          } else if (rand < 0.081) {
            const flowerChoice = Math.floor(chunkRandom() * 4);
            const flowerBlock = [BLOCK.FLOWER_RED, BLOCK.FLOWER_YELLOW, BLOCK.FLOWER_BLUE, BLOCK.FLOWER_PINK][flowerChoice];
            this.placeRawBlock(wx, groundY + 1, wz, flowerBlock);
          }
        }
      }
    }
  }

  // Helper to place a block safely (overwriting terrain/foliage) without rendering updates
  placeRawBlock(x, y, z, blockId, force = false) {
    const world = this.engine.world;
    const cx = Math.floor(x / world.chunkSize);
    const cz = Math.floor(z / world.chunkSize);
    const chunk = world.ensureChunkExists(cx, cz);

    const lx = ((x % world.chunkSize) + world.chunkSize) % world.chunkSize;
    const lz = ((z % world.chunkSize) + world.chunkSize) % world.chunkSize;
    
    if (y < 0 || y >= world.chunkHeight) return;
    const index = (lx * world.chunkSize + lz) * world.chunkHeight + y;
    
    const current = chunk[index];
    if (force || current === BLOCK.AIR || current === BLOCK.WATER || 
        current === BLOCK.GRASS || current === BLOCK.DIRT || 
        current === BLOCK.SAND || current === BLOCK.LEAVES ||
        current === BLOCK.SNOW_GRASS || current === BLOCK.SNOW ||
        current === BLOCK.ICE || current === BLOCK.MOSSY_COBBLE ||
        current === BLOCK.PINE_LEAVES || current === BLOCK.JUNGLE_LEAVES) {
      if (current !== blockId) {
        chunk[index] = blockId;
        if (world.dirtyChunks) {
          world.dirtyChunks.add(`${cx},${cz}`);
          if (lx === 0) world.dirtyChunks.add(`${cx - 1},${cz}`);
          if (lx === world.chunkSize - 1) world.dirtyChunks.add(`${cx + 1},${cz}`);
          if (lz === 0) world.dirtyChunks.add(`${cx},${cz - 1}`);
          if (lz === world.chunkSize - 1) world.dirtyChunks.add(`${cx},${cz + 1}`);
        }
      }
    }
  }

  // Generates a classical oak tree
  generateTree(x, y, z, randFunc) {
    const height = 4 + Math.floor(randFunc() * 3); // 4 to 6 logs high
    
    // Trunk
    for (let h = 0; h < height; h++) {
      this.placeRawBlock(x, y + h, z, BLOCK.WOOD);
    }

    // Leaves Crown
    const leafYStart = y + height - 2;
    for (let ly = leafYStart; ly <= y + height + 1; ly++) {
      const radius = ly === y + height + 1 ? 1 : (ly === y + height ? 1.5 : 2);
      const isTop = ly === y + height + 1;

      for (let lx = -2; lx <= 2; lx++) {
        for (let lz = -2; lz <= 2; lz++) {
          const dist = Math.abs(lx) + Math.abs(lz);
          
          if (isTop && dist > 1) continue;
          if (dist > radius) continue;
          if (lx === 0 && lz === 0 && ly < y + height) continue; // Skip wood trunk intersection

          this.placeRawBlock(x + lx, ly, z + lz, BLOCK.LEAVES);
        }
      }
    }
  }

  // Generates a cherry tree with cherry logs and pink leaves
  generateCherryTree(x, y, z, randFunc) {
    const height = 5 + Math.floor(randFunc() * 3); // 5 to 7 logs high (slightly taller)
    
    // Trunk
    for (let h = 0; h < height; h++) {
      this.placeRawBlock(x, y + h, z, BLOCK.CHERRY_WOOD);
    }

    // Leaves Crown
    const leafYStart = y + height - 3;
    for (let ly = leafYStart; ly <= y + height + 2; ly++) {
      const isTop = ly === y + height + 2;
      const isUpper = ly === y + height + 1;
      const radius = isTop ? 1 : (isUpper ? 2 : 3);

      for (let lx = -3; lx <= 3; lx++) {
        for (let lz = -3; lz <= 3; lz++) {
          const dist = Math.abs(lx) + Math.abs(lz);
          
          if (dist > radius) continue;
          if (lx === 0 && lz === 0 && ly < y + height) continue; // Skip trunk

          this.placeRawBlock(x + lx, ly, z + lz, BLOCK.CHERRY_LEAVES);
        }
      }
    }
  }

  // Generates an authentic Minecraft-style Spruce / Pine Tree with snow caps
  generatePineTree(x, y, z, randFunc) {
    const trunkHeight = 6 + Math.floor(randFunc() * 3); // 6 to 8 blocks trunk
    
    // 1. Trunk (only up to trunkHeight, enclosed by leaves at top)
    for (let h = 0; h < trunkHeight; h++) {
      this.placeRawBlock(x, y + h, z, BLOCK.PINE_WOOD);
    }

    // 2. Top-most leaves single cap & snow cap
    const topY = y + trunkHeight;
    this.placeRawBlock(x, topY, z, BLOCK.PINE_LEAVES);
    this.placeRawBlock(x, topY + 1, z, BLOCK.SNOW);

    // 3. Tier 1 (near top): 3x3 cross leaves
    const t1Y = topY - 1;
    this.placeRawBlock(x + 1, t1Y, z, BLOCK.PINE_LEAVES);
    this.placeRawBlock(x - 1, t1Y, z, BLOCK.PINE_LEAVES);
    this.placeRawBlock(x, t1Y, z + 1, BLOCK.PINE_LEAVES);
    this.placeRawBlock(x, t1Y, z - 1, BLOCK.PINE_LEAVES);

    // 4. Tier 2: 3x3 full square leaves with snow caps
    const t2Y = topY - 2;
    for (let lx = -1; lx <= 1; lx++) {
      for (let lz = -1; lz <= 1; lz++) {
        if (lx === 0 && lz === 0) continue;
        this.placeRawBlock(x + lx, t2Y, z + lz, BLOCK.PINE_LEAVES);
        this.placeRawBlock(x + lx, t2Y + 1, z + lz, BLOCK.SNOW);
      }
    }

    // 5. Tier 3: 5x5 diamond leaves with snow caps
    const t3Y = topY - 4;
    for (let lx = -2; lx <= 2; lx++) {
      for (let lz = -2; lz <= 2; lz++) {
        const dist = Math.abs(lx) + Math.abs(lz);
        if (dist > 3) continue;
        if (lx === 0 && lz === 0) continue;
        this.placeRawBlock(x + lx, t3Y, z + lz, BLOCK.PINE_LEAVES);
        this.placeRawBlock(x + lx, t3Y + 1, z + lz, BLOCK.SNOW);
      }
    }

    // 6. Tier 4 for tall trees: 5x5 rounded leaves
    if (trunkHeight >= 7) {
      const t4Y = topY - 5;
      for (let lx = -2; lx <= 2; lx++) {
        for (let lz = -2; lz <= 2; lz++) {
          if (Math.abs(lx) === 2 && Math.abs(lz) === 2) continue;
          if (lx === 0 && lz === 0) continue;
          this.placeRawBlock(x + lx, t4Y, z + lz, BLOCK.PINE_LEAVES);
        }
      }
    }
  }

  // Generates a massive 12-16 block tall Jungle Tree with wide canopy
  generateJungleTree(x, y, z, randFunc) {
    const height = 12 + Math.floor(randFunc() * 5); // 12 to 16 logs high
    
    // Trunk
    for (let h = 0; h < height; h++) {
      this.placeRawBlock(x, y + h, z, BLOCK.JUNGLE_WOOD);
    }

    // Massive Canopy at top
    const topY = y + height - 1;
    for (let ly = topY - 2; ly <= topY + 2; ly++) {
      const radius = (ly === topY + 2) ? 1 : ((ly === topY + 1) ? 3 : 4);
      for (let lx = -radius; lx <= radius; lx++) {
        for (let lz = -radius; lz <= radius; lz++) {
          if (Math.abs(lx) + Math.abs(lz) > radius + 1) continue;
          if (lx === 0 && lz === 0 && ly < y + height) continue;
          this.placeRawBlock(x + lx, ly, z + lz, BLOCK.JUNGLE_LEAVES);
        }
      }
    }
  }

  // Generates an Ice Spike structure in frozen tundra
  generateIceSpike(x, y, z, randFunc) {
    const height = 5 + Math.floor(randFunc() * 5); // 5 to 9 blocks high
    for (let h = 0; h < height; h++) {
      const radius = Math.max(0, 2 - Math.floor(h / 3));
      for (let lx = -radius; lx <= radius; lx++) {
        for (let lz = -radius; lz <= radius; lz++) {
          if (Math.abs(lx) + Math.abs(lz) > radius + 1) continue;
          this.placeRawBlock(x + lx, y + h, z + lz, BLOCK.ICE);
        }
      }
    }
  }

  // Generates a Desert Cactus (cacti stack)
  generateCactus(x, y, z, randFunc) {
    const height = 2 + Math.floor(randFunc() * 2); // 2 to 3 blocks high
    for (let h = 0; h < height; h++) {
      // Use leaves as cactus representation for simplicity, but we can paint a custom color
      this.placeRawBlock(x, y + h, z, BLOCK.LEAVES);
    }
  }

  generatePathBlock(x, z, groundY) {
    // Place cobblestone at ground level
    this.placeRawBlock(x, groundY, z, BLOCK.COBBLESTONE);
    // Clear air above (3 blocks high)
    this.placeRawBlock(x, groundY + 1, z, BLOCK.AIR);
    this.placeRawBlock(x, groundY + 2, z, BLOCK.AIR);
    this.placeRawBlock(x, groundY + 3, z, BLOCK.AIR);
  }

  // Biome-aware architectural material palette
  getVillagePalette(biome) {
    if (biome === 'snow') {
      return {
        log: BLOCK.PINE_WOOD, planks: BLOCK.PLANKS, stone: BLOCK.COBBLESTONE,
        accent: BLOCK.SNOW, path: BLOCK.COBBLESTONE, curb: BLOCK.MOSSY_COBBLE,
        awningA: BLOCK.PINE_LEAVES, awningB: BLOCK.SNOW, flower: BLOCK.FLOWER_BLUE
      };
    }
    if (biome === 'cherry_blossom') {
      return {
        log: BLOCK.CHERRY_WOOD, planks: BLOCK.PLANKS, stone: BLOCK.COBBLESTONE,
        accent: BLOCK.MOSSY_COBBLE, path: BLOCK.COBBLESTONE, curb: BLOCK.MOSSY_COBBLE,
        awningA: BLOCK.CHERRY_LEAVES, awningB: BLOCK.PLANKS, flower: BLOCK.FLOWER_PINK
      };
    }
    if (biome === 'jungle') {
      return {
        log: BLOCK.JUNGLE_WOOD, planks: BLOCK.PLANKS, stone: BLOCK.MOSSY_COBBLE,
        accent: BLOCK.COBBLESTONE, path: BLOCK.MOSSY_COBBLE, curb: BLOCK.COBBLESTONE,
        awningA: BLOCK.JUNGLE_LEAVES, awningB: BLOCK.PLANKS, flower: BLOCK.FLOWER_YELLOW
      };
    }
    if (biome === 'desert') {
      return {
        log: BLOCK.WOOD, planks: BLOCK.PLANKS, stone: BLOCK.STONE,
        accent: BLOCK.SAND, path: BLOCK.COBBLESTONE, curb: BLOCK.SAND,
        awningA: BLOCK.PLANKS, awningB: BLOCK.SAND, flower: BLOCK.FLOWER_YELLOW
      };
    }
    return {
      log: BLOCK.WOOD, planks: BLOCK.PLANKS, stone: BLOCK.COBBLESTONE,
      accent: BLOCK.MOSSY_COBBLE, path: BLOCK.COBBLESTONE, curb: BLOCK.MOSSY_COBBLE,
      awningA: BLOCK.LEAVES, awningB: BLOCK.PLANKS, flower: BLOCK.FLOWER_RED
    };
  }

  // Levels a rectangular footprint cleanly onto targetY with deep stone retaining plinths
  levelArea(minX, maxX, minZ, maxZ, targetY, floorBlock, clearHeight = 14, subBlock = BLOCK.STONE) {
    for (let x = minX; x <= maxX; x++) {
      for (let z = minZ; z <= maxZ; z++) {
        for (let y = targetY - 6; y < targetY; y++) {
          this.placeRawBlock(x, y, z, subBlock, true);
        }
        this.placeRawBlock(x, targetY, z, floorBlock, true);
        for (let y = targetY + 1; y <= targetY + clearHeight; y++) {
          this.placeRawBlock(x, y, z, BLOCK.AIR, true);
        }
      }
    }
  }

  // Builds a tall arched timber streetlamp with glowing hanging lantern
  placeStreetLamp(x, z, y, pal) {
    this.placeRawBlock(x, y, z, pal.stone, true);
    this.placeRawBlock(x, y + 1, z, pal.log, true);
    this.placeRawBlock(x, y + 2, z, pal.log, true);
    this.placeRawBlock(x, y + 3, z, pal.log, true);
    this.placeRawBlock(x, y + 4, z, pal.planks, true);
    this.placeRawBlock(x, y + 5, z, BLOCK.LANTERN_ON, true);
  }

  // Builds a wide 3-block boulevard segment with stone curb borders
  buildStreetSegment(x, z, y, axis, pal) {
    for (let w = -1; w <= 1; w++) {
      const sx = axis === 'x' ? x : x + w;
      const sz = axis === 'z' ? z : z + w;
      const isCurb = Math.abs(w) === 1;
      for (let dy = -3; dy < 0; dy++) this.placeRawBlock(sx, y + dy, sz, BLOCK.STONE, true);
      this.placeRawBlock(sx, y, sz, isCurb ? pal.curb : pal.path, true);
      for (let dy = 1; dy <= 7; dy++) this.placeRawBlock(sx, y + dy, sz, BLOCK.AIR, true);
    }
  }

  // Builds a cozy gabled timber roof running along X or Z with stone ridge trim
  buildGabledRoof(cx, cz, halfW, halfD, baseY, axis, pal) {
    const span = axis === 'x' ? halfD : halfW;
    for (let step = 0; step <= span + 1; step++) {
      const ry = baseY + step;
      if (axis === 'x') {
        for (let lx = -halfW - 1; lx <= halfW + 1; lx++) {
          const isRidge = step === span;
          const isEave = step === 0 || Math.abs(lx) === halfW + 1;
          const block = (isRidge || isEave) ? pal.stone : pal.planks;
          if (step === span + 1) continue;
          this.placeRawBlock(cx + lx, ry, cz - (span - step), block, true);
          this.placeRawBlock(cx + lx, ry, cz + (span - step), block, true);
          // Fill gable triangle walls cleanly on ends
          if (Math.abs(lx) === halfW && step > 0 && step < span) {
            for (let fz = -(span - step) + 1; fz < (span - step); fz++) {
              const isWin = (step === 1 && fz === 0);
              this.placeRawBlock(cx + lx, ry, cz + fz, isWin ? BLOCK.GLASS : pal.planks, true);
            }
          }
        }
      } else {
        for (let lz = -halfD - 1; lz <= halfD + 1; lz++) {
          const isRidge = step === span;
          const isEave = step === 0 || Math.abs(lz) === halfD + 1;
          const block = (isRidge || isEave) ? pal.stone : pal.planks;
          if (step === span + 1) continue;
          this.placeRawBlock(cx - (span - step), ry, cz + lz, block, true);
          this.placeRawBlock(cx + (span - step), ry, cz + lz, block, true);
          if (Math.abs(lz) === halfD && step > 0 && step < span) {
            for (let fx = -(span - step) + 1; fx < (span - step); fx++) {
              const isWin = (step === 1 && fx === 0);
              this.placeRawBlock(cx + fx, ry, cz + lz, isWin ? BLOCK.GLASS : pal.planks, true);
            }
          }
        }
      }
    }
  }

  // MASTER-PLANNED CIVILIZED VILLAGE (Multi-district RDR2/Medieval Township!)
  generateVillage(centerX, centerZ) {
    const world = this.engine.world;
    const villageY = Math.max(21, world.getTerrainHeight(centerX, centerZ));
    const biome = world.getBiome(centerX, centerZ);
    const pal = this.getVillagePalette(biome);

    // 1. Level entire core plaza & terrace streets smoothly so the town feels like real civil engineering
    this.levelArea(centerX - 21, centerX + 21, centerZ - 21, centerZ + 21, villageY, BLOCK.GRASS, 22, BLOCK.DIRT);
    if (biome === 'snow') {
      this.levelArea(centerX - 21, centerX + 21, centerZ - 21, centerZ + 21, villageY, BLOCK.SNOW_GRASS, 22, BLOCK.DIRT);
    } else if (biome === 'desert') {
      this.levelArea(centerX - 21, centerX + 21, centerZ - 21, centerZ + 21, villageY, BLOCK.SAND, 22, BLOCK.SAND);
    }

    // 2. Main Boulevards (3-block wide paved avenues with streetlamps)
    for (let z = -17; z <= 17; z++) {
      if (Math.abs(z) > 4) this.buildStreetSegment(centerX, centerZ + z, villageY, 'z', pal);
    }
    for (let x = -17; x <= 17; x++) {
      if (Math.abs(x) > 4) this.buildStreetSegment(centerX + x, centerZ, villageY, 'x', pal);
    }

    // 3. Grand Central Plaza & Monumental Multi-Tier Fountain (9x9)
    this.generateGrandPlaza(centerX, centerZ, villageY, pal);

    // Streetlamps framing all 4 avenues
    this.placeStreetLamp(centerX - 2, centerZ - 6, villageY, pal);
    this.placeStreetLamp(centerX + 2, centerZ - 6, villageY, pal);
    this.placeStreetLamp(centerX - 2, centerZ + 6, villageY, pal);
    this.placeStreetLamp(centerX + 2, centerZ + 6, villageY, pal);
    this.placeStreetLamp(centerX - 6, centerZ - 2, villageY, pal);
    this.placeStreetLamp(centerX - 6, centerZ + 2, villageY, pal);
    this.placeStreetLamp(centerX + 6, centerZ - 2, villageY, pal);
    this.placeStreetLamp(centerX + 6, centerZ + 2, villageY, pal);

    // 4. North Landmark: Grand Town Hall & Clocktower
    const townHallInfo = this.generateTownHall(centerX, centerZ - 14, villageY, pal);

    // 5. East District: Master Blacksmith Forge & Foundry
    const blacksmithInfo = this.generateVillageBlacksmith(centerX + 14, centerZ, villageY, pal);

    // 6. West District: Market Square & Apothecary Stalls
    const marketInfo = this.generateMarketSquare(centerX - 14, centerZ, villageY, pal);

    // 7. South District: Twin Irrigated Community Farms & Farmers' Shed
    const farmWInfo = this.generateVillageCropFarm(centerX - 5, centerZ + 14, villageY, pal);
    const farmEInfo = this.generateVillageCropFarm(centerX + 5, centerZ + 14, villageY, pal);

    // 8. Four Spacious 9x9 Family Manors (wide 2-block doorways, dining wing, 3 spaced family beds & clear aisles!)
    const families = [
      {
        id: `${centerX},${centerZ}_stonehand`, surname: 'Stonehand',
        x: centerX - 11, z: centerZ - 10, doorSide: 'south',
        father: { name: 'Garrick Stonehand', job: 'blacksmith', work: blacksmithInfo.workPos, workLabel: 'Forging Steel' },
        mother: { name: 'Freya Stonehand', job: 'merchant', work: marketInfo.stall1Pos, workLabel: 'Running Market Stall' },
        child:  { name: 'Pip Stonehand', job: 'child', work: { x: centerX - 3, y: villageY + 1, z: centerZ + 3 }, workLabel: 'Playing at Plaza' }
      },
      {
        id: `${centerX},${centerZ}_sunwhisper`, surname: 'Sunwhisper',
        x: centerX + 11, z: centerZ - 10, doorSide: 'south',
        father: { name: 'Eldrin Sunwhisper', job: 'elder', work: townHallInfo.workPos, workLabel: 'Governing Town Hall' },
        mother: { name: 'Lyra Sunwhisper', job: 'herbalist', work: marketInfo.herbPos, workLabel: 'Tending Herb Garden' },
        child:  { name: 'Milo Sunwhisper', job: 'child', work: { x: centerX + 3, y: villageY + 1, z: centerZ + 3 }, workLabel: 'Playing at Plaza' }
      },
      {
        id: `${centerX},${centerZ}_hearthkeeper`, surname: 'Hearthkeeper',
        x: centerX - 11, z: centerZ + 10, doorSide: 'north',
        father: { name: 'Tobias Hearthkeeper', job: 'farmer', work: farmWInfo.workPos, workLabel: 'Tending West Farm' },
        mother: { name: 'Elowen Hearthkeeper', job: 'baker', work: marketInfo.stall2Pos, workLabel: 'Baking at Market' },
        child:  { name: 'Rosie Hearthkeeper', job: 'child', work: { x: centerX - 3, y: villageY + 1, z: centerZ - 3 }, workLabel: 'Playing at Plaza' }
      },
      {
        id: `${centerX},${centerZ}_silverbrook`, surname: 'Silverbrook',
        x: centerX + 11, z: centerZ + 10, doorSide: 'north',
        father: { name: 'Bram Silverbrook', job: 'guard', work: { x: centerX + 4, y: villageY + 1, z: centerZ }, workLabel: 'Patrolling Town Square' },
        mother: { name: 'Rowena Silverbrook', job: 'farmer', work: farmEInfo.workPos, workLabel: 'Tending East Farm' },
        child:  { name: 'Lily Silverbrook', job: 'child', work: { x: centerX + 3, y: villageY + 1, z: centerZ - 3 }, workLabel: 'Playing at Plaza' }
      }
    ];

    const houses = families.map(fam => {
      const houseInfo = this.generateFamilyManor(fam.x, fam.z, villageY, fam.doorSide, pal);
      return { fam, houseInfo };
    });

    // Connect manors neatly with wide 2-block paved walkways straight to the main boulevards
    for (let z = -6; z <= -1; z++) {
      for (const dx of [-12, -11, 10, 11]) {
        this.placeRawBlock(centerX + dx, villageY, centerZ + z, pal.path, true);
      }
    }
    for (let z = 1; z <= 6; z++) {
      for (const dx of [-12, -11, 10, 11]) {
        this.placeRawBlock(centerX + dx, villageY, centerZ + z, pal.path, true);
      }
    }

    // 9. Decorative Cherry Blossom Park Trees & Flowers on Town Corners
    const parkRand = () => 0.4;
    this.generateCherryTree(centerX - 16, villageY + 1, centerZ - 16, parkRand);
    this.generateCherryTree(centerX + 16, villageY + 1, centerZ - 16, parkRand);
    this.generateCherryTree(centerX - 16, villageY + 1, centerZ + 16, parkRand);
    this.generateCherryTree(centerX + 16, villageY + 1, centerZ + 16, parkRand);

    // Register town layout for AI
    const villageRecord = {
      id: `village_${centerX}_${centerZ}`,
      center: { x: centerX, y: villageY + 1, z: centerZ },
      benches: [
        { x: centerX - 3, y: villageY + 1, z: centerZ - 3 },
        { x: centerX + 3, y: villageY + 1, z: centerZ - 3 },
        { x: centerX - 3, y: villageY + 1, z: centerZ + 3 },
        { x: centerX + 3, y: villageY + 1, z: centerZ + 3 }
      ],
      plazaPoints: [
        { x: centerX - 3, y: villageY + 1, z: centerZ },
        { x: centerX + 3, y: villageY + 1, z: centerZ },
        { x: centerX, y: villageY + 1, z: centerZ - 3 },
        { x: centerX, y: villageY + 1, z: centerZ + 3 }
      ],
      townHall: townHallInfo,
      blacksmith: blacksmithInfo,
      market: marketInfo,
      farms: [farmWInfo, farmEInfo],
      families: []
    };

    if (!this.engine.villages) this.engine.villages = [];
    this.engine.villages.push(villageRecord);

    // 10. Spawn Complete Living Families with Shared Surnames, Homes, Beds & Daily Jobs!
    setTimeout(() => {
      if (!this.engine.mobs) return;

      houses.forEach(({ fam, houseInfo }) => {
        const homeData = {
          houseId: fam.id,
          surname: fam.surname,
          center: houseInfo.center,
          door: houseInfo.door,
          tablePos: houseInfo.tablePos,
          chairPositions: houseInfo.chairPositions,
          porchPos: houseInfo.porchPos
        };

        const spawnMember = (spec, gender, age, role, bedIndex) => {
          const bed = houseInfo.beds[bedIndex] || houseInfo.beds[0];
          const spawnPos = {
            x: houseInfo.door.outsideX + (Math.random() - 0.5) * 1.4,
            y: villageY + 1,
            z: houseInfo.door.outsideZ + (Math.random() - 0.5) * 1.4
          };
          const v = this.engine.mobs.spawnVillager(spawnPos.x, spawnPos.y, spawnPos.z, {
            gender,
            age,
            name: spec.name,
            surname: fam.surname,
            familyId: fam.id,
            familyRole: role,
            jobType: spec.job,
            workLabel: spec.workLabel,
            homeData,
            homeBed: bed,
            workData: { pos: spec.work, label: spec.workLabel },
            village: villageRecord
          });
          return v;
        };

        const father = spawnMember(fam.father, 'male', 'adult', 'father', 0);
        const mother = spawnMember(fam.mother, 'female', 'adult', 'mother', 1);
        const child = spawnMember(fam.child, Math.random() < 0.5 ? 'male' : 'female', 'child', 'child', 2);

        const members = [father, mother, child].filter(Boolean);
        members.forEach(m => {
          m.familyMembers = members.filter(o => o !== m);
        });

        villageRecord.families.push({ id: fam.id, surname: fam.surname, members, homeData });
      });
    }, 150);
  }

  // Grand 9x9 Central Plaza with Sculpted Tiered Fountain, Benches & Corner Lanterns
  generateGrandPlaza(centerX, centerZ, groundY, pal) {
    // 1. Patterned cobblestone & mossy courtyard
    for (let lx = -4; lx <= 4; lx++) {
      for (let lz = -4; lz <= 4; lz++) {
        const checker = (Math.abs(lx) + Math.abs(lz)) % 2 === 0;
        const isBorder = Math.abs(lx) === 4 || Math.abs(lz) === 4;
        const tile = isBorder ? pal.curb : (checker ? pal.path : pal.stone);
        this.placeRawBlock(centerX + lx, groundY, centerZ + lz, tile, true);
        for (let y = groundY + 1; y <= groundY + 9; y++) {
          this.placeRawBlock(centerX + lx, y, centerZ + lz, BLOCK.AIR, true);
        }
      }
    }

    // 2. Sculpted Multi-Tier Fountain in Center (3x3 Basin + Rising Spire + Lantern Beacon!)
    for (let lx = -1; lx <= 1; lx++) {
      for (let lz = -1; lz <= 1; lz++) {
        const wx = centerX + lx;
        const wz = centerZ + lz;
        if (lx === 0 && lz === 0) {
          this.placeRawBlock(wx, groundY + 1, wz, pal.stone, true);
          this.placeRawBlock(wx, groundY + 2, wz, pal.stone, true);
          this.placeRawBlock(wx, groundY + 3, wz, BLOCK.GLOW_BLOCK_ON, true);
          this.placeRawBlock(wx, groundY + 4, wz, BLOCK.LANTERN_ON, true);
        } else {
          this.placeRawBlock(wx, groundY, wz, pal.stone, true);
          this.placeRawBlock(wx, groundY + 1, wz, BLOCK.WATER, true);
        }
      }
    }
    // Fountain Rim Curbs
    const rim = [
      [-2,-1],[-2,0],[-2,1],[2,-1],[2,0],[2,1],
      [-1,-2],[0,-2],[1,-2],[-1,2],[0,2],[1,2]
    ];
    rim.forEach(([dx, dz]) => {
      this.placeRawBlock(centerX + dx, groundY + 1, centerZ + dz, pal.stone, true);
    });

    // 3. Four Park Benches (double seating!) facing the fountain + corner flower planters
    this.placeRawBlock(centerX - 3, groundY + 1, centerZ - 3, BLOCK.BENCH, true);
    this.placeRawBlock(centerX + 3, groundY + 1, centerZ - 3, BLOCK.BENCH, true);
    this.placeRawBlock(centerX - 3, groundY + 1, centerZ + 3, BLOCK.BENCH, true);
    this.placeRawBlock(centerX + 3, groundY + 1, centerZ + 3, BLOCK.BENCH, true);

    // 4. Corner Flower Beds & Hanging Pergola Lanterns
    const corners = [[-4,-4],[4,-4],[-4,4],[4,4]];
    corners.forEach(([dx, dz]) => {
      this.placeRawBlock(centerX + dx, groundY + 1, centerZ + dz, pal.log, true);
      this.placeRawBlock(centerX + dx, groundY + 2, centerZ + dz, pal.log, true);
      this.placeRawBlock(centerX + dx, groundY + 3, centerZ + dz, BLOCK.LANTERN_ON, true);
    });
  }

  // Grand Two-Story Town Hall with Clocktower Spire & Council Chamber
  generateTownHall(centerX, centerZ, groundY, pal) {
    const hw = 4, hd = 3; // 9x7 Grand Hall
    this.levelArea(centerX - hw - 2, centerX + hw + 2, centerZ - hd - 2, centerZ + hd + 3, groundY, pal.stone, 20, BLOCK.STONE);

    // Floor: polished planks center with stone border
    for (let lx = -hw; lx <= hw; lx++) {
      for (let lz = -hd; lz <= hd; lz++) {
        const isEdge = Math.abs(lx) === hw || Math.abs(lz) === hd;
        this.placeRawBlock(centerX + lx, groundY, centerZ + lz, isEdge ? pal.stone : pal.planks, true);
      }
    }

    // Two-story timber-framed walls (6 blocks tall)
    for (let y = groundY + 1; y <= groundY + 6; y++) {
      for (let lx = -hw; lx <= hw; lx++) {
        for (let lz = -hd; lz <= hd; lz++) {
          const isEdge = Math.abs(lx) === hw || Math.abs(lz) === hd;
          if (!isEdge) continue;
          const isCorner = Math.abs(lx) === hw && Math.abs(lz) === hd;
          let block = isCorner ? pal.log : pal.planks;
          if (y === groundY + 1 && !isCorner) block = pal.stone; // Stone base wainscot
          if (y === groundY + 4 && !isCorner) block = pal.log;   // Timber belt beam

          // Grand South Doorway (2 wide x 3 tall!)
          if (lz === hd && Math.abs(lx) <= 1 && y <= groundY + 3) block = BLOCK.AIR;
          // Tall arched windows on sides & back
          if ((Math.abs(lx) === hw && Math.abs(lz) === 1) && (y === groundY + 2 || y === groundY + 3 || y === groundY + 5)) block = BLOCK.GLASS;
          if (lz === -hd && Math.abs(lx) === 2 && (y === groundY + 2 || y === groundY + 3 || y === groundY + 5)) block = BLOCK.GLASS;
          if (lz === hd && Math.abs(lx) === 2 && (y === groundY + 2 || y === groundY + 5)) block = BLOCK.GLASS;

          this.placeRawBlock(centerX + lx, y, centerZ + lz, block, true);
        }
      }
    }

    // Pitched Gabled Roof
    this.buildGabledRoof(centerX, centerZ, hw, hd, groundY + 7, 'x', pal);

    // Rising Clocktower Spire above Center (up to +17!)
    for (let y = groundY + 9; y <= groundY + 14; y++) {
      for (let tx = -1; tx <= 1; tx++) {
        for (let tz = -1; tz <= 1; tz++) {
          const isOuter = Math.abs(tx) === 1 || Math.abs(tz) === 1;
          if (isOuter) {
            const isClockFace = (y === groundY + 12 && (tx === 0 || tz === 0));
            this.placeRawBlock(centerX + tx, y, centerZ + tz, isClockFace ? BLOCK.GLOW_BLOCK_ON : pal.stone, true);
          }
        }
      }
    }
    this.placeRawBlock(centerX, groundY + 15, centerZ, pal.stone, true);
    this.placeRawBlock(centerX, groundY + 16, centerZ, BLOCK.LANTERN_ON, true);

    // Front Porch Columns & Twin Lanterns
    this.placeRawBlock(centerX - 2, groundY + 1, centerZ + hd + 1, pal.log, true);
    this.placeRawBlock(centerX - 2, groundY + 2, centerZ + hd + 1, pal.log, true);
    this.placeRawBlock(centerX - 2, groundY + 3, centerZ + hd + 1, BLOCK.LANTERN_ON, true);
    this.placeRawBlock(centerX + 2, groundY + 1, centerZ + hd + 1, pal.log, true);
    this.placeRawBlock(centerX + 2, groundY + 2, centerZ + hd + 1, pal.log, true);
    this.placeRawBlock(centerX + 2, groundY + 3, centerZ + hd + 1, BLOCK.LANTERN_ON, true);

    // Furnished Civic Council Chamber Interior
    this.placeRawBlock(centerX, groundY + 1, centerZ - 1, BLOCK.TABLE, true);
    this.placeRawBlock(centerX - 1, groundY + 1, centerZ - 1, BLOCK.TABLE, true);
    this.placeRawBlock(centerX + 1, groundY + 1, centerZ - 1, BLOCK.TABLE, true);
    this.placeRawBlock(centerX, groundY + 1, centerZ - 2, BLOCK.CHAIR, true);
    this.placeRawBlock(centerX - 2, groundY + 1, centerZ, BLOCK.BENCH, true);
    this.placeRawBlock(centerX + 2, groundY + 1, centerZ, BLOCK.BENCH, true);
    this.placeRawBlock(centerX - 3, groundY + 1, centerZ - 2, BLOCK.CHEST, true);
    this.placeRawBlock(centerX + 3, groundY + 1, centerZ - 2, BLOCK.CRAFTING_TABLE, true);
    this.placeRawBlock(centerX - 2, groundY + 5, centerZ, BLOCK.LANTERN_ON, true);
    this.placeRawBlock(centerX + 2, groundY + 5, centerZ, BLOCK.LANTERN_ON, true);

    return {
      center: { x: centerX + 0.5, y: groundY + 1, z: centerZ + 0.5 },
      workPos: { x: centerX + 0.5, y: groundY + 1, z: centerZ - 1.5 },
      door: { outsideX: centerX + 0.5, outsideZ: centerZ + hd + 1.5, insideX: centerX + 0.5, insideZ: centerZ + hd - 1.5 }
    };
  }

  // Spacious 9x9 Family Manor (2-block wide doorway, open central aisle, dining wing, 3 spaced family beds!)
  generateFamilyManor(centerX, centerZ, groundY, doorSide = 'south', pal) {
    const hw = 4, hd = 4; // 9x9 Manor (7x7 interior = generous room for furniture & family!)
    this.levelArea(centerX - hw - 1, centerX + hw + 1, centerZ - hd - 2, centerZ + hd + 2, groundY, pal.stone, 16, BLOCK.STONE);

    // Warm Plank Floor across entire interior
    for (let lx = -hw + 1; lx <= hw - 1; lx++) {
      for (let lz = -hd + 1; lz <= hd - 1; lz++) {
        this.placeRawBlock(centerX + lx, groundY, centerZ + lz, pal.planks, true);
      }
    }

    // Timber-framed Walls (4 blocks tall + tall gabled loft)
    const doorDZ = doorSide === 'south' ? hd : -hd;
    const backDZ = -doorDZ;

    for (let y = groundY + 1; y <= groundY + 4; y++) {
      for (let lx = -hw; lx <= hw; lx++) {
        for (let lz = -hd; lz <= hd; lz++) {
          const isEdge = Math.abs(lx) === hw || Math.abs(lz) === hd;
          if (!isEdge) continue;
          const isCorner = Math.abs(lx) === hw && Math.abs(lz) === hd;
          let block = isCorner ? pal.log : pal.planks;
          if (y === groundY + 1 && !isCorner) block = pal.stone; // Stone wainscot base

          // GRAND 2-BLOCK WIDE, 3-BLOCK TALL DOUBLE DOORWAY (zero villager jams!)
          if (lz === doorDZ && (lx === -1 || lx === 0) && y <= groundY + 3) {
            block = BLOCK.AIR;
          }
          // Generous sunlit glass windows
          if (Math.abs(lx) === hw && (lz === -1 || lz === 0 || lz === 1) && (y === groundY + 2 || y === groundY + 3)) block = BLOCK.GLASS;
          if (lz === backDZ && (lx === -2 || lx === 2 || lx === 0) && (y === groundY + 2 || y === groundY + 3)) block = BLOCK.GLASS;
          if (lz === doorDZ && (lx === -3 || lx === 2 || lx === 3) && y === groundY + 2) block = BLOCK.GLASS;

          this.placeRawBlock(centerX + lx, y, centerZ + lz, block, true);
        }
      }
    }

    // Overhanging Pitched Gabled Roof
    this.buildGabledRoof(centerX, centerZ, hw, hd, groundY + 5, 'x', pal);

    // Tall Cozy Stone Chimney on Back Corner
    for (let y = groundY + 1; y <= groundY + 9; y++) {
      this.placeRawBlock(centerX - hw, y, centerZ + backDZ, pal.stone, true);
    }

    // Wide Covered Front Porch (pillars placed outside at lx = ±2 so 2-block doorway stays 100% open!)
    const porchZ = centerZ + (doorSide === 'south' ? hd + 1 : -hd - 1);
    for (let lx = -2; lx <= 2; lx++) {
      this.placeRawBlock(centerX + lx, groundY + 3, porchZ, pal.planks, true);
    }
    this.placeRawBlock(centerX - 2, groundY + 1, porchZ, pal.log, true);
    this.placeRawBlock(centerX - 2, groundY + 2, porchZ, pal.log, true);
    this.placeRawBlock(centerX - 2, groundY + 3, porchZ, BLOCK.LANTERN_ON, true);
    this.placeRawBlock(centerX + 2, groundY + 1, porchZ, pal.log, true);
    this.placeRawBlock(centerX + 2, groundY + 2, porchZ, pal.log, true);
    this.placeRawBlock(centerX + 2, groundY + 3, porchZ, BLOCK.LANTERN_ON, true);
    this.placeRawBlock(centerX - 3, groundY + 1, porchZ, pal.flower, true);
    this.placeRawBlock(centerX + 3, groundY + 1, porchZ, pal.flower, true);

    // === SPACIOUS FURNISHED INTERIOR (Full clear aisle through center!) ===
    // 1. Dining Wing (West side — completely out of doorway walking path!)
    const tableX = centerX - 2;
    const tableZ = centerZ + (doorSide === 'south' ? 1 : -1);
    this.placeRawBlock(tableX, groundY + 1, tableZ, BLOCK.TABLE, true);
    this.placeRawBlock(tableX - 1, groundY + 1, tableZ, BLOCK.CHAIR, true);
    this.placeRawBlock(tableX, groundY + 1, tableZ + (doorSide === 'south' ? 1 : -1), BLOCK.CHAIR, true);

    // 2. Family Beds (3 widely spaced beds along the back wall with open gap between every bed!)
    const bedZHead = centerZ + (doorSide === 'south' ? -3 : 3);
    const bedZFoot = centerZ + (doorSide === 'south' ? -2 : 2);

    // Bed 1 (Father - Back West: lx = -3)
    this.placeRawBlock(centerX - 3, groundY + 1, bedZHead, BLOCK.BED_HEAD, true);
    this.placeRawBlock(centerX - 3, groundY + 1, bedZFoot, BLOCK.BED_FOOT, true);
    // Bed 2 (Mother - Back Center-West: lx = -1, full 1-block gap from Bed 1!)
    this.placeRawBlock(centerX - 1, groundY + 1, bedZHead, BLOCK.BED_HEAD, true);
    this.placeRawBlock(centerX - 1, groundY + 1, bedZFoot, BLOCK.BED_FOOT, true);
    // Bed 3 (Child - Back East: lx = +2, wide gap from Bed 2!)
    this.placeRawBlock(centerX + 2, groundY + 1, bedZHead, BLOCK.BED_HEAD, true);
    this.placeRawBlock(centerX + 2, groundY + 1, bedZFoot, BLOCK.BED_FOOT, true);

    // 3. Kitchen / Utility Corner (East side)
    const chestX = centerX + 3;
    const chestZ = centerZ + (doorSide === 'south' ? 2 : -2);
    this.placeRawBlock(centerX + 3, groundY + 1, centerZ, BLOCK.CRAFTING_TABLE, true);
    this.placeRawBlock(chestX, groundY + 1, chestZ, BLOCK.CHEST, true);
    this.placeRawBlock(centerX + 3, groundY + 1, centerZ + (doorSide === 'south' ? 1 : -1), BLOCK.BENCH, true);
    this.placeRawBlock(centerX, groundY + 4, centerZ, BLOCK.LANTERN_ON, true);
    this.placeRawBlock(centerX - 2, groundY + 4, bedZFoot, BLOCK.LANTERN_ON, true);

    // Family Loot Chest
    if (this.engine.inventory) {
      const chestKey = `${chestX},${groundY + 1},${chestZ}`;
      if (!this.engine.inventory.chests.has(chestKey)) {
        const chestItems = new Array(27).fill(null);
        const lootList = [
          { id: 'bread', count: 5, prob: 0.9 },
          { id: 'wooden_planks', count: 16, prob: 0.8 },
          { id: 'emerald', count: 3, prob: 0.5 },
          { id: 'painting', count: 1, prob: 0.4 },
          { id: 'chair', count: 2, prob: 0.5 },
          { id: 'dining_table', count: 1, prob: 0.3 },
          { id: 'lantern', count: 2, prob: 0.6 },
          { id: 'iron_ingot', count: 4, prob: 0.4 }
        ];
        let slotIdx = 0;
        lootList.forEach(item => {
          if (Math.random() < item.prob && slotIdx < 27) {
            chestItems[slotIdx] = { id: item.id, count: 1 + Math.floor(Math.random() * item.count) };
            slotIdx += 2;
          }
        });
        this.engine.inventory.chests.set(chestKey, chestItems);
      }
    }

    return {
      center: { x: centerX + 0.5, y: groundY + 1, z: centerZ + 0.5 },
      door: {
        outsideX: centerX,
        outsideZ: porchZ + (doorSide === 'south' ? 1.4 : -0.4),
        insideX: centerX,
        insideZ: centerZ + (doorSide === 'south' ? hd - 1.5 : -hd + 1.5)
      },
      porchPos: { x: centerX, y: groundY + 1, z: porchZ + 0.5 },
      tablePos: { x: tableX + 0.5, y: groundY + 1, z: tableZ + 0.5 },
      chairPositions: [
        { x: tableX - 0.5, y: groundY + 1, z: tableZ + 0.5 },
        { x: tableX + 1.4, y: groundY + 1, z: tableZ + 0.5 }
      ],
      beds: [
        { x: centerX - 3, y: groundY + 1, z: bedZHead },
        { x: centerX - 1, y: groundY + 1, z: bedZHead },
        { x: centerX + 2, y: groundY + 1, z: bedZHead }
      ]
    };
  }

  // West District: Covered Market Square with Dual Vendor Stalls & Apothecary Herb Garden
  generateMarketSquare(centerX, centerZ, groundY, pal) {
    this.levelArea(centerX - 4, centerX + 4, centerZ - 6, centerZ + 6, groundY, pal.path, 10, BLOCK.STONE);

    const buildStall = (sx, sz, awningA, awningB) => {
      // Corner timber posts
      for (let dx of [-1, 1]) {
        for (let dz of [-2, 2]) {
          this.placeRawBlock(sx + dx, groundY + 1, sz + dz, pal.log, true);
          this.placeRawBlock(sx + dx, groundY + 2, sz + dz, pal.log, true);
        }
      }
      // Vendor counter
      for (let dz = -1; dz <= 1; dz++) {
        this.placeRawBlock(sx, groundY + 1, sz + dz, BLOCK.TABLE, true);
      }
      // Striped canopy awning
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -2; dz <= 2; dz++) {
          this.placeRawBlock(sx + dx, groundY + 3, sz + dz, (Math.abs(dz) % 2 === 0) ? awningA : awningB, true);
        }
      }
      this.placeRawBlock(sx + 1, groundY + 2, sz, BLOCK.LANTERN_ON, true);
      this.placeRawBlock(sx - 1, groundY + 1, sz - 2, BLOCK.CHEST, true);
    };

    buildStall(centerX - 1, centerZ - 3, pal.awningA, pal.awningB);
    buildStall(centerX - 1, centerZ + 3, pal.awningB, pal.awningA);

    // Apothecary Herb Garden
    this.placeRawBlock(centerX + 2, groundY + 1, centerZ - 3, BLOCK.FLOWER_RED, true);
    this.placeRawBlock(centerX + 2, groundY + 1, centerZ - 2, BLOCK.FLOWER_BLUE, true);
    this.placeRawBlock(centerX + 2, groundY + 1, centerZ + 2, BLOCK.FLOWER_PINK, true);
    this.placeRawBlock(centerX + 2, groundY + 1, centerZ + 3, BLOCK.FLOWER_YELLOW, true);
    this.placeRawBlock(centerX + 2, groundY + 1, centerZ, BLOCK.BENCH, true);

    return {
      stall1Pos: { x: centerX + 0.5, y: groundY + 1, z: centerZ - 3 + 0.5 },
      stall2Pos: { x: centerX + 0.5, y: groundY + 1, z: centerZ + 3 + 0.5 },
      herbPos: { x: centerX + 2.5, y: groundY + 1, z: centerZ - 2 + 0.5 }
    };
  }

  // Generates an irrigated Crop Farm (7x5, retaining walls, water trench, lush crops & lantern!)
  generateVillageCropFarm(centerX, centerZ, groundY, pal = this.getVillagePalette('plains')) {
    this.levelArea(centerX - 3, centerX + 3, centerZ - 2, centerZ + 2, groundY, BLOCK.DIRT, 7, BLOCK.DIRT);

    // Cobblestone perimeter border
    for (let lx = -3; lx <= 3; lx++) {
      for (let lz = -2; lz <= 2; lz++) {
        if (Math.abs(lx) === 3 || Math.abs(lz) === 2) {
          this.placeRawBlock(centerX + lx, groundY + 1, centerZ + lz, pal.stone, true);
        }
      }
    }
    // Entry gate gap on north side
    this.placeRawBlock(centerX, groundY + 1, centerZ - 2, BLOCK.AIR, true);

    // Center irrigation water channel & lush flanking crop rows
    for (let lx = -2; lx <= 2; lx++) {
      this.placeRawBlock(centerX + lx, groundY, centerZ, BLOCK.WATER, true);
      this.placeRawBlock(centerX + lx, groundY + 1, centerZ - 1, BLOCK.LEAVES, true);
      this.placeRawBlock(centerX + lx, groundY + 1, centerZ + 1, BLOCK.LEAVES, true);
    }
    // Corner farm lanterns
    this.placeRawBlock(centerX - 3, groundY + 2, centerZ - 2, BLOCK.LANTERN_ON, true);
    this.placeRawBlock(centerX + 3, groundY + 2, centerZ + 2, BLOCK.LANTERN_ON, true);

    return {
      workPos: { x: centerX + 0.5, y: groundY + 1, z: centerZ - 1 + 0.5 }
    };
  }

  // East District: Grand Blacksmith Forge & Foundry with Glowing Hearth, Dual Cooling Trough & Anvil!
  generateVillageBlacksmith(centerX, centerZ, groundY, pal = this.getVillagePalette('plains')) {
    this.levelArea(centerX - 4, centerX + 4, centerZ - 4, centerZ + 4, groundY, pal.stone, 14, BLOCK.STONE);

    // Back & Side Cobblestone Walls
    for (let y = groundY + 1; y <= groundY + 4; y++) {
      for (let lx = -3; lx <= 3; lx++) {
        for (let lz = -3; lz <= 3; lz++) {
          const isBack = lx === 3;
          const isNorth = lz === -3;
          const isSouth = lz === 3;
          if (isBack || isNorth || isSouth) {
            const isWin = y === groundY + 2 && (isNorth || isSouth) && Math.abs(lx) <= 1;
            this.placeRawBlock(centerX + lx, y, centerZ + lz, isWin ? BLOCK.GLASS : pal.stone, true);
          }
        }
      }
    }

    // Open West-facing arched forge porch
    this.placeRawBlock(centerX - 3, groundY + 1, centerZ - 2, pal.log, true);
    this.placeRawBlock(centerX - 3, groundY + 2, centerZ - 2, pal.log, true);
    this.placeRawBlock(centerX - 3, groundY + 3, centerZ - 2, pal.log, true);
    this.placeRawBlock(centerX - 3, groundY + 1, centerZ + 2, pal.log, true);
    this.placeRawBlock(centerX - 3, groundY + 2, centerZ + 2, pal.log, true);
    this.placeRawBlock(centerX - 3, groundY + 3, centerZ + 2, pal.log, true);

    // Heavy Stone Roof & Towering Forge Chimney
    for (let lx = -3; lx <= 3; lx++) {
      for (let lz = -3; lz <= 3; lz++) {
        this.placeRawBlock(centerX + lx, groundY + 5, centerZ + lz, pal.stone, true);
      }
    }
    for (let y = groundY + 6; y <= groundY + 10; y++) {
      this.placeRawBlock(centerX + 3, y, centerZ - 2, pal.stone, true);
      this.placeRawBlock(centerX + 3, y, centerZ - 1, pal.stone, true);
    }

    // Glowing Foundry Hearth
    this.placeRawBlock(centerX + 2, groundY + 1, centerZ - 2, BLOCK.GLOW_BLOCK_ON, true);
    this.placeRawBlock(centerX + 2, groundY + 1, centerZ - 1, BLOCK.LANTERN_ON, true);

    // Recessed Water Quenching Basin sunk INTO the floor (surrounded by solid stone rims — ZERO floating water!)
    for (let bx = -1; bx <= 1; bx++) {
      this.placeRawBlock(centerX + bx, groundY, centerZ + 2, pal.stone, true);
      this.placeRawBlock(centerX + bx, groundY + 1, centerZ + 2, BLOCK.AIR, true);
    }
    this.placeRawBlock(centerX, groundY - 1, centerZ + 2, pal.stone, true);
    this.placeRawBlock(centerX, groundY, centerZ + 2, BLOCK.WATER, true);
    this.placeRawBlock(centerX + 1, groundY - 1, centerZ + 2, pal.stone, true);
    this.placeRawBlock(centerX + 1, groundY, centerZ + 2, BLOCK.WATER, true);
    this.placeRawBlock(centerX - 1, groundY, centerZ + 1, pal.stone, true);
    this.placeRawBlock(centerX + 2, groundY, centerZ + 2, pal.stone, true);

    // Anvil, Workbench & Blacksmith Loot Chest
    this.placeRawBlock(centerX - 1, groundY + 1, centerZ, BLOCK.STONE, true); // Anvil block
    this.placeRawBlock(centerX + 1, groundY + 1, centerZ + 1, BLOCK.CRAFTING_TABLE, true);
    this.placeRawBlock(centerX + 2, groundY + 1, centerZ + 2, BLOCK.CHEST, true);
    this.placeRawBlock(centerX - 2, groundY + 3, centerZ, BLOCK.LANTERN_ON, true);

    if (this.engine.inventory) {
      const chestKey = `${centerX + 2},${groundY + 1},${centerZ + 2}`;
      if (!this.engine.inventory.chests.has(chestKey)) {
        const chestItems = new Array(27).fill(null);
        const lootList = [
          { id: 'iron_ingot', count: 14, prob: 0.95 },
          { id: 'emerald', count: 6, prob: 0.85 },
          { id: 'iron_pickaxe', count: 1, prob: 0.7 },
          { id: 'iron_sword', count: 1, prob: 0.6 },
          { id: 'iron_axe', count: 1, prob: 0.6 },
          { id: 'bicycle', count: 1, prob: 0.4 }
        ];
        let slotIdx = 0;
        lootList.forEach(item => {
          if (Math.random() < item.prob && slotIdx < 27) {
            chestItems[slotIdx] = { id: item.id, count: Math.max(1, Math.floor(Math.random() * item.count)) };
            slotIdx += 2;
          }
        });
        this.engine.inventory.chests.set(chestKey, chestItems);
      }
    }

    return {
      workPos: { x: centerX - 1.5, y: groundY + 1, z: centerZ + 0.5 },
      anvilPos: { x: centerX - 0.5, y: groundY + 1.5, z: centerZ + 0.5 }
    };
  }

  generateDarkCastle(wx, wy, wz) {
    const world = this.engine.world;
    const baseY = wy;
    
    // Clear 16x16 footprint up to 16 height
    for (let dx = -8; dx <= 8; dx++) {
      for (let dz = -8; dz <= 8; dz++) {
        for (let dy = 1; dy <= 16; dy++) {
          this.placeRawBlock(wx + dx, baseY + dy, wz + dz, BLOCK.AIR);
        }
      }
    }

    // Cobblestone foundation floor
    for (let dx = -8; dx <= 8; dx++) {
      for (let dz = -8; dz <= 8; dz++) {
        this.placeRawBlock(wx + dx, baseY, wz + dz, BLOCK.COBBLESTONE);
      }
    }

    // Outer Obsidian Walls (15x15)
    for (let dx = -7; dx <= 7; dx++) {
      for (let dz = -7; dz <= 7; dz++) {
        const isWall = (Math.abs(dx) === 7 || Math.abs(dz) === 7);
        if (isWall) {
          for (let dy = 1; dy <= 8; dy++) {
            if (dz === 7 && Math.abs(dx) <= 1 && dy <= 4) continue;
            this.placeRawBlock(wx + dx, baseY + dy, wz + dz, BLOCK.STONE);
          }
        }
      }
    }

    // Corner Towers (12 height)
    const corners = [[-7, -7], [7, -7], [-7, 7], [7, 7]];
    corners.forEach(c => {
      for (let tx = c[0] - 1; tx <= c[0] + 1; tx++) {
        for (let tz = c[1] - 1; tz <= c[1] + 1; tz++) {
          for (let dy = 1; dy <= 12; dy++) {
            this.placeRawBlock(wx + tx, baseY + dy, wz + tz, BLOCK.STONE);
          }
        }
      }
      this.placeRawBlock(wx + c[0], baseY + 13, wz + c[1], BLOCK.TORCH);
    });

    // Interior Torches
    this.placeRawBlock(wx - 4, baseY + 3, wz - 4, BLOCK.TORCH);
    this.placeRawBlock(wx + 4, baseY + 3, wz - 4, BLOCK.TORCH);
    this.placeRawBlock(wx - 4, baseY + 3, wz + 4, BLOCK.TORCH);
    this.placeRawBlock(wx + 4, baseY + 3, wz + 4, BLOCK.TORCH);

    // Throne at back center
    this.placeRawBlock(wx, baseY + 1, wz - 5, BLOCK.WOOD);
    this.placeRawBlock(wx, baseY + 2, wz - 5, BLOCK.WOOD);
    this.placeRawBlock(wx - 1, baseY + 1, wz - 5, BLOCK.PLANKS);
    this.placeRawBlock(wx + 1, baseY + 1, wz - 5, BLOCK.PLANKS);

    // Spawn Dark Boss inside
    if (this.engine.mobs) {
      this.engine.mobs.spawnDarkBoss(wx, baseY + 1, wz - 2);
    }
  }
}
