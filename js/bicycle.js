import * as THREE from 'three';
import { BLOCK } from './world.js?v=8';

export class Bicycle {
  constructor(engine, x, y, z, yaw = 0) {
    this.engine = engine;
    this.position = new THREE.Vector3(x, y, z);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.yaw = yaw;
    this.speed = 0;
    this.maxSpeed = 11.2; // ~11 blocks/second fast travel
    this.maxReverse = -3.2;
    this.acceleration = 12.0;
    this.braking = 18.0;
    this.friction = 4.5;
    this.steerAngle = 0;
    this.maxSteerAngle = 0.55; // ~31 degrees
    this.wheelRadius = 0.38;
    this.isRiderMounted = false;
    this.onGround = false;

    this.mesh = this.createBicycleMesh();
    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = this.yaw;
    this.engine.scene.add(this.mesh);
  }

  createBicycleMesh() {
    const root = new THREE.Group();
    root.name = 'bicycle';

    // Materials - DIY / Player crafted voxel bike
    // Cyan/Teal painted steel frame tubes
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7, // Vibrant sky/cyan
      roughness: 0.4,
      metalness: 0.6
    });
    // Polished iron metal for wheel spokes, axles, handlebar stem
    const ironMat = new THREE.MeshStandardMaterial({
      color: 0xd1d5db,
      roughness: 0.25,
      metalness: 0.85
    });
    // Dark Charcoal rubber for tires and grips
    const rubberMat = new THREE.MeshLambertMaterial({
      color: 0x1f2937
    });
    // Crafted Brown Leather for the saddle
    const leatherMat = new THREE.MeshLambertMaterial({
      color: 0x78350f
    });
    // Dark slate pedals
    const pedalMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.7
    });

    // Helper: Add cylinder / tube between two 3D points
    const addTube = (p1, p2, radius, mat, parent = root) => {
      const v1 = new THREE.Vector3(...p1);
      const v2 = new THREE.Vector3(...p2);
      const dist = v1.distanceTo(v2);
      const geom = new THREE.CylinderGeometry(radius, radius, dist, 6);
      const mesh = new THREE.Mesh(geom, mat);
      const mid = v1.clone().add(v2).multiplyScalar(0.5);
      mesh.position.copy(mid);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v2.clone().sub(v1).normalize());
      parent.add(mesh);
      return mesh;
    };

    // Helper: Build a spoked wheel
    const buildWheel = () => {
      const wheelGroup = new THREE.Group();

      // Outer Tire (12-sided faceted polygon ring)
      const tireGeo = new THREE.TorusGeometry(0.36, 0.045, 6, 12);
      const tire = new THREE.Mesh(tireGeo, rubberMat);
      tire.rotation.y = Math.PI / 2;
      wheelGroup.add(tire);

      // Inner Rim
      const rimGeo = new THREE.TorusGeometry(0.32, 0.02, 6, 12);
      const rim = new THREE.Mesh(rimGeo, ironMat);
      rim.rotation.y = Math.PI / 2;
      wheelGroup.add(rim);

      // Center Hub
      const hubGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.08, 8);
      const hub = new THREE.Mesh(hubGeo, ironMat);
      hub.rotation.z = Math.PI / 2;
      wheelGroup.add(hub);

      // Crossed Wire Spokes (4 crossed pairs)
      for (let i = 0; i < 4; i++) {
        const spokeGeo = new THREE.BoxGeometry(0.012, 0.64, 0.012);
        const spoke = new THREE.Mesh(spokeGeo, ironMat);
        spoke.rotation.x = (i * Math.PI) / 4;
        wheelGroup.add(spoke);
      }

      return wheelGroup;
    };

    // --- 1. REAR WHEEL ASSEMBLY ---
    this.rearWheel = buildWheel();
    this.rearWheel.position.set(0, 0.38, -0.65);
    root.add(this.rearWheel);

    // --- 2. MAIN DIAMOND FRAME ---
    const bottomBracket = [0, 0.38, 0.0];
    const seatCluster = [0, 0.86, -0.14];
    const headTop = [0, 0.94, 0.58];
    const headBottom = [0, 0.72, 0.63];
    const rearAxle = [0, 0.38, -0.65];

    // Seat Tube (BB to Seat)
    addTube(bottomBracket, seatCluster, 0.032, frameMat);
    // Down Tube (BB to Head Bottom)
    addTube(bottomBracket, headBottom, 0.035, frameMat);
    // Top Tube (Seat to Head Top)
    addTube(seatCluster, headTop, 0.032, frameMat);
    // Head Tube
    addTube(headBottom, headTop, 0.038, frameMat);

    // Twin Rear Chainstays (BB to Rear Axle)
    addTube([0.06, 0.38, 0.0], [0.06, 0.38, -0.65], 0.022, frameMat);
    addTube([-0.06, 0.38, 0.0], [-0.06, 0.38, -0.65], 0.022, frameMat);

    // Twin Rear Seatstays (Seat to Rear Axle)
    addTube([0.05, 0.84, -0.14], [0.06, 0.38, -0.65], 0.022, frameMat);
    addTube([-0.05, 0.84, -0.14], [-0.06, 0.38, -0.65], 0.022, frameMat);

    // Bottom Bracket Shell & Axle
    const bbGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.16, 8);
    const bbMesh = new THREE.Mesh(bbGeo, ironMat);
    bbMesh.rotation.z = Math.PI / 2;
    bbMesh.position.set(0, 0.38, 0.0);
    root.add(bbMesh);

    // --- 3. SADDLE (Crafted Leather Seat) ---
    const saddleGroup = new THREE.Group();
    saddleGroup.position.set(0, 0.90, -0.14);

    // Seat post
    const postGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.14, 6);
    const postMesh = new THREE.Mesh(postGeo, ironMat);
    postMesh.position.set(0, -0.04, 0);
    saddleGroup.add(postMesh);

    // Leather cushion
    const saddleGeo = new THREE.BoxGeometry(0.20, 0.05, 0.28);
    const saddleMesh = new THREE.Mesh(saddleGeo, leatherMat);
    saddleMesh.position.set(0, 0.03, 0);
    saddleGroup.add(saddleMesh);

    // Tapered nose of the saddle
    const noseGeo = new THREE.BoxGeometry(0.10, 0.045, 0.14);
    const noseMesh = new THREE.Mesh(noseGeo, leatherMat);
    noseMesh.position.set(0, 0.025, 0.16);
    saddleGroup.add(noseMesh);

    root.add(saddleGroup);

    // --- 4. STEERING ASSEMBLY (Fork, Handlebars, Front Wheel) ---
    this.steeringGroup = new THREE.Group();
    this.steeringGroup.position.set(0, 0.83, 0.60); // Centered at head tube
    root.add(this.steeringGroup);

    // Steer Shaft / Stem
    const stemGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.32, 6);
    const stemMesh = new THREE.Mesh(stemGeo, ironMat);
    stemMesh.position.set(0, 0.14, 0);
    this.steeringGroup.add(stemMesh);

    // Handlebar T-Bar
    const barGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.72, 8);
    const barMesh = new THREE.Mesh(barGeo, ironMat);
    barMesh.rotation.z = Math.PI / 2;
    barMesh.position.set(0, 0.28, 0.04);
    this.steeringGroup.add(barMesh);

    // Rubber Handle Grips (Left & Right)
    const gripGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.15, 8);
    const leftGrip = new THREE.Mesh(gripGeo, rubberMat);
    leftGrip.rotation.z = Math.PI / 2;
    leftGrip.position.set(-0.28, 0.28, 0.04);
    const rightGrip = new THREE.Mesh(gripGeo, rubberMat);
    rightGrip.rotation.z = Math.PI / 2;
    rightGrip.position.set(0.28, 0.28, 0.04);
    this.steeringGroup.add(leftGrip, rightGrip);

    // Twin Front Fork Blades
    const forkLeft = addTube([0.05, 0, 0], [0.05, -0.45, 0.15], 0.022, frameMat, this.steeringGroup);
    const forkRight = addTube([-0.05, 0, 0], [-0.05, -0.45, 0.15], 0.022, frameMat, this.steeringGroup);

    // Front Wheel (attached to steering group so it turns with handlebars!)
    this.frontWheel = buildWheel();
    this.frontWheel.position.set(0, -0.45, 0.15);
    this.steeringGroup.add(this.frontWheel);

    // --- 5. CRANKSET & PEDALS ---
    this.crankGroup = new THREE.Group();
    this.crankGroup.position.set(0, 0.38, 0.0);
    root.add(this.crankGroup);

    // Chainring (Sprocket)
    const ringGeo = new THREE.CylinderGeometry(0.10, 0.10, 0.015, 12);
    const ringMesh = new THREE.Mesh(ringGeo, ironMat);
    ringMesh.rotation.z = Math.PI / 2;
    ringMesh.position.set(0.08, 0, 0);
    this.crankGroup.add(ringMesh);

    // Right Crank Arm & Pedal
    const crankArmR = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.15, 0.015), ironMat);
    crankArmR.position.set(0.09, 0.075, 0);
    const pedalR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.08), pedalMat);
    pedalR.position.set(0.12, 0.15, 0);
    this.crankGroup.add(crankArmR, pedalR);

    // Left Crank Arm & Pedal (180 degrees opposite)
    const crankArmL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.15, 0.015), ironMat);
    crankArmL.position.set(-0.09, -0.075, 0);
    const pedalL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.08), pedalMat);
    pedalL.position.set(-0.12, -0.15, 0);
    this.crankGroup.add(crankArmL, pedalL);

    // Raycast Bounding Box Volume
    const hitGeo = new THREE.BoxGeometry(0.7, 1.2, 1.8);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    this.hitBox = new THREE.Mesh(hitGeo, hitMat);
    this.hitBox.position.set(0, 0.6, 0);
    this.hitBox.name = 'bicycle_hitbox';
    root.add(this.hitBox);

    return root;
  }

  mount(player) {
    if (this.isRiderMounted) return;
    this.isRiderMounted = true;
    player.isRidingBicycle = true;
    player.ridingBicycle = this;
    this.engine.showToast('🚲 Mounted Bicycle! WASD: Pedal & Steer | Space/Shift: Dismount', '#38bdf8');
  }

  dismount(player) {
    if (!this.isRiderMounted) return;
    this.isRiderMounted = false;
    player.isRidingBicycle = false;
    player.ridingBicycle = null;

    // Safe dismount: check left, right, back, then above so player never spawns inside a wall!
    const offsets = [
      new THREE.Vector3(-Math.cos(this.yaw), 0, Math.sin(this.yaw)).multiplyScalar(0.85),
      new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw)).multiplyScalar(0.85),
      new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)).multiplyScalar(1.0),
      new THREE.Vector3(0, 1.3, 0)
    ];
    let placed = false;
    const halfW = (player.width || 0.6) / 2;
    for (const off of offsets) {
      const cand = this.position.clone().add(off);
      cand.y += 0.1;
      const box = new THREE.Box3(
        new THREE.Vector3(cand.x - halfW, cand.y, cand.z - halfW),
        new THREE.Vector3(cand.x + halfW, cand.y + (player.height || 1.8), cand.z + halfW)
      );
      if (!this.engine.physics.checkCollision(box)) {
        player.position.copy(cand);
        placed = true;
        break;
      }
    }
    if (!placed) {
      player.position.copy(this.position).add(new THREE.Vector3(0, 1.4, 0));
    }
    player.velocity.set(0, 0, 0);
    player.fallStartY = null;

    // Reset rider limb pose cleanly
    if (player.zuzuWorldModel?.resetPose) {
      player.zuzuWorldModel.resetPose();
    }

    this.engine.showToast('Dismounted bicycle.', '#94a3b8');
  }

  update(delta) {
    const player = this.engine.player;

    if (this.isRiderMounted && player) {
      // 1. Controls & Input Handling
      const keys = player.keys;

      // Acceleration / Braking
      if (keys.w) {
        this.speed = Math.min(this.maxSpeed, this.speed + this.acceleration * delta);
      } else if (keys.s) {
        if (this.speed > 0.5) {
          this.speed = Math.max(0, this.speed - this.braking * delta); // Hard brake
        } else {
          this.speed = Math.max(this.maxReverse, this.speed - this.acceleration * 0.5 * delta); // Reverse
        }
      } else {
        // Coasting / Rolling resistance
        if (this.speed > 0) {
          this.speed = Math.max(0, this.speed - this.friction * delta);
        } else if (this.speed < 0) {
          this.speed = Math.min(0, this.speed + this.friction * delta);
        }
      }

      // Steering
      const steerSpeed = 2.4;
      if (keys.a) {
        this.steerAngle = Math.min(this.maxSteerAngle, this.steerAngle + steerSpeed * delta);
      } else if (keys.d) {
        this.steerAngle = Math.max(-this.maxSteerAngle, this.steerAngle - steerSpeed * delta);
      } else {
        // Return steering to center
        this.steerAngle *= Math.exp(-8 * delta);
      }

      // Turn bicycle yaw based on steering and speed
      if (Math.abs(this.speed) > 0.1) {
        const turnFactor = (this.speed / this.maxSpeed);
        this.yaw += this.steerAngle * turnFactor * 3.2 * delta;
      }

      // Dismount input
      if (keys.space || keys.shift) {
        this.dismount(player);
        return;
      }

      // Calculate horizontal movement
      this.velocity.x = Math.sin(this.yaw) * this.speed;
      this.velocity.z = Math.cos(this.yaw) * this.speed;
    } else {
      // Unmounted - friction slows it down
      this.speed *= Math.exp(-6 * delta);
      this.velocity.x = Math.sin(this.yaw) * this.speed;
      this.velocity.z = Math.cos(this.yaw) * this.speed;
    }

    // 2. Vertical Physics (single gravity source via physics.applyMovement — handles Slime Block bouncing too!)
    const prevY = this.position.y;
    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, 0.6, 1.2, delta, false);

    // Smooth step-up climbing over solid 1-block ledges (ignores water, flowers, torches!)
    if (this.isRiderMounted && Math.abs(this.speed) > 0.5) {
      const frontX = Math.floor(this.position.x + Math.sin(this.yaw) * 0.72);
      const frontZ = Math.floor(this.position.z + Math.cos(this.yaw) * 0.72);
      const currY = Math.floor(this.position.y + 0.05);
      const blockAhead = this.engine.world.getBlock(frontX, currY, frontZ);
      const blockAbove = this.engine.world.getBlock(frontX, currY + 1, frontZ);
      const aheadDef = this.engine.world.constructor.BLOCK_DEFS?.[blockAhead];
      const aboveDef = this.engine.world.constructor.BLOCK_DEFS?.[blockAbove];

      if (aheadDef?.solid && !aboveDef?.solid) {
        this.position.y = Math.max(this.position.y, currY + 1.02);
        this.velocity.y = Math.max(this.velocity.y, 1.5);
      }
    }

    // 3. Wheel & Pedal Animations
    const wheelRotDelta = (this.speed * delta) / this.wheelRadius;
    if (this.rearWheel) this.rearWheel.rotation.x += wheelRotDelta;
    if (this.frontWheel) this.frontWheel.rotation.x += wheelRotDelta;
    if (this.crankGroup) this.crankGroup.rotation.x += wheelRotDelta * 1.5;

    // Handlebar & Fork Steering Angle
    if (this.steeringGroup) {
      this.steeringGroup.rotation.y = this.steerAngle;
    }

    // Bank / Lean into turns at speed
    const lean = -this.steerAngle * (this.speed / this.maxSpeed) * 0.22;
    this.mesh.rotation.set(0, this.yaw, lean);
    this.mesh.position.copy(this.position);

    // 4. Update Mounted Player Position, Camera & Realistic Seated Cycling Pose
    if (this.isRiderMounted && player) {
      const saddleY = 0.96;
      const lean = -this.steerAngle * (this.speed / this.maxSpeed) * 0.22;
      player.position.set(this.position.x, this.position.y + 0.05, this.position.z);
      player.velocity.set(0, 0, 0);

      const cameraObj = this.engine.controls.getObject();
      if (player.cameraMode === 1) {
        // Smooth 3rd-person chase camera slightly elevated behind rider
        const backX = -Math.sin(this.yaw) * 4.0;
        const backZ = -Math.cos(this.yaw) * 4.0;
        cameraObj.position.set(this.position.x + backX, this.position.y + 1.95, this.position.z + backZ);
        if (player.zuzuWorldModel) player.zuzuWorldModel.mesh.visible = true;
      } else if (player.cameraMode === 2) {
        const fwdX = Math.sin(this.yaw) * 3.4;
        const fwdZ = Math.cos(this.yaw) * 3.4;
        cameraObj.position.set(this.position.x + fwdX, this.position.y + 1.65, this.position.z + fwdZ);
        if (player.zuzuWorldModel) player.zuzuWorldModel.mesh.visible = true;
      } else {
        cameraObj.position.set(this.position.x, this.position.y + saddleY + 0.65, this.position.z);
        if (player.zuzuWorldModel) player.zuzuWorldModel.mesh.visible = false;
      }

      // Position Zuzu's actual hips (y = 0.98 in model space!) directly ON the saddle (0, 0.96, -0.16)
      if (player.zuzuWorldModel) {
        const seatOffsetBack = -0.18;
        const sinY = Math.sin(this.yaw);
        const cosY = Math.cos(this.yaw);
        player.zuzuWorldModel.mesh.position.set(
          this.position.x + sinY * seatOffsetBack,
          this.position.y + 0.03,
          this.position.z + cosY * seatOffsetBack
        );
        player.zuzuWorldModel.mesh.rotation.set(0, this.yaw, lean);
        if (player.zuzuWorldModel.setRidingPose) {
          player.zuzuWorldModel.setRidingPose(
            this.crankGroup ? this.crankGroup.rotation.x : 0,
            this.steerAngle
          );
        }
      }
    }
  }

  breakBicycle() {
    if (this.isRiderMounted && this.engine.player) {
      this.dismount(this.engine.player);
    }

    this.engine.scene.remove(this.mesh);
    this.mesh.traverse(child => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) child.material.dispose?.();
    });

    if (this.engine.spawnItemDrop) {
      this.engine.spawnItemDrop(this.position.x, this.position.y + 0.5, this.position.z, 'bicycle');
    }

    if (this.engine.sounds?.playHit) this.engine.sounds.playHit();
    if (this.engine.showToast) this.engine.showToast('🚲 Bicycle picked up!', '#e2e8f0');
  }
}

export class BicycleManager {
  constructor(engine) {
    this.engine = engine;
    this.bicycles = [];
    this.raycaster = new THREE.Raycaster();
  }

  spawnBicycle(x, y, z, yaw = 0) {
    const bike = new Bicycle(this.engine, x, y, z, yaw);
    this.bicycles.push(bike);
    return bike;
  }

  update(delta) {
    for (let i = 0; i < this.bicycles.length; i++) {
      this.bicycles[i].update(delta);
    }
  }

  checkBicycleClick(camera, maxDist = 4.5) {
    if (!this.bicycles.length) return null;

    this.raycaster.setFromCamera({ x: 0, y: 0 }, camera);
    const candidates = this.bicycles.map(b => b.hitBox || b.mesh);
    const intersects = this.raycaster.intersectObjects(candidates, true);

    if (intersects.length > 0 && intersects[0].distance <= maxDist) {
      const hitObj = intersects[0].object;
      const found = this.bicycles.find(b => b.mesh === hitObj || b.hitBox === hitObj || b.mesh.children.includes(hitObj));
      if (found) {
        return found;
      }
    }
    return null;
  }

  removeBicycle(bike) {
    const idx = this.bicycles.indexOf(bike);
    if (idx !== -1) {
      this.bicycles.splice(idx, 1);
      bike.breakBicycle();
    }
  }

  clear() {
    this.bicycles.forEach(bike => {
      if (bike.isRiderMounted && this.engine.player) {
        bike.isRiderMounted = false;
        this.engine.player.isRidingBicycle = false;
        this.engine.player.ridingBicycle = null;
      }
      this.engine.scene.remove(bike.mesh);
      bike.mesh.traverse(child => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) child.material.dispose?.();
      });
    });
    this.bicycles = [];
  }

  serialize() {
    return this.bicycles.map(b => ({
      x: b.position.x,
      y: b.position.y,
      z: b.position.z,
      yaw: b.yaw
    }));
  }

  deserialize(data) {
    this.clear();
    if (!Array.isArray(data)) return;
    data.forEach(d => {
      if (typeof d?.x === 'number' && typeof d?.y === 'number' && typeof d?.z === 'number') {
        this.spawnBicycle(d.x, d.y, d.z, d.yaw || 0);
      }
    });
  }
}

