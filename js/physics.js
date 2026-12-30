import * as THREE from 'three';
import { BLOCK, BLOCK_DEFS } from './world.js?v=8';

export class Physics {
  constructor(engine) {
    this.engine = engine;
    this.gravity = -30; // Block units per sec squared
    this.terminalVelocity = -50;
    this._tempBox = new THREE.Box3();
    this._blockBox = new THREE.Box3();
    this._minVec = new THREE.Vector3();
    this._maxVec = new THREE.Vector3();
    this._rayDir = new THREE.Vector3();
    this._rayCurrent = new THREE.Vector3();
    this._prevBlock = new THREE.Vector3();
  }

  // Raycast from camera to select targeted block face (returns exact hit point + outward normal)
  getLookBlock(camera, maxDistance = 5) {
    const world = this.engine.world;
    if (!world || !camera) return null;

    const start = camera.position;
    const dir = this._rayDir;
    camera.getWorldDirection(dir);

    const current = this._rayCurrent.copy(start);
    const stepSize = 0.025;
    const steps = Math.ceil(maxDistance / stepSize);

    const prevBlockPos = this._prevBlock.set(
      Math.floor(start.x),
      Math.floor(start.y),
      Math.floor(start.z)
    );

    for (let i = 0; i < steps; i++) {
      current.addScaledVector(dir, stepSize);

      const bx = Math.floor(current.x);
      const by = Math.floor(current.y);
      const bz = Math.floor(current.z);

      const bid = world.getBlock(bx, by, bz);

      if (bid !== BLOCK.AIR && bid !== BLOCK.WATER) {
        const target = new THREE.Vector3(bx, by, bz);
        const place = prevBlockPos.clone();
        const normal = place.clone().sub(target);
        // Clamp normal strictly to dominant axis if diagonal step occurred
        if (Math.abs(normal.x) + Math.abs(normal.y) + Math.abs(normal.z) !== 1) {
          const cx = current.x - (bx + 0.5);
          const cy = current.y - (by + 0.5);
          const cz = current.z - (bz + 0.5);
          const ax = Math.abs(cx), ay = Math.abs(cy), az = Math.abs(cz);
          if (ax >= ay && ax >= az) normal.set(Math.sign(cx) || 1, 0, 0);
          else if (ay >= ax && ay >= az) normal.set(0, Math.sign(cy) || 1, 0);
          else normal.set(0, 0, Math.sign(cz) || 1);
          place.copy(target).add(normal);
        }

        const point = current.clone();
        return { target, place, normal, point, blockId: bid };
      }

      if (bx !== prevBlockPos.x || by !== prevBlockPos.y || bz !== prevBlockPos.z) {
        prevBlockPos.set(bx, by, bz);
      }
    }
    return null;
  }

  // Check if a bounding box overlaps with any solid voxel block in the world (allocation-free)
  checkCollision(box) {
    const world = this.engine.world;
    if (!world) return false;

    const eps = 1e-4;
    const minX = Math.floor(box.min.x + eps);
    const maxX = Math.floor(box.max.x - eps);
    const minY = Math.floor(box.min.y + eps);
    const maxY = Math.floor(box.max.y - eps);
    const minZ = Math.floor(box.min.z + eps);
    const maxZ = Math.floor(box.max.z - eps);

    for (let x = minX; x <= maxX; x++) {
      for (let y = minY; y <= maxY; y++) {
        for (let z = minZ; z <= maxZ; z++) {
          const bid = world.getBlock(x, y, z);
          const def = BLOCK_DEFS[bid];
          if (def && def.solid) {
            return true;
          }
        }
      }
    }
    return false;
  }

  // Update entity position with velocity, resolving collisions component-by-component
  applyMovement(position, velocity, width, height, delta, isFlying = false) {
    const halfW = width / 2;
    const entityBox = this._tempBox;

    // 1. Apply Gravity (if not flying)
    if (!isFlying) {
      velocity.y += this.gravity * delta;
      if (velocity.y < this.terminalVelocity) {
        velocity.y = this.terminalVelocity;
      }
    }

    let onGround = false;
    let bouncedOnSlime = false;

    // 2. Resolve Y Axis Movement
    position.y += velocity.y * delta;
    entityBox.set(
      this._minVec.set(position.x - halfW, position.y, position.z - halfW),
      this._maxVec.set(position.x + halfW, position.y + height, position.z + halfW)
    );

    if (this.checkCollision(entityBox)) {
      if (velocity.y < 0) {
        // Check if landing on a Slime Block (Trampoline effect!)
        const checkY = Math.floor(position.y - 0.05);
        const minBX = Math.floor(position.x - halfW * 0.75);
        const maxBX = Math.floor(position.x + halfW * 0.75);
        const minBZ = Math.floor(position.z - halfW * 0.75);
        const maxBZ = Math.floor(position.z + halfW * 0.75);

        let hitSlime = false;
        for (let bx = minBX; bx <= maxBX && !hitSlime; bx++) {
          for (let bz = minBZ; bz <= maxBZ; bz++) {
            if (this.engine.world && this.engine.world.getBlock(bx, checkY, bz) === BLOCK.SLIME_BLOCK) {
              hitSlime = true;
              break;
            }
          }
        }

        if (hitSlime) {
          const impactSpeed = Math.abs(velocity.y);
          const bounceVelocity = Math.max(14.0, impactSpeed * 0.9);
          position.y = Math.ceil(position.y) + 0.06;
          velocity.y = bounceVelocity;
          onGround = false;
          bouncedOnSlime = true;

          if (this.engine.sounds && typeof this.engine.sounds.playBounce === 'function') {
            this.engine.sounds.playBounce();
          }
          if (this.engine.spawnBlockBreakParticles) {
            this.engine.spawnBlockBreakParticles(position.x, position.y, position.z, BLOCK.SLIME_BLOCK, 10);
          }
        } else {
          position.y = Math.ceil(position.y);
          velocity.y = 0;
          onGround = true;
        }
      } else if (velocity.y > 0) {
        position.y = Math.floor(position.y + height) - height - 0.005;
        velocity.y = 0;
      }
    }

    // Track slime bounce flag for fall damage cancellation
    if (bouncedOnSlime && this.engine.player && position === this.engine.player.position) {
      this.engine.player.fallStartY = null;
      this.engine.player.justBouncedSlime = true;
    }

    // 3. Resolve X Axis Movement
    position.x += velocity.x * delta;
    entityBox.set(
      this._minVec.set(position.x - halfW, position.y, position.z - halfW),
      this._maxVec.set(position.x + halfW, position.y + height, position.z + halfW)
    );
    if (this.checkCollision(entityBox)) {
      position.x -= velocity.x * delta;
      velocity.x = 0;
    }

    // 4. Resolve Z Axis Movement
    position.z += velocity.z * delta;
    entityBox.set(
      this._minVec.set(position.x - halfW, position.y, position.z - halfW),
      this._maxVec.set(position.x + halfW, position.y + height, position.z + halfW)
    );
    if (this.checkCollision(entityBox)) {
      position.z -= velocity.z * delta;
      velocity.z = 0;
    }

    return onGround;
  }
}
