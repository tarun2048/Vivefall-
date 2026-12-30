import * as THREE from 'three';
import { BLOCK, BLOCK_DEFS } from './world.js?v=8';
import { ZuzuCharacterModel } from './zuzu_model.js?v=8';

// SVG Assets for authentic pixel HUD look
// SVG Assets for authentic pixel HUD look
const HEART_SVG = {
  full: `<svg viewBox="0 0 9 9" width="18" height="18">
    <path d="M1,2 h1 v-1 h1 v1 h1 v1 h1 v-1 h1 v1 h1 v-1 h1 v1 h1 v2 h-1 v1 h-1 v1 h-1 v1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 z" fill="#ff2222"/>
    <path d="M0,1 h2 v1 h1 v-1 h3 v1 h1 v-1 h2 v3 h-1 v1 h-1 v1 h-1 v1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 z" fill="none" stroke="#000000" stroke-width="1"/>
    <rect x="2" y="2" width="1" height="1" fill="#ffdddd"/>
  </svg>`,
  half: `<svg viewBox="0 0 9 9" width="18" height="18">
    <path d="M1,2 h1 v-1 h1 v1 h1 v1 h1 v-1 h1 v1 h1 v-1 h1 v1 h1 v2 h-1 v-4 h-1 v1 h-1 v1 h-1 v-1 h-1 v-1 h-1 z" fill="#ff2222"/>
    <path d="M0,1 h2 v1 h1 v-1 h3 v1 h1 v-1 h2 v3 h-1 v1 h-1 v1 h-1 v1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 z" fill="none" stroke="#000000" stroke-width="1"/>
    <rect x="2" y="2" width="1" height="1" fill="#ffdddd"/>
  </svg>`,
  empty: `<svg viewBox="0 0 9 9" width="18" height="18">
    <path d="M1,2 h1 v-1 h1 v1 h1 v1 h1 v-1 h1 v1 h1 v-1 h1 v1 h1 v2 h-1 v1 h-1 v-4 h-1 v-1 h-1 v1 h-1 v1 h-1 z" fill="#555555"/>
    <path d="M0,1 h2 v1 h1 v-1 h3 v1 h1 v-1 h2 v3 h-1 v1 h-1 v1 h-1 v1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 z" fill="none" stroke="#000000" stroke-width="1"/>
  </svg>`
};

const FOOD_SVG = {
  full: `<svg viewBox="0 0 9 9" width="18" height="18">
    <path d="M5,1 h2 v1 h1 v2 h-1 v1 h-1 v1 h-1 v1 h-2 v-1 h-1 v-2 h1 v-1 h1 v-1 z" fill="#c68a4c"/>
    <path d="M2,6 h1 v1 h-1 z" fill="#e5c19e"/>
    <path d="M5,0 h3 v1 h1 v3 h-1 v1 h-1 v1 h-1 v1 h-1 v-1 h-1 v-2 h1 v-1 h-1 v-2 h1 v-1 h1 v-1 z" fill="none" stroke="#000000" stroke-width="1"/>
  </svg>`,
  half: `<svg viewBox="0 0 9 9" width="18" height="18">
    <path d="M5,1 h1 v4 h-1 v1 h-1 v1 h-2 v-1 h-1 v-2 h1 v-1 h1 v-1 z" fill="#c68a4c"/>
    <path d="M2,6 h1 v1 h-1 z" fill="#e5c19e"/>
    <path d="M5,0 h3 v1 h1 v3 h-1 v1 h-1 v1 h-1 v1 h-1 v-1 h-1 v-2 h1 v-1 h-1 v-2 h1 v-1 h1 v-1 z" fill="none" stroke="#000000" stroke-width="1"/>
  </svg>`,
  empty: `<svg viewBox="0 0 9 9" width="18" height="18">
    <path d="M5,0 h3 v1 h1 v3 h-1 v1 h-1 v1 h-1 v1 h-1 v-1 h-1 v-2 h1 v-1 h-1 v-2 h1 v-1 h1 v-1 z" fill="none" stroke="#000000" stroke-width="1"/>
  </svg>`
};

export class Player {
  constructor(engine) {
    this.engine = engine;
    this.position = new THREE.Vector3(0, 0, 0);
    this.velocity = new THREE.Vector3(0, 0, 0);
    
    // Physical attributes
    this.width = 0.6;
    this.height = 1.8;
    this.onGround = false;

    // Movement speeds
    this.speed = 4.3; // blocks per sec
    this.sprintSpeed = 5.6;
    this.jumpForce = 8.5;
    
    // States
    this.health = 20;
    this.hunger = 20;
    this.isFlying = false;
    this.isDead = false;
    this.spawnPoint = null;
    this.isSitting = false;
    this.sittingChairPos = null;
    this.isRidingBicycle = false;
    this.ridingBicycle = null;
    this.fallStartY = null;
    this.justBouncedSlime = false;
    this.inWater = false;
    
    // Inputs state
    this.keys = { w: false, a: false, s: false, d: false, shift: false, space: false, ctrl: false };
    this.isSprinting = false;

    // Creative double tap space variables
    this.lastSpaceTime = 0;

    // Selected hotbar index (0 to 8)
    this.selectedHotbarIndex = 0;

    // Block mining/interaction tracking
    this.isMining = false;
    this.mineTarget = null; // Vector3
    this.mineTimer = 0;
    this.mineDurability = 0; // Total duration to break block

    // Camera Mode (0: First Person, 1: Third Person Behind, 2: Third Person Front)
    this.cameraMode = 0;
    this.zuzuWorldModel = new ZuzuCharacterModel({ scale: 1.0 });
    this.zuzuWorldModel.mesh.visible = false;
    this.engine.scene.add(this.zuzuWorldModel.mesh);

    this.initInputs();
    this.updateHUD();
  }

  spawn(x, y, z) {
    this.position.set(x, y, z);
    this.velocity.set(0, 0, 0);
    this.engine.controls.getObject().position.copy(this.position);
    this.engine.controls.getObject().position.y += 1.6; // camera at eye level
    this.isFlying = false;
    if (this.zuzuWorldModel) {
      this.zuzuWorldModel.mesh.position.copy(this.position);
    }
    this.updateHUD();
  }

  cleanup() {
    if (this.boundKeyDown) window.removeEventListener('keydown', this.boundKeyDown);
    if (this.boundKeyUp) window.removeEventListener('keyup', this.boundKeyUp);
    if (this.boundDblClick) window.removeEventListener('dblclick', this.boundDblClick);
    if (this.boundWheel) window.removeEventListener('wheel', this.boundWheel);
    if (this.boundMouseDown) window.removeEventListener('mousedown', this.boundMouseDown, { capture: true });
    if (this.boundMouseUp) window.removeEventListener('mouseup', this.boundMouseUp, { capture: true });
    if (this.boundContextMenu) {
      window.removeEventListener('contextmenu', this.boundContextMenu, { capture: true });
      document.removeEventListener('contextmenu', this.boundContextMenu, { capture: true });
      document.body.removeEventListener('contextmenu', this.boundContextMenu, { capture: true });
    }

    this.boundKeyDown = null;
    this.boundKeyUp = null;
    this.boundDblClick = null;
    this.boundWheel = null;
    this.boundMouseDown = null;
    this.boundMouseUp = null;
    this.boundContextMenu = null;
  }

  initInputs() {
    // Always clean up existing window event listeners before binding new ones!
    this.cleanup();

    this.boundKeyDown = (e) => {
      const key = e.key.toLowerCase();

      // If inventory or workstation UI is open, allow E and Escape to close it
      if (this.engine.gameState === 'inventory') {
        if (key === 'e' || key === 'escape') {
          e.preventDefault();
          this.engine.openInventory();
        }
        return;
      }

      // SmartWatch Toggle via M key
      if (key === 'm') {
        if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) return;
        e.preventDefault();
        e.stopPropagation();
        if (this.engine.smartwatch) this.engine.smartwatch.toggle();
        return;
      }

      // If smartwatch is open, ignore player movement and game keys
      if (this.engine.gameState === 'smartwatch') return;

      if (this.engine.gameState !== 'playing') return;

      if (key === 'w') this.keys.w = true;
      if (key === 'a') this.keys.a = true;
      if (key === 's') this.keys.s = true;
      if (key === 'd') this.keys.d = true;
      if (key === 'shift') this.keys.shift = true;
      if (key === 'control') {
        this.keys.ctrl = true;
        this.isSprinting = true;
      }

      // F3 Debug HUD toggle
      if (e.key === 'F3' || key === 'f3') {
        e.preventDefault();
        this.engine.toggleDebugHUD?.();
        return;
      }

      // Q Quick-Drop held item into the 3D world (Shift+Q drops full stack)
      if (key === 'q') {
        e.preventDefault();
        const slot = this.engine.inventory?.hotbar[this.selectedHotbarIndex];
        if (slot) {
          const dropCount = e.shiftKey ? slot.count : 1;
          const lookDir = new THREE.Vector3();
          this.engine.camera.getWorldDirection(lookDir);
          const dx = this.position.x + lookDir.x * 1.1;
          const dy = this.position.y + 1.25;
          const dz = this.position.z + lookDir.z * 1.1;
          for (let i = 0; i < dropCount; i++) {
            this.engine.spawnItemDrop(dx, dy, dz, slot.id, 1.0, lookDir);
          }
          this.engine.inventory.removeHotbarItem(this.selectedHotbarIndex, dropCount);
          this.engine.sounds?.playStep?.('grass');
        }
        return;
      }
      
      if (key === ' ') {
        this.keys.space = true;
        // Fly mode double tap space check (Creative mode only)
        if (this.engine.gameMode === 'creative') {
          const now = performance.now();
          if (now - this.lastSpaceTime < 280) {
            this.isFlying = !this.isFlying;
            this.velocity.y = 0;
          }
          this.lastSpaceTime = now;
        }
      }

      // Hotbar selection
      if (key >= '1' && key <= '9') {
        const slotIdx = parseInt(key) - 1;
        this.selectHotbarSlot(slotIdx);
      }

      // Open Inventory
      if (key === 'e') {
        e.preventDefault();
        this.engine.openInventory('screen-inventory');
      }

      // F5 Third Person Camera Toggle (1st person -> 3rd person back -> 3rd person front)
      if (e.key === 'F5' || key === 'f5') {
        e.preventDefault();
        this.cameraMode = (this.cameraMode + 1) % 3;
        if (this.zuzuWorldModel) {
          this.zuzuWorldModel.mesh.visible = (this.cameraMode !== 0);
        }
      }
    };

    this.boundKeyUp = (e) => {
      const key = e.key.toLowerCase();
      if (key === 'w') this.keys.w = false;
      if (key === 'a') this.keys.a = false;
      if (key === 's') this.keys.s = false;
      if (key === 'd') this.keys.d = false;
      if (key === 'shift') this.keys.shift = false;
      if (key === 'control') {
        this.keys.ctrl = false;
        this.isSprinting = false;
      }
      if (key === ' ') this.keys.space = false;
    };

    this.boundWheel = (e) => {
      if (this.engine.gameState !== 'playing') return;
      if (Math.abs(e.deltaY) < 1) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const nextIdx = (this.selectedHotbarIndex + dir + 9) % 9;
      this.selectHotbarSlot(nextIdx);
    };

    this.boundDblClick = (e) => {
      if (this.engine.gameState === 'playing') {
        this.isSprinting = true;
      }
    };

    this.boundMouseDown = (e) => {
      // Only intercept mouse clicks during active 3D gameplay!
      // Otherwise inventory right-click drop/split and UI menus get swallowed.
      if (this.engine.gameState !== 'playing') return;

      if (e.button === 2) {
        e.preventDefault();
        e.stopPropagation();
      }

      if (e.button === 0) {
        // Left Click: Check painting hit, bicycle hit, mob hit, then mine
        const hitPainting = this.engine.paintings?.checkPaintingClick(this.engine.camera, 4.5);
        if (hitPainting) {
          this.engine.paintings.breakPainting(hitPainting.painting);
          return;
        }
        const hitBicycle = this.engine.bicycles?.checkBicycleClick(this.engine.camera, 4.5);
        if (hitBicycle) {
          this.engine.bicycles.removeBicycle(hitBicycle);
          return;
        }
        const hitMob = this.engine.mobs?.checkMobHit(this.engine.camera, 4.5);
        if (hitMob) {
          this.attackMob(hitMob);
        } else {
          this.startMining();
        }
      } else if (e.button === 2) {
        // Right Click: Place block / Eat / Interact
        this.handleRightClick();
      }
    };

    this.boundMouseUp = (e) => {
      if (e.button === 2) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (e.button === 0) {
        this.stopMining();
      }
    };

    this.boundContextMenu = (e) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    window.addEventListener('keydown', this.boundKeyDown);
    window.addEventListener('keyup', this.boundKeyUp);
    window.addEventListener('dblclick', this.boundDblClick);
    window.addEventListener('wheel', this.boundWheel, { passive: true });
    window.addEventListener('mousedown', this.boundMouseDown, { capture: true });
    window.addEventListener('mouseup', this.boundMouseUp, { capture: true });
    window.addEventListener('contextmenu', this.boundContextMenu, { capture: true });
    document.addEventListener('contextmenu', this.boundContextMenu, { capture: true });
    document.body.addEventListener('contextmenu', this.boundContextMenu, { capture: true });
  }

  selectHotbarSlot(index) {
    this.selectedHotbarIndex = index;
    const hotbarSlots = document.querySelectorAll('.hotbar-slot');
    hotbarSlots.forEach((slot, i) => {
      if (i === index) slot.classList.add('active');
      else slot.classList.remove('active');
    });
  }

  attackMob(mob) {
    if (!mob || mob.isDead) return;

    const activeItem = this.engine.inventory.hotbar[this.selectedHotbarIndex];
    let damage = 1;
    if (activeItem) {
      if (activeItem.id === 'iron_sword') damage = 6;
      else if (activeItem.id === 'iron_axe') damage = 5;
      else if (activeItem.id === 'iron_pickaxe') damage = 4;
    }

    mob.takeDamage(damage, this);
    this.animateWeaponSwing();
  }

  animateWeaponSwing() {
    const hotbarElem = document.querySelector('.hotbar-slot.active');
    if (hotbarElem) {
      hotbarElem.style.transform = 'scale(0.85) rotate(-15deg)';
      setTimeout(() => {
        hotbarElem.style.transform = 'none';
      }, 150);
    }
  }

  startMining() {
    const ray = this.engine.physics.getLookBlock(this.engine.camera, 5);
    if (!ray) return;

    this.isMining = true;
    this.mineTarget = ray.target;
    this.mineTimer = 0;

    const bid = this.engine.world.getBlock(ray.target.x, ray.target.y, ray.target.z);
    
    // Creative mode: Instant break
    if (this.engine.gameMode === 'creative') {
      this.breakTargetBlock();
      this.isMining = false;
      return;
    }

    // Determine block breaking durability (time in ms)
    switch (bid) {
      case BLOCK.LEAVES:
      case BLOCK.CHERRY_LEAVES:
      case BLOCK.PINE_LEAVES:
      case BLOCK.JUNGLE_LEAVES:
      case BLOCK.FLOWER_RED:
      case BLOCK.FLOWER_YELLOW:
      case BLOCK.FLOWER_BLUE:
      case BLOCK.FLOWER_PINK:
      case BLOCK.TORCH:
      case BLOCK.COPPER_WIRE:
      case BLOCK.BUTTON:
      case BLOCK.LEVER:
        this.mineDurability = 120; break;
      case BLOCK.SLIME_BLOCK:
        this.mineDurability = 80; break;
      case BLOCK.GRASS:
      case BLOCK.SNOW_GRASS:
      case BLOCK.DIRT:
      case BLOCK.SAND:
      case BLOCK.SNOW:
        this.mineDurability = 320; break;
      case BLOCK.GLASS:
      case BLOCK.ICE:
        this.mineDurability = 280; break;
      case BLOCK.WOOD:
      case BLOCK.CHERRY_WOOD:
      case BLOCK.PINE_WOOD:
      case BLOCK.JUNGLE_WOOD:
      case BLOCK.PLANKS:
      case BLOCK.CHAIR:
      case BLOCK.TABLE:
      case BLOCK.BENCH:
      case BLOCK.CHEST:
      case BLOCK.CRAFTING_TABLE:
        this.mineDurability = 720; break;
      case BLOCK.COBBLESTONE:
      case BLOCK.MOSSY_COBBLE:
      case BLOCK.STONE:
      case BLOCK.GLOW_BLOCK:
      case BLOCK.GLOW_BLOCK_ON:
      case BLOCK.LANTERN:
      case BLOCK.LANTERN_ON:
        this.mineDurability = 1250; break;
      default:
        this.mineDurability = 500;
    }

    // Apply tool speed bonuses!
    const held = this.engine.inventory?.hotbar[this.selectedHotbarIndex]?.id;
    const isStone = bid === BLOCK.STONE || bid === BLOCK.COBBLESTONE || bid === BLOCK.MOSSY_COBBLE || bid === BLOCK.GLOW_BLOCK || bid === BLOCK.GLOW_BLOCK_ON || bid === BLOCK.LANTERN || bid === BLOCK.LANTERN_ON;
    const isWood = bid === BLOCK.WOOD || bid === BLOCK.CHERRY_WOOD || bid === BLOCK.PINE_WOOD || bid === BLOCK.JUNGLE_WOOD || bid === BLOCK.PLANKS || bid === BLOCK.CHAIR || bid === BLOCK.TABLE || bid === BLOCK.BENCH || bid === BLOCK.CHEST || bid === BLOCK.CRAFTING_TABLE;
    const isSoft = bid === BLOCK.DIRT || bid === BLOCK.GRASS || bid === BLOCK.SNOW_GRASS || bid === BLOCK.SAND || bid === BLOCK.SNOW;
    if (held === 'iron_pickaxe' && isStone) this.mineDurability *= 0.32;
    else if (held === 'iron_axe' && isWood) this.mineDurability *= 0.35;
    else if (held === 'iron_shovel' && isSoft) this.mineDurability *= 0.35;

    // Show block progress element
    const container = document.getElementById('break-progress-container');
    const bar = document.getElementById('break-progress-bar');
    if (container) container.classList.remove('hidden');
    if (bar) bar.style.width = '0%';
  }

  stopMining() {
    this.isMining = false;
    this.mineTarget = null;
    const container = document.getElementById('break-progress-container');
    if (container) container.classList.add('hidden');
  }

  breakTargetBlock() {
    if (!this.mineTarget) return;

    const world = this.engine.world;
    const x = this.mineTarget.x;
    const y = this.mineTarget.y;
    const z = this.mineTarget.z;

    const bid = world.getBlock(x, y, z);

    // Break the block
    world.setBlock(x, y, z, BLOCK.AIR, true);
    this.engine.sounds.playBreak();

    // Remove any attached paintings hanging on this block
    if (this.engine.paintings?.removePaintingsOnBlock) {
      this.engine.paintings.removePaintingsOnBlock(x, y, z);
    }

    // Spawn satisfying voxel crumble particles!
    if (this.engine.spawnBlockBreakParticles) {
      this.engine.spawnBlockBreakParticles(x + 0.5, y + 0.5, z + 0.5, bid, 14);
    }

    // If it's a bed block, also break the other half
    if (bid === BLOCK.BED_HEAD || bid === BLOCK.BED_FOOT) {
      const targetPartner = bid === BLOCK.BED_HEAD ? BLOCK.BED_FOOT : BLOCK.BED_HEAD;
      const neighbors = [
        { x: x + 1, y: y, z: z },
        { x: x - 1, y: y, z: z },
        { x: x, y: y, z: z + 1 },
        { x: x, y: y, z: z - 1 }
      ];
      for (const n of neighbors) {
        if (world.getBlock(n.x, n.y, n.z) === targetPartner) {
          world.setBlock(n.x, n.y, n.z, BLOCK.AIR, true);
          break;
        }
      }
    }

    // Drop block as item in survival or story mode (unified exact drop mapping!)
    if (this.engine.gameMode === 'survival' || this.engine.gameMode === 'story') {
      const droppedItemId = this.engine.getDropItemIdForBlock
        ? this.engine.getDropItemIdForBlock(bid)
        : null;

      if (droppedItemId) {
        this.engine.spawnItemDrop(x + 0.5, y + 0.5, z + 0.5, droppedItemId, 0.25);
      }
    }
  }

  handleRightClick() {
    // 0. Check Painting interaction (cycle artwork)
    const paintingHit = this.engine.paintings?.checkPaintingClick(this.engine.camera, 5.0);
    if (paintingHit) {
      this.engine.paintings.cycleArtwork(paintingHit.painting);
      return;
    }

    // 0.1 Check Bicycle interaction (mount)
    const bicycleHit = this.engine.bicycles?.checkBicycleClick(this.engine.camera, 4.5);
    if (bicycleHit) {
      bicycleHit.mount(this);
      return;
    }

    // 1. FIRST PRIORITY: Check if interacting with a Villager (NPC Interaction)
    const villagerHit = this.engine.mobs?.checkMobClick(this.engine.camera, 6.0);
    if (villagerHit) {
      // If villager is currently sleeping, wake them up to converse!
      if (villagerHit.isSleeping) {
        villagerHit.isSleeping = false;
        villagerHit.mesh.rotation.set(0, Math.random() * Math.PI * 2, 0);
        villagerHit.position.y += 0.35;
        villagerHit.mesh.position.copy(villagerHit.position);
      }
      this.engine.inventory.activeVillager = villagerHit;
      this.engine.openInventory('screen-trading', true);
      this.engine.inventory.renderTrades();
      return;
    }

    const ray = this.engine.physics.getLookBlock(this.engine.camera, 5);
    if (!ray) return;

    const x = ray.target.x;
    const y = ray.target.y;
    const z = ray.target.z;

    const bid = this.engine.world.getBlock(x, y, z);

    // 1. Check if clicking on interactive workstation blocks
    if (bid === BLOCK.CHEST) {
      this.engine.openInventory('screen-chest');
      // Set active chest pointer
      this.engine.inventory.activeChestCoords = `${x},${y},${z}`;
      this.engine.inventory.renderChest();
      return;
    }
    
    if (bid === BLOCK.CRAFTING_TABLE) {
      this.engine.openInventory('screen-crafting-3x3');
      return;
    }

    if (bid === BLOCK.CHAIR) {
      // Sit on chair / Stand up
      if (this.isSitting) {
        this.isSitting = false;
        this.sittingChairPos = null;
        this.position.y += 0.5;
        this.engine.showToast('Stood up from chair.');
      } else {
        this.isSitting = true;
        this.sittingChairPos = { x: x + 0.5, y: y + 0.55, z: z + 0.5 };
        this.position.set(this.sittingChairPos.x, this.sittingChairPos.y, this.sittingChairPos.z);
        this.velocity.set(0, 0, 0);
        this.engine.showToast('🪑 Sitting on chair. Press Space or Shift to stand up!');
      }
      return;
    }

    if (bid === BLOCK.BENCH) {
      // Sit on park bench / Stand up (Double seating!)
      if (this.isSitting) {
        this.isSitting = false;
        this.sittingChairPos = null;
        this.position.y += 0.5;
        this.engine.showToast('Stood up from bench.');
        const companion = this.engine.mobs?.activeCompanion;
        if (companion?.isSittingOnBench) {
          companion.standUpFromBench();
        }
      } else {
        // Bench runs along X axis: Left seat (x + 0.28) and Right seat (x + 0.72)
        const isLeftSeat = (ray.point ? ray.point.x - x : 0.4) < 0.5;
        const seatX = isLeftSeat ? x + 0.28 : x + 0.72;
        const otherSeatX = isLeftSeat ? x + 0.72 : x + 0.28;

        this.isSitting = true;
        this.sittingChairPos = { x: seatX, y: y + 0.55, z: z + 0.50, isBench: true };
        this.position.set(this.sittingChairPos.x, this.sittingChairPos.y, this.sittingChairPos.z);
        this.velocity.set(0, 0, 0);
        this.engine.showToast('🪑 Seated on park bench. Two can sit together! Press Space or Shift to stand.');

        // Invite active companion or nearest villager to sit in adjacent seat!
        const companion = this.engine.mobs?.activeCompanion;
        if (companion && !companion.isDead && companion.position.distanceTo(this.position) < 14) {
          companion.sitOnBench(otherSeatX, y + 0.55, z + 0.50);
          this.engine.showToast(`🪑 ${companion.name} sat down beside you on the bench!`, '#fbbf24');
        } else {
          const nearestVillager = this.engine.mobs?.findNearestVillager(this.position, 6.0);
          if (nearestVillager) {
            nearestVillager.sitOnBench(otherSeatX, y + 0.55, z + 0.50);
            this.engine.showToast(`🪑 ${nearestVillager.name} joined you on the bench!`, '#a7f3d0');
          }
        }
      }
      return;
    }

    if (bid === BLOCK.BED_HEAD || bid === BLOCK.BED_FOOT) {
      // 1. Bed location becomes player's spawn point!
      this.spawnPoint = { x: x + 0.5, y: y + 1.0, z: z + 0.5 };
      if (this.engine.showToast) {
        this.engine.showToast(`🛏️ Respawn point set to [${Math.floor(x)}, ${Math.floor(y)}, ${Math.floor(z)}]`, '#38bdf8');
      }

      // 2. Sleep interaction (skips night)
      const isNight = this.engine.timeOfDay > 18000 || this.engine.timeOfDay < 6000;
      if (isNight) {
        this.engine.timeOfDay = 6000; // Reset to 6:00 AM (Sunrise)
        this.health = 20; // Heal fully
        this.hunger = 20; // Feed fully
        this.updateHUD();
        this.engine.unlockAchievement('sleep');

        const textOverlay = document.createElement('div');
        textOverlay.style.position = 'absolute';
        textOverlay.style.top = '25%';
        textOverlay.style.left = '50%';
        textOverlay.style.transform = 'translate(-50%, -50%)';
        textOverlay.style.backgroundColor = 'rgba(0,0,0,0.85)';
        textOverlay.style.border = '4px solid #fff';
        textOverlay.style.color = '#ffff55';
        textOverlay.style.padding = '15px 30px';
        textOverlay.style.fontFamily = "'VT323', monospace";
        textOverlay.style.fontSize = '32px';
        textOverlay.style.zIndex = '999';
        textOverlay.textContent = 'Sleeping... Respawn Point Set & Night Skipped!';
        document.body.appendChild(textOverlay);

        setTimeout(() => { textOverlay.remove(); }, 2500);
      } else {
        const textOverlay = document.createElement('div');
        textOverlay.style.position = 'absolute';
        textOverlay.style.top = '25%';
        textOverlay.style.left = '50%';
        textOverlay.style.transform = 'translate(-50%, -50%)';
        textOverlay.style.backgroundColor = 'rgba(0,0,0,0.85)';
        textOverlay.style.border = '4px solid #38bdf8';
        textOverlay.style.color = '#38bdf8';
        textOverlay.style.padding = '15px 30px';
        textOverlay.style.fontFamily = "'VT323', monospace";
        textOverlay.style.fontSize = '30px';
        textOverlay.style.zIndex = '999';
        textOverlay.textContent = `Respawn Point Set! (${Math.floor(x)}, ${Math.floor(y)}, ${Math.floor(z)}) • You can only sleep at night`;
        document.body.appendChild(textOverlay);

        setTimeout(() => { textOverlay.remove(); }, 2000);
      }
      return;
    }

    // Check if right clicking interactive TNT, Lever, or Button blocks!
    const targetBlockId = this.engine.world.getBlock(ray.target.x, ray.target.y, ray.target.z);
    if (targetBlockId === BLOCK.TNT) {
      this.engine.igniteTNT(ray.target.x, ray.target.y, ray.target.z);
      return;
    }
    if (targetBlockId === BLOCK.LEVER) {
      this.engine.toggleLever(ray.target.x, ray.target.y, ray.target.z);
      return;
    }
    if (targetBlockId === BLOCK.BUTTON) {
      this.engine.pressButton(ray.target.x, ray.target.y, ray.target.z);
      return;
    }
    if (targetBlockId === BLOCK.LANTERN || targetBlockId === BLOCK.LANTERN_ON) {
      this.engine.toggleLantern(ray.target.x, ray.target.y, ray.target.z);
      return;
    }
    if (targetBlockId === BLOCK.GLOW_BLOCK || targetBlockId === BLOCK.GLOW_BLOCK_ON) {
      this.engine.toggleGlowBlock(ray.target.x, ray.target.y, ray.target.z);
      return;
    }

    // 2. Check if right clicking to eat food!
    const activeItem = this.engine.inventory.hotbar[this.selectedHotbarIndex];
    if (activeItem) {
      const foodHeal = {
        'bread': 5,
        'raw_beef': 3,
        'cooked_beef': 8,
        'raw_mutton': 2,
        'cooked_mutton': 6,
        'raw_chicken': 2,
        'cooked_chicken': 6,
        'rotten_flesh': 2
      };
      if (foodHeal[activeItem.id] !== undefined) {
        if (this.hunger < 20) {
          this.hunger = Math.min(20, this.hunger + foodHeal[activeItem.id]);
          this.updateHUD();
          this.engine.sounds.playEat();
          this.engine.unlockAchievement('eat');
          if (this.engine.gameMode === 'survival' || this.engine.gameMode === 'story') {
            this.engine.inventory.removeHotbarItem(this.selectedHotbarIndex, 1);
          }
        }
        return;
      }

      if (activeItem.id === 'mystic_book') {
        this.engine.triggerVictoryEnding();
        return;
      }

      // Check Spawn Eggs
      if (activeItem.id.startsWith('spawn_egg_')) {
        const mobType = activeItem.id.replace('spawn_egg_', '');
        const sx = ray.place.x + 0.5;
        const sy = ray.place.y;
        const sz = ray.place.z + 0.5;
        
        if (mobType === 'zombie') this.engine.mobs.spawnZombie(sx, sy, sz);
        else if (mobType === 'skeleton') this.engine.mobs.spawnSkeleton(sx, sy, sz);
        else if (mobType === 'spider') this.engine.mobs.spawnSpider(sx, sy, sz);
        else if (mobType === 'cow') this.engine.mobs.spawnCow(sx, sy, sz);
        else if (mobType === 'sheep') this.engine.mobs.spawnSheep(sx, sy, sz);
        else if (mobType === 'chicken') this.engine.mobs.spawnChicken(sx, sy, sz);

        if (this.engine.gameMode === 'survival' || this.engine.gameMode === 'story') {
          this.engine.inventory.removeHotbarItem(this.selectedHotbarIndex, 1);
        }
        return;
      }

      // Check placing Painting item on a wall
      if (activeItem.id === 'painting' && ray.normal) {
        const placed = this.engine.paintings?.placePainting(ray.target.x, ray.target.y, ray.target.z, ray.normal);
        if (placed && (this.engine.gameMode === 'survival' || this.engine.gameMode === 'story')) {
          this.engine.inventory.removeHotbarItem(this.selectedHotbarIndex, 1);
        }
        return;
      }

      // Check placing Bicycle on the ground
      if (activeItem.id === 'bicycle') {
        const lookDir = new THREE.Vector3();
        this.engine.camera.getWorldDirection(lookDir);
        const yaw = Math.atan2(lookDir.x, lookDir.z);
        this.engine.bicycles?.spawnBicycle(ray.place.x + 0.5, ray.place.y + 0.05, ray.place.z + 0.5, yaw);
        if (this.engine.gameMode === 'survival' || this.engine.gameMode === 'story') {
          this.engine.inventory.removeHotbarItem(this.selectedHotbarIndex, 1);
        }
        if (this.engine.sounds?.playPlace) this.engine.sounds.playPlace();
        if (this.engine.showToast) this.engine.showToast('🚲 Bicycle placed! Right-click to ride.', '#38bdf8');
        return;
      }
    }

    if (!activeItem) return;

    // Convert item ID back to BLOCK ID
    const blockIdToPlace = this.getItemBlockId(activeItem.id);
    if (blockIdToPlace === BLOCK.AIR) return;

    const px = ray.place.x;
    const py = ray.place.y;
    const pz = ray.place.z;

    // Check if new placed block will intersect with the player's bounding box
    const halfW = this.width / 2;
    const playerBox = new THREE.Box3(
      new THREE.Vector3(this.position.x - halfW, this.position.y, this.position.z - halfW),
      new THREE.Vector3(this.position.x + halfW, this.position.y + this.height, this.position.z + halfW)
    );
    const placeBox = new THREE.Box3(
      new THREE.Vector3(px, py, pz),
      new THREE.Vector3(px + 1, py + 1, pz + 1)
    );

    const targetDef = BLOCK_DEFS[blockIdToPlace];
    const isFullCube = targetDef && targetDef.solid && !targetDef.isCustomMesh && !targetDef.transparent;
    if (isFullCube && playerBox.intersectsBox(placeBox)) {
      return; // Can't suffocate yourself in full solid blocks!
    }

    // Place block
    if (blockIdToPlace === BLOCK.BED_HEAD) {
      // Determine direction of bed foot
      const dir = new THREE.Vector3();
      this.engine.camera.getWorldDirection(dir);
      let fx = px;
      let fz = pz;
      if (Math.abs(dir.x) > Math.abs(dir.z)) {
        if (dir.x > 0) fx = px - 1;
        else fx = px + 1;
      } else {
        if (dir.z > 0) fz = pz - 1;
        else fz = pz + 1;
      }

      // Check if neighboring foot block is within bounds and doesn't intersect player
      const footBox = new THREE.Box3(
        new THREE.Vector3(fx, py, fz),
        new THREE.Vector3(fx + 1, py + 1, fz + 1)
      );
      if (playerBox.intersectsBox(footBox)) {
        return; // Don't place on top of yourself!
      }

      // Place head and foot
      this.engine.world.setBlock(px, py, pz, BLOCK.BED_HEAD, true);
      this.engine.world.setBlock(fx, py, fz, BLOCK.BED_FOOT, true);
    } else {
      this.engine.world.setBlock(px, py, pz, blockIdToPlace, true);
    }

    // Play place sound effect
    this.engine.sounds.playPlace();
    if (activeItem.id.includes('flower') || activeItem.id === 'wheat') {
      this.engine.unlockAchievement('farm');
    }

    // Consume item in survival / story
    if (this.engine.gameMode === 'survival' || this.engine.gameMode === 'story') {
      this.engine.inventory.removeHotbarItem(this.selectedHotbarIndex, 1);
    }
  }

  getItemBlockId(itemId) {
    if (itemId === 'grass_block') return BLOCK.GRASS;
    if (itemId === 'dirt') return BLOCK.DIRT;
    if (itemId === 'stone') return BLOCK.STONE;
    if (itemId === 'cobblestone') return BLOCK.COBBLESTONE;
    if (itemId === 'wood_log') return BLOCK.WOOD;
    if (itemId === 'leaves') return BLOCK.LEAVES;
    if (itemId === 'sand') return BLOCK.SAND;
    if (itemId === 'water') return BLOCK.WATER;
    if (itemId === 'glass') return BLOCK.GLASS;
    if (itemId === 'crafting_table') return BLOCK.CRAFTING_TABLE;
    if (itemId === 'chest') return BLOCK.CHEST;
    if (itemId === 'wooden_planks') return BLOCK.PLANKS;
    if (itemId === 'bed') return BLOCK.BED_HEAD;
    if (itemId === 'cherry_leaves') return BLOCK.CHERRY_LEAVES;
    if (itemId === 'cherry_log') return BLOCK.CHERRY_WOOD;
    if (itemId === 'red_flower') return BLOCK.FLOWER_RED;
    if (itemId === 'yellow_flower') return BLOCK.FLOWER_YELLOW;
    if (itemId === 'blue_flower') return BLOCK.FLOWER_BLUE;
    if (itemId === 'pink_flower') return BLOCK.FLOWER_PINK;
    if (itemId === 'torch') return BLOCK.TORCH;
    if (itemId === 'tnt') return BLOCK.TNT;
    if (itemId === 'copper_wire' || itemId === 'redstone_wire' || itemId === 'redstone_dust') return BLOCK.COPPER_WIRE;
    if (itemId === 'lever') return BLOCK.LEVER;
    if (itemId === 'button') return BLOCK.BUTTON;
    if (itemId === 'snow_grass') return BLOCK.SNOW_GRASS;
    if (itemId === 'snow_block' || itemId === 'snow') return BLOCK.SNOW;
    if (itemId === 'ice') return BLOCK.ICE;
    if (itemId === 'pine_log') return BLOCK.PINE_WOOD;
    if (itemId === 'pine_leaves') return BLOCK.PINE_LEAVES;
    if (itemId === 'jungle_log') return BLOCK.JUNGLE_WOOD;
    if (itemId === 'jungle_leaves') return BLOCK.JUNGLE_LEAVES;
    if (itemId === 'mossy_cobblestone') return BLOCK.MOSSY_COBBLE;
    if (itemId === 'lantern' || itemId === 'lantern_on') return BLOCK.LANTERN_ON;
    if (itemId === 'glow_block' || itemId === 'glow_block_on' || itemId === 'sea_lantern') return BLOCK.GLOW_BLOCK_ON;
    if (itemId === 'slime_block' || itemId === 'slime') return BLOCK.SLIME_BLOCK;
    if (itemId === 'chair' || itemId === 'wooden_chair') return BLOCK.CHAIR;
    if (itemId === 'dining_table' || itemId === 'table') return BLOCK.TABLE;
    if (itemId === 'bench' || itemId === 'park_bench') return BLOCK.BENCH;
    return BLOCK.AIR;
  }

  takeDamage(amount, reason = "Died") {
    if (this.engine.gameMode === 'creative' || this.isDead) return;
    
    this.health = Math.max(0, this.health - amount);
    this.updateHUD();
    this.engine.triggerDamageFlash?.();
    this.engine.addCameraShake?.(Math.min(0.4, amount * 0.04));

    if (this.health <= 0) {
      this.isDead = true;
      this.engine.triggerGameOver(reason);
    }
  }

  update(delta) {
    if (this.isDead) return;

    if (this.isRidingBicycle && this.ridingBicycle) {
      return;
    }

    const cameraObj = this.engine.controls.getObject();

    // Check Sitting State
    if (this.isSitting && this.sittingChairPos) {
      if (this.keys.space || this.keys.shift || this.keys.w || this.keys.s || this.keys.a || this.keys.d) {
        const wasBench = this.sittingChairPos.isBench;
        this.isSitting = false;
        this.sittingChairPos = null;
        this.position.y += 0.45;
        if (this.zuzuWorldModel?.resetPose) this.zuzuWorldModel.resetPose();
        this.engine.showToast(wasBench ? 'Stood up from bench.' : 'Stood up from chair.');
        if (wasBench) {
          const companion = this.engine.mobs?.activeCompanion;
          if (companion?.isSittingOnBench) {
            companion.standUpFromBench();
          }
        }
      } else {
        // Firmly seated on chair
        this.position.set(this.sittingChairPos.x, this.sittingChairPos.y, this.sittingChairPos.z);
        this.velocity.set(0, 0, 0);
        cameraObj.position.copy(this.position);
        cameraObj.position.y += 1.25;

        if (this.zuzuWorldModel) {
          this.zuzuWorldModel.mesh.position.set(this.sittingChairPos.x, this.sittingChairPos.y - 0.55, this.sittingChairPos.z);
          const lookDir = new THREE.Vector3();
          this.engine.camera.getWorldDirection(lookDir);
          this.zuzuWorldModel.mesh.rotation.set(0, Math.atan2(lookDir.x, lookDir.z), 0);
          if (this.zuzuWorldModel.setSittingPose) {
            this.zuzuWorldModel.setSittingPose();
          }
          if (this.cameraMode === 1) {
            this.zuzuWorldModel.mesh.visible = true;
            cameraObj.position.sub(lookDir.clone().multiplyScalar(3.0));
            cameraObj.position.y += 0.2;
          } else if (this.cameraMode === 2) {
            this.zuzuWorldModel.mesh.visible = true;
            cameraObj.position.add(lookDir.clone().multiplyScalar(2.4));
            cameraObj.position.y += 0.2;
          } else {
            this.zuzuWorldModel.mesh.visible = false;
          }
        }
        return;
      }
    }

    // Apply movement controls
    const velocity = this.velocity;
    const speed = this.isSprinting ? this.sprintSpeed : this.speed;
    
    // Direction vectors matching looking angle
    const forwardVec = new THREE.Vector3(0, 0, -1).applyQuaternion(cameraObj.quaternion);
    const rightVec = new THREE.Vector3(1, 0, 0).applyQuaternion(cameraObj.quaternion);
    
    // Flat movement project on ground plane
    forwardVec.y = 0; forwardVec.normalize();
    rightVec.y = 0; rightVec.normalize();

    let moveX = 0;
    let moveZ = 0;

    if (this.keys.w) { moveX += forwardVec.x; moveZ += forwardVec.z; }
    if (this.keys.s) { moveX -= forwardVec.x; moveZ -= forwardVec.z; }
    if (this.keys.a) { moveX -= rightVec.x; moveZ -= rightVec.z; }
    if (this.keys.d) { moveX += rightVec.x; moveZ += rightVec.z; }

    const inputMag = Math.sqrt(moveX * moveX + moveZ * moveZ);
    if (inputMag > 0) {
      velocity.x = (moveX / inputMag) * speed;
      velocity.z = (moveZ / inputMag) * speed;
    } else {
      velocity.x = 0;
      velocity.z = 0;
      if (!this.keys.ctrl) this.isSprinting = false;
    }

    // Detect swimming in water reliably across feet, waist, chest & eye level
    const wasInWater = this.inWater;
    const pxf = Math.floor(this.position.x);
    const pzf = Math.floor(this.position.z);
    const feetBid = this.engine.world.getBlock(pxf, Math.floor(this.position.y + 0.08), pzf);
    const waistBid = this.engine.world.getBlock(pxf, Math.floor(this.position.y + 0.65), pzf);
    const chestBid = this.engine.world.getBlock(pxf, Math.floor(this.position.y + 1.15), pzf);
    const eyeBid = this.engine.world.getBlock(pxf, Math.floor(this.position.y + 1.55), pzf);
    const waterAbove = this.engine.world.getBlock(pxf, Math.floor(this.position.y + 1.85), pzf) === BLOCK.WATER;
    this.inWater = (feetBid === BLOCK.WATER || waistBid === BLOCK.WATER || chestBid === BLOCK.WATER || eyeBid === BLOCK.WATER);
    const eyeInWater = (eyeBid === BLOCK.WATER);

    // Update subtle underwater blue screen tint
    if (this.engine.setUnderwaterTint) {
      this.engine.setUnderwaterTint(eyeInWater);
    }

    // Y flying / swimming controls vs gravity
    if (this.isFlying) {
      velocity.y = 0;
      if (this.keys.space) velocity.y = speed;
      if (this.keys.shift) velocity.y = -speed;
      this.fallStartY = null;
    } else if (this.inWater) {
      this.fallStartY = null;

      // Soft splash brake when falling into water from air (prevents plunging straight down!)
      if (!wasInWater && velocity.y < -4.0) {
        velocity.y = -3.0;
        this.engine.sounds?.playStep?.('grass');
      }

      // Slightly slower horizontal swim speed
      if (inputMag > 0) {
        velocity.x *= 0.82;
        velocity.z *= 0.82;
      }

      if (this.keys.space) {
        // Check if player is pushing against a solid shoreline block to auto-hop out onto land!
        let pushingShore = false;
        if (inputMag > 0 && !waterAbove) {
          const ax = Math.floor(this.position.x + (moveX / inputMag) * 0.55);
          const az = Math.floor(this.position.z + (moveZ / inputMag) * 0.55);
          const bFeet = this.engine.world.getBlock(ax, Math.floor(this.position.y + 0.35), az);
          const bWaist = this.engine.world.getBlock(ax, Math.floor(this.position.y + 1.0), az);
          const bHead = this.engine.world.getBlock(ax, Math.floor(this.position.y + 2.0), az);
          const isSolid = (id) => !!BLOCK_DEFS[id]?.solid;
          if ((isSolid(bFeet) || isSolid(bWaist)) && !isSolid(bHead)) {
            pushingShore = true;
          }
        }

        if (pushingShore) {
          // Effortless Minecraft shoreline hop boost onto land!
          velocity.y = 8.8;
        } else {
          // Crisp, responsive upward swim velocity!
          velocity.y = Math.max(velocity.y, 0) + (5.2 - Math.max(velocity.y, 0)) * Math.min(1, delta * 14);
          if (velocity.y < 4.6) velocity.y = 4.6;
        }
      } else if (this.keys.shift) {
        // Smooth dive downward
        velocity.y = -4.6;
      } else {
        // Gentle neutral buoyancy bobbing (no sinking like a stone!)
        const targetBuoy = -0.35;
        velocity.y += (targetBuoy - velocity.y) * Math.min(1, delta * 6);
      }
    } else {
      // Jump
      if (this.keys.space && this.onGround) {
        velocity.y = this.jumpForce;
      }
    }

    // Dynamic sprint FOV boost (smooth, subtle cinematic speed feel)
    const baseFov = this.engine.graphics?.config?.fov || 75;
    const targetFov = (this.isSprinting && inputMag > 0) ? baseFov + 8 : baseFov;
    if (this.engine.camera && Math.abs(this.engine.camera.fov - targetFov) > 0.1) {
      this.engine.camera.fov += (targetFov - this.engine.camera.fov) * Math.min(1, delta * 10);
      this.engine.camera.updateProjectionMatrix();
    }

    // Call physics module solver
    const wasOnGround = this.onGround;
    this.onGround = this.engine.physics.applyMovement(
      this.position,
      velocity,
      this.width,
      this.height,
      delta,
      this.isFlying || this.inWater
    );

    // Apply camera position (offset camera eye level)
    cameraObj.position.copy(this.position);
    cameraObj.position.y += 1.6;

    const velocityMag = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);

    // Update In-Game 3D Zuzu Character Model
    if (this.zuzuWorldModel) {
      this.zuzuWorldModel.mesh.position.copy(this.position);

      const lookDir = new THREE.Vector3();
      this.engine.camera.getWorldDirection(lookDir);
      this.zuzuWorldModel.mesh.rotation.y = Math.atan2(lookDir.x, lookDir.z);

      const isMoving = velocityMag > 0.1;
      const isJumping = !this.onGround && !this.isFlying && !this.inWater;
      if (this.inWater && this.zuzuWorldModel.setSwimmingPose) {
        this.zuzuWorldModel.setSwimmingPose(delta, isMoving || this.keys.space);
      } else {
        if (wasInWater && this.zuzuWorldModel.resetPose) {
          this.zuzuWorldModel.resetPose();
        }
        this.zuzuWorldModel.mesh.rotation.x = 0;
        this.zuzuWorldModel.mesh.rotation.z = 0;
        this.zuzuWorldModel.update(delta, performance.now() / 1000, velocityMag, isMoving, isJumping, this.isMining);
      }

      // Live sync held item & armor with in-game model
      const activeItem = this.engine.inventory?.hotbar[this.selectedHotbarIndex];
      this.zuzuWorldModel.setHeldItem(activeItem ? activeItem.id : null);

      if (this.engine.inventory?.armor) {
        ['head', 'chest', 'legs', 'feet'].forEach(part => {
          this.zuzuWorldModel.setArmor(part, this.engine.inventory.armor[part]?.id || null);
        });
      }

      // Handle third person camera offsets
      if (this.cameraMode === 1) {
        // Third Person Behind
        this.zuzuWorldModel.mesh.visible = true;
        cameraObj.position.sub(lookDir.clone().multiplyScalar(3.2));
        cameraObj.position.y += 0.3;
      } else if (this.cameraMode === 2) {
        // Third Person Front (front view looking at Zuzu)
        this.zuzuWorldModel.mesh.visible = true;
        cameraObj.position.add(lookDir.clone().multiplyScalar(2.6));
        cameraObj.position.y += 0.2;
        this.engine.camera.lookAt(this.position.x, this.position.y + 1.2, this.position.z);
      } else {
        // First Person View
        this.zuzuWorldModel.mesh.visible = false;
      }
    }
    if (velocityMag > 0.05 && this.onGround && !this.isFlying) {
      if (!this.stepTimer) this.stepTimer = 0;
      this.stepTimer -= delta;
      if (this.stepTimer <= 0) {
        this.stepTimer = this.isSprinting ? 0.28 : 0.38;
        
        const bx = Math.floor(this.position.x);
        const by = Math.floor(this.position.y - 0.1);
        const bz = Math.floor(this.position.z);
        const bid = this.engine.world.getBlock(bx, by, bz);
        
        const mat = this.getStepMaterial(bid);
        this.engine.sounds.playStep(mat);
      }
    } else {
      this.stepTimer = 0;
    }

    // Fall damage calculation (TRUE peak airborne fall tracking!)
    if (!this.isFlying && !this.inWater && (this.engine.gameMode === 'survival' || this.engine.gameMode === 'story')) {
      if (!this.onGround && !this.justBouncedSlime) {
        if (this.fallStartY === null || this.position.y > this.fallStartY) {
          this.fallStartY = this.position.y;
        }
      } else if (this.onGround) {
        if (this.justBouncedSlime) {
          this.justBouncedSlime = false;
          this.fallStartY = null;
        } else if (this.fallStartY !== null) {
          const totalFall = this.fallStartY - this.position.y;
          this.fallStartY = null;
          if (totalFall > 4.0) {
            const dmg = Math.floor((totalFall - 3.5) * 1.4);
            if (dmg > 0) {
              this.takeDamage(dmg, "Fell from a high place");
            }
          }
        }
      }

      // Void death trigger
      if (this.position.y < -30) {
        this.takeDamage(20, "Fell out of the world");
      }
    } else {
      this.fallStartY = null;
    }

    // Update block mining timers
    if (this.isMining && this.mineTarget) {
      const ray = this.engine.physics.getLookBlock(this.engine.camera, 5);
      if (ray && ray.target.equals(this.mineTarget)) {
        this.mineTimer += delta * 1000;
        const pct = Math.min((this.mineTimer / this.mineDurability) * 100, 100);
        const bar = document.getElementById('break-progress-bar');
        if (bar) bar.style.width = `${pct}%`;

        if (this.mineTimer >= this.mineDurability) {
          this.breakTargetBlock();
          this.stopMining();
        }
      } else {
        this.stopMining();
      }
    }

    // Stats decay (Hunger & Health Regeneration) in Survival and Story modes
    if (!this.isFlying && (this.engine.gameMode === 'survival' || this.engine.gameMode === 'story')) {
      if (!this.hungerDecayTimer) this.hungerDecayTimer = 0;
      
      const activityMult = (this.isSprinting ? 2.5 : 1.0) * (inputMag > 0 ? 1.0 : 0.2);
      this.hungerDecayTimer += delta * activityMult;

      // Lose 1 hunger point every 14 seconds of activity
      if (this.hungerDecayTimer >= 14.0) {
        this.hungerDecayTimer = 0;
        if (this.hunger > 0) {
          this.hunger = Math.max(0, this.hunger - 1);
          this.updateHUD();
        }
      }

      // Starving damage
      if (!this.starveTimer) this.starveTimer = 0;
      if (this.hunger === 0) {
        this.starveTimer += delta;
        if (this.starveTimer >= 4.0) {
          this.starveTimer = 0;
          this.takeDamage(1, "Starved to death");
        }
      } else {
        this.starveTimer = 0;
      }

      // Health regeneration when full
      if (!this.regenTimer) this.regenTimer = 0;
      if (this.hunger >= 18 && this.health < 20) {
        this.regenTimer += delta;
        if (this.regenTimer >= 4.0) {
          this.regenTimer = 0;
          this.health = Math.min(20, this.health + 1);
          this.updateHUD();
        }
      } else {
        this.regenTimer = 0;
      }
    }
  }

  updateHUD() {
    const healthBar = document.getElementById('health-bar');
    const hungerBar = document.getElementById('hunger-bar');

    if (this.engine.gameMode === 'creative') {
      if (healthBar) healthBar.style.display = 'none';
      if (hungerBar) hungerBar.style.display = 'none';
      return;
    } else {
      if (healthBar) healthBar.style.display = 'flex';
      if (hungerBar) hungerBar.style.display = 'flex';
    }

    // 1. Health Bar
    if (healthBar) {
      healthBar.innerHTML = '';
      for (let i = 0; i < 10; i++) {
        let type = 'empty';
        if (this.health >= (i + 1) * 2) {
          type = 'full';
        } else if (this.health >= i * 2 + 1) {
          type = 'half';
        }
        
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = HEART_SVG[type];
        healthBar.appendChild(tempDiv.firstChild);
      }
    }

    // 2. Hunger Bar
    if (hungerBar) {
      hungerBar.innerHTML = '';
      for (let i = 0; i < 10; i++) {
        let type = 'empty';
        if (this.hunger >= (i + 1) * 2) {
          type = 'full';
        } else if (this.hunger >= i * 2 + 1) {
          type = 'half';
        }
        
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = FOOD_SVG[type];
        hungerBar.appendChild(tempDiv.firstChild);
      }
    }
  }

  getStepMaterial(bid) {
    if (bid === BLOCK.GRASS || bid === BLOCK.SNOW_GRASS || bid === BLOCK.SNOW || bid === BLOCK.LEAVES || bid === BLOCK.CHERRY_LEAVES || bid === BLOCK.PINE_LEAVES || bid === BLOCK.JUNGLE_LEAVES) return 'grass';
    if (bid === BLOCK.SAND) return 'sand';
    if (bid === BLOCK.STONE || bid === BLOCK.COBBLESTONE || bid === BLOCK.MOSSY_COBBLE || bid === BLOCK.ICE || bid === BLOCK.GLASS) return 'stone';
    return 'wood';
  }
}
