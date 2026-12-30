import * as THREE from 'three';
import { BLOCK, BLOCK_DEFS } from './world.js?v=8';

// Procedural Canvas Texture for Villager Face details (Male, Female, Child)
function createVillagerHeadTexture(gender = 'male', age = 'adult') {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  
  if (age === 'child') {
    // Soft child skin tone
    ctx.fillStyle = '#f3b49a';
    ctx.fillRect(0, 0, 32, 32);
    
    // Delicate noise
    for (let x = 0; x < 32; x += 2) {
      for (let y = 0; y < 32; y += 2) {
        if (Math.random() > 0.65) {
          ctx.fillStyle = Math.random() > 0.5 ? '#e9a88e' : '#fbc0a8';
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }

    // High arched child eyebrows
    ctx.fillStyle = '#4a2c1a';
    ctx.fillRect(7, 9, 7, 2);
    ctx.fillRect(18, 9, 7, 2);

    // Large sparkling eyes
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(6, 12, 7, 6);
    ctx.fillRect(19, 12, 7, 6);

    // Iris (bright hazel-blue)
    ctx.fillStyle = '#22a7db';
    ctx.fillRect(7, 13, 5, 5);
    ctx.fillRect(20, 13, 5, 5);

    // Pupil
    ctx.fillStyle = '#081720';
    ctx.fillRect(8, 14, 3, 3);
    ctx.fillRect(21, 14, 3, 3);

    // Cute eye twinkle highlight
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(7, 13, 2, 2);
    ctx.fillRect(20, 13, 2, 2);

    // Rosy blushing cheeks
    ctx.fillStyle = '#ff8f8f';
    ctx.fillRect(4, 20, 5, 3);
    ctx.fillRect(23, 20, 5, 3);

    // Sweet cheerful smile
    ctx.fillStyle = '#c55c4d';
    ctx.fillRect(11, 24, 10, 2);
    ctx.fillRect(10, 23, 2, 2);
    ctx.fillRect(20, 23, 2, 2);
  } else if (gender === 'female') {
    // Softer peachy female skin tone
    ctx.fillStyle = '#e8a98f';
    ctx.fillRect(0, 0, 32, 32);
    
    // Fine skin pixel noise
    for (let x = 0; x < 32; x += 2) {
      for (let y = 0; y < 32; y += 2) {
        if (Math.random() > 0.65) {
          ctx.fillStyle = Math.random() > 0.5 ? '#dc9b81' : '#f2b59d';
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }

    // Arched separated feminine eyebrows
    ctx.fillStyle = '#3c2214';
    ctx.fillRect(6, 11, 8, 2);
    ctx.fillRect(18, 11, 8, 2);

    // Dark eyelash liner accent
    ctx.fillStyle = '#1e110a';
    ctx.fillRect(5, 13, 9, 1);
    ctx.fillRect(18, 13, 9, 1);

    // Expressive eyes
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(6, 14, 7, 5);
    ctx.fillRect(19, 14, 7, 5);

    // Iris (emerald or sapphire hazel)
    ctx.fillStyle = '#1dbb7c';
    ctx.fillRect(8, 14, 3, 5);
    ctx.fillRect(21, 14, 3, 5);

    // Pupil
    ctx.fillStyle = '#0a1a12';
    ctx.fillRect(9, 15, 2, 3);
    ctx.fillRect(22, 15, 2, 3);

    // Eye glimmer
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(8, 14, 2, 2);
    ctx.fillRect(21, 14, 2, 2);

    // Rosy blush
    ctx.fillStyle = '#e38585';
    ctx.fillRect(4, 20, 5, 3);
    ctx.fillRect(23, 20, 5, 3);

    // Warm lips / gentle smile
    ctx.fillStyle = '#be5f52';
    ctx.fillRect(10, 24, 12, 2);
    ctx.fillStyle = '#e07669';
    ctx.fillRect(12, 24, 8, 1);
  } else {
    // Classic Male Villager Face
    ctx.fillStyle = '#df9f7f';
    ctx.fillRect(0, 0, 32, 32);
    
    for (let x = 0; x < 32; x += 2) {
      for (let y = 0; y < 32; y += 2) {
        if (Math.random() > 0.6) {
          ctx.fillStyle = Math.random() > 0.5 ? '#d29070' : '#ebaa8b';
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }
    
    // Iconic unibrow
    ctx.fillStyle = '#3a2113';
    ctx.fillRect(6, 10, 20, 3);
    
    // Eyes
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(6, 15, 6, 4);
    ctx.fillStyle = '#17c43d';
    ctx.fillRect(8, 15, 2, 4);
    ctx.fillStyle = '#000000';
    ctx.fillRect(8, 16, 2, 2);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(20, 15, 6, 4);
    ctx.fillStyle = '#17c43d';
    ctx.fillRect(20, 15, 2, 4);
    ctx.fillStyle = '#000000';
    ctx.fillRect(20, 16, 2, 2);

    // Mouth
    ctx.fillStyle = '#bd7757';
    ctx.fillRect(10, 24, 12, 2);
  }
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  return texture;
}

// Procedural Canvas Texture for Villager Robe details (Demographics-aware)
function createVillagerRobeTexture(gender = 'male', age = 'adult', robeIndex = 0) {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');

  let baseColor = '#82543d';
  let noise1 = '#704530';
  let noise2 = '#93634c';
  let trimColor = '#613b28';
  let accentColor = '#d9aa55';

  if (age === 'child') {
    // Cheerful, youthful tunic colors
    const childPalettes = [
      { base: '#34729b', n1: '#26597c', n2: '#4786b0', trim: '#1b3f58', acc: '#ffd166' }, // Sky Blue
      { base: '#994559', n1: '#7d3445', n2: '#b3566d', trim: '#5c2230', acc: '#f3c98b' }, // Berry
      { base: '#3d8350', n1: '#2e663d', n2: '#4fa165', trim: '#224a2c', acc: '#f8d488' }, // Meadow
      { base: '#ba772e', n1: '#9c6020', n2: '#d48d3c', trim: '#774714', acc: '#fff0a5' }  // Autumn Amber
    ];
    const p = childPalettes[robeIndex % childPalettes.length];
    baseColor = p.base; noise1 = p.n1; noise2 = p.n2; trimColor = p.trim; accentColor = p.acc;
  } else if (gender === 'female') {
    // Rich jewel-toned elegant tunics and dresses
    const femalePalettes = [
      { base: '#245642', n1: '#1b4434', n2: '#2f6951', trim: '#143528', acc: '#eed07a' }, // Emerald Silk
      { base: '#2b446f', n1: '#203456', n2: '#38568c', trim: '#172740', acc: '#e2d5c3' }, // Sapphire
      { base: '#5b3260', n1: '#47254c', n2: '#704077', trim: '#351939', acc: '#ffd580' }, // Amethyst
      { base: '#7c333a', n1: '#63262c', n2: '#944149', trim: '#4a191e', acc: '#f5c68f' }, // Ruby Rose
      { base: '#3a626b', n1: '#2c4d54', n2: '#4b7882', trim: '#1e373d', acc: '#f4e0a5' }  // Teal Velvet
    ];
    const p = femalePalettes[robeIndex % femalePalettes.length];
    baseColor = p.base; noise1 = p.n1; noise2 = p.n2; trimColor = p.trim; accentColor = p.acc;
  } else {
    // Classic Male Villager Robes
    const malePalettes = [
      { base: '#82543d', n1: '#704530', n2: '#93634c', trim: '#613b28', acc: '#c89a58' },
      { base: '#4a5b48', n1: '#3a4938', n2: '#5b6f58', trim: '#2d3b2b', acc: '#d8b46b' },
      { base: '#3d4f61', n1: '#2f3e4e', n2: '#4f6479', trim: '#222f3c', acc: '#cca76a' }
    ];
    const p = malePalettes[robeIndex % malePalettes.length];
    baseColor = p.base; noise1 = p.n1; noise2 = p.n2; trimColor = p.trim; accentColor = p.acc;
  }
  
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 32, 32);
  
  // Add noise
  for (let x = 0; x < 32; x += 2) {
    for (let y = 0; y < 32; y += 2) {
      if (Math.random() > 0.6) {
        ctx.fillStyle = Math.random() > 0.5 ? noise1 : noise2;
        ctx.fillRect(x, y, 2, 2);
      }
    }
  }
  
  // Collar trim and central robe line
  ctx.fillStyle = trimColor;
  ctx.fillRect(0, 0, 32, 4);
  ctx.fillRect(14, 4, 4, 28);

  // Decorative gold/accent trim
  ctx.fillStyle = accentColor;
  ctx.fillRect(13, 4, 1, 28);
  ctx.fillRect(18, 4, 1, 28);
  ctx.fillRect(0, 4, 32, 1);
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  return texture;
}

export class MobsManager {
  constructor(engine) {
    this.engine = engine;
    this.mobs = [];
    this.mobsGroup = new THREE.Group();
    this.engine.scene.add(this.mobsGroup);
    
    this.spawnTimer = 0;
  }

  spawnVillager(x, y, z, options = {}) {
    const villager = new Villager(this.engine, x, y, z, options);
    this.mobs.push(villager);
    this.mobsGroup.add(villager.mesh);
    return villager;
  }

  spawnSheep(x, y, z, biome = 'plains') {
    const sheep = new Sheep(this.engine, x, y, z, biome);
    this.mobs.push(sheep);
    this.mobsGroup.add(sheep.mesh);
    return sheep;
  }

  spawnZombie(x, y, z, biome = 'plains') {
    const zombie = new Zombie(this.engine, x, y, z, biome);
    this.mobs.push(zombie);
    this.mobsGroup.add(zombie.mesh);
    return zombie;
  }

  spawnCow(x, y, z) {
    const cow = new Cow(this.engine, x, y, z);
    this.mobs.push(cow);
    this.mobsGroup.add(cow.mesh);
    return cow;
  }

  spawnChicken(x, y, z) {
    const chicken = new Chicken(this.engine, x, y, z);
    this.mobs.push(chicken);
    this.mobsGroup.add(chicken.mesh);
    return chicken;
  }

  spawnSkeleton(x, y, z, biome = 'plains') {
    const skeleton = new Skeleton(this.engine, x, y, z, biome);
    this.mobs.push(skeleton);
    this.mobsGroup.add(skeleton.mesh);
    return skeleton;
  }

  spawnSpider(x, y, z, biome = 'plains') {
    const spider = new Spider(this.engine, x, y, z, biome);
    this.mobs.push(spider);
    this.mobsGroup.add(spider.mesh);
    return spider;
  }

  spawnDarkBoss(x, y, z) {
    const boss = new DarkBoss(this.engine, x, y, z);
    this.mobs.push(boss);
    this.mobsGroup.add(boss.mesh);
    return boss;
  }

  spawnPolarBear(x, y, z) {
    const bear = new PolarBear(this.engine, x, y, z);
    this.mobs.push(bear);
    this.mobsGroup.add(bear.mesh);
    return bear;
  }

  spawnGoat(x, y, z) {
    const goat = new Goat(this.engine, x, y, z);
    this.mobs.push(goat);
    this.mobsGroup.add(goat.mesh);
    return goat;
  }

  spawnPanther(x, y, z) {
    const panther = new Panther(this.engine, x, y, z);
    this.mobs.push(panther);
    this.mobsGroup.add(panther.mesh);
    return panther;
  }

  checkMobClick(camera, maxDistance = 6) {
    const start = new THREE.Vector3();
    camera.getWorldPosition(start);
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    
    const ray = new THREE.Ray(start, dir);
    let closestMob = null;
    let closestDist = maxDistance;

    for (const mob of this.mobs) {
      if ((mob instanceof Villager || mob.type === 'villager' || mob.isVillager) && !mob.isDead) {
        // Center position of mob
        const center = mob.position.clone();
        center.y += (mob.height || 1.8) * 0.5;
        const toMob = center.clone().sub(start);
        const distToMob = toMob.length();
        if (distToMob > maxDistance + 2.0) continue;

        // Angle between look direction and vector to mob
        const lookDot = dir.dot(toMob.clone().normalize());

        // Test 1: Bounding Box intersection (expanded for reliable clicking)
        const halfW = ((mob.width || 0.6) + 0.45) * 0.5;
        const boxMin = new THREE.Vector3(mob.position.x - halfW, mob.position.y - 0.25, mob.position.z - halfW);
        const boxMax = new THREE.Vector3(mob.position.x + halfW, mob.position.y + (mob.height || 1.8) + 0.35, mob.position.z + halfW);
        const box = new THREE.Box3(boxMin, boxMax);

        const intersection = new THREE.Vector3();
        if (ray.intersectBox(box, intersection)) {
          const d = start.distanceTo(intersection);
          if (d < closestDist) {
            closestDist = d;
            closestMob = mob;
          }
        } else if (mob.isSleeping) {
          // Generous horizontal sphere for sleeping villagers on beds
          const sleepSphere = new THREE.Sphere(mob.position.clone().add(new THREE.Vector3(0, 0.4, 0)), 1.3);
          if (ray.intersectSphere(sleepSphere, intersection)) {
            const d = start.distanceTo(intersection);
            if (d < closestDist) {
              closestDist = d;
              closestMob = mob;
            }
          }
        } else if (distToMob <= maxDistance && lookDot > 0.88) {
          // Direct gaze fallback when looking closely at the villager
          if (distToMob < closestDist) {
            closestDist = distToMob;
            closestMob = mob;
          }
        }
      }
    }

    return closestMob;
  }

  checkMobHit(camera, maxDistance = 4.5) {
    const start = new THREE.Vector3();
    camera.getWorldPosition(start);
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const ray = new THREE.Ray(start, dir);
    
    let closestMob = null;
    let closestDist = maxDistance;

    this.mobs.forEach(mob => {
      if (mob.isDead) return;
      const hOffset = mob.height !== undefined ? mob.height / 2 : 0.8;
      const wRad = mob.width !== undefined ? mob.width : 0.6;
      
      const center = mob.position.clone().add(new THREE.Vector3(0, hOffset, 0));
      const sphere = new THREE.Sphere(center, Math.max(wRad, hOffset) + 0.2);
      
      const intersection = new THREE.Vector3();
      if (ray.intersectSphere(sphere, intersection)) {
        const dist = start.distanceTo(intersection);
        if (dist < closestDist) {
          closestDist = dist;
          closestMob = mob;
        }
      }
    });

    return closestMob;
  }

  get activeCompanion() {
    return this.mobs.find(m => m && m.isCompanion && !m.isDead) || null;
  }

  findNearestVillager(pos, maxDist = 6.0) {
    let best = null;
    let minDist = maxDist;
    for (const mob of this.mobs) {
      if ((mob instanceof Villager || mob.isVillager) && !mob.isDead && !mob.isSleeping && !mob.isSittingOnBench) {
        const d = mob.position.distanceTo(pos);
        if (d < minDist) {
          minDist = d;
          best = mob;
        }
      }
    }
    return best;
  }

  spawnNightHordeAroundPlayer() {
    if (!this.engine.player) return;
    const playerPos = this.engine.player.position;
    const world = this.engine.world;

    const horde = [
      'zombie', 'zombie', 'zombie', 'zombie',
      'skeleton', 'skeleton', 'skeleton', 'skeleton',
      'spider', 'spider'
    ];

    horde.forEach((mobType, idx) => {
      const angle = (idx / horde.length) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const distance = 22 + Math.random() * 12; // 22 to 34 blocks away (safe distance!)
      const rx = playerPos.x + Math.cos(angle) * distance;
      const rz = playerPos.z + Math.sin(angle) * distance;
      let ry = world.getTerrainHeight(rx, rz);
      if (ry < world.seaLevel) ry = world.seaLevel + 1;

      if (mobType === 'zombie') this.spawnZombie(rx, ry + 1, rz);
      else if (mobType === 'skeleton') this.spawnSkeleton(rx, ry + 1, rz);
      else if (mobType === 'spider') this.spawnSpider(rx, ry + 1, rz);
    });

    const msg = document.createElement('div');
    msg.style.position = 'absolute';
    msg.style.top = '20%';
    msg.style.left = '50%';
    msg.style.transform = 'translate(-50%, -50%)';
    msg.style.backgroundColor = 'rgba(30, 0, 0, 0.9)';
    msg.style.border = '3px solid #ff0044';
    msg.style.color = '#ff3366';
    msg.style.padding = '14px 28px';
    msg.style.fontFamily = "'VT323', monospace";
    msg.style.fontSize = '30px';
    msg.style.borderRadius = '8px';
    msg.style.zIndex = '9999';
    msg.style.textAlign = 'center';
    msg.innerHTML = `🌙 NIGHT HAS FALLEN!<br><span style="color:#fff;font-size:22px;">Zombies, Skeletons & Spiders are emerging!</span>`;
    document.body.appendChild(msg);

    setTimeout(() => { msg.remove(); }, 3500);
  }

  spawnRandomMobsAroundPlayer() {
    if (!this.engine.player || this.mobs.length > 50) return;

    const playerPos = this.engine.player.position;
    const world = this.engine.world;

    const isNight = this.engine.timeOfDay > 18000 || this.engine.timeOfDay < 6000;
    const spawnBatch = isNight ? 4 : 2;

    for (let batch = 0; batch < spawnBatch; batch++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 20 + Math.random() * 16; // 20 to 36 blocks away
      const rx = playerPos.x + Math.cos(angle) * distance;
      const rz = playerPos.z + Math.sin(angle) * distance;
      let ry = world.getTerrainHeight(rx, rz);
      if (ry < world.seaLevel) ry = world.seaLevel + 1;

      const cellBiome = world.getBiome(rx, rz);
      const rand = Math.random();
          if (isNight) {
        if (cellBiome === 'snow') {
          if (rand < 0.40) this.spawnPolarBear(rx, ry + 1, rz);
          else if (rand < 0.75) this.spawnSkeleton(rx, ry + 1, rz, cellBiome);
          else this.spawnSpider(rx, ry + 1, rz, cellBiome);
        } else if (cellBiome === 'jungle') {
          if (rand < 0.45) this.spawnPanther(rx, ry + 1, rz);
          else if (rand < 0.75) this.spawnSpider(rx, ry + 1, rz, cellBiome);
          else this.spawnZombie(rx, ry + 1, rz, cellBiome);
        } else if (cellBiome === 'mountains') {
          if (rand < 0.40) this.spawnGoat(rx, ry + 1, rz);
          else if (rand < 0.75) this.spawnSkeleton(rx, ry + 1, rz, cellBiome);
          else this.spawnZombie(rx, ry + 1, rz, cellBiome);
        } else {
          if (rand < 0.45) this.spawnZombie(rx, ry + 1, rz, cellBiome);
          else if (rand < 0.8) this.spawnSkeleton(rx, ry + 1, rz, cellBiome);
          else this.spawnSpider(rx, ry + 1, rz, cellBiome);
        }
      } else {
        if (cellBiome === 'snow') {
          if (rand < 0.55) this.spawnPolarBear(rx, ry + 1, rz);
          else if (rand < 0.80) this.spawnSheep(rx, ry + 1, rz, cellBiome);
          else this.spawnCow(rx, ry + 1, rz);
        } else if (cellBiome === 'mountains') {
          if (rand < 0.65) this.spawnGoat(rx, ry + 1, rz);
          else if (rand < 0.85) this.spawnSheep(rx, ry + 1, rz, cellBiome);
          else this.spawnCow(rx, ry + 1, rz);
        } else if (cellBiome === 'jungle') {
          if (rand < 0.50) this.spawnPanther(rx, ry + 1, rz);
          else if (rand < 0.80) this.spawnChicken(rx, ry + 1, rz);
          else this.spawnCow(rx, ry + 1, rz);
        } else {
          if (rand < 0.35) this.spawnSheep(rx, ry + 1, rz, cellBiome);
          else if (rand < 0.7) this.spawnCow(rx, ry + 1, rz);
          else this.spawnChicken(rx, ry + 1, rz);
        }
      }
    }
  }

  update(delta) {
    const isNight = this.engine.timeOfDay > 18000 || this.engine.timeOfDay < 6000;
    if (isNight && !this.wasNight) {
      this.wasNight = true;
      this.spawnNightHordeAroundPlayer();
    } else if (!isNight && this.wasNight) {
      this.wasNight = false;
    }

    this.spawnTimer += delta;
    if (this.spawnTimer > 1.8) {
      this.spawnTimer = 0;
      this.spawnRandomMobsAroundPlayer();
    }

    this.mobs = this.mobs.filter(mob => {
      if (!mob.mesh.parent) return false;

      // Despawn non-essential mobs that are too far (> 65 blocks) to keep biome spawning active!
      if (this.engine.player && !(mob instanceof Villager) && !(mob instanceof DarkBoss)) {
        const dist = mob.position.distanceTo(this.engine.player.position);
        if (dist > 65) {
          mob.mesh.parent?.remove(mob.mesh);
          return false;
        }
      }

      mob.update(delta);
      return true;
    });
  }
}

class Villager {
  static claimedBeds = new Map();

  constructor(engine, x, y, z, options = {}) {
    this.engine = engine;
    this.position = new THREE.Vector3(x, y, z);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.type = 'villager';
    this.isVillager = true;

    // Demographics: Gender ('male' | 'female') & Age ('adult' | 'child')
    if (options.age) {
      this.age = options.age;
    } else {
      this.age = Math.random() < 0.22 ? 'child' : 'adult';
    }

    if (options.gender) {
      this.gender = options.gender;
    } else {
      this.gender = Math.random() < 0.5 ? 'male' : 'female';
    }

    // Physical Dimensions & Attributes
    if (this.age === 'child') {
      this.width = 0.38;
      this.height = 1.05;
      this.speed = 1.5;
      this.health = 14;
      this.maxHealth = 14;
    } else {
      this.width = 0.6;
      this.height = 1.8;
      this.speed = 1.2;
      this.health = 20;
      this.maxHealth = 20;
    }

    this.onGround = false;
    this.isDead = false;

    this.wanderTimer = 0;
    this.isMoving = false;
    this.moveDir = new THREE.Vector3();
    this.targetBed = null;
    this.homeBed = null; // Permanently claimed home bed
    this.cachedDoorway = null;
    this.isSleeping = false;
    this.sleepCheckTimer = 0;
    this.isRunningAway = false;
    this.runAwayTimer = 0;

    // Trust & Reputation System (0 to 100)
    // Zuzu begins as a stranger (15/100)
    this.trust = options.trust !== undefined ? options.trust : 15;
    this.maxTrust = 100;
    this.discussedTopics = new Set();
    this.giftedItemsCount = 0;
    this.claimedChildGift = false;

    // Companion State
    this.isCompanion = false;
    this.companionOrder = 'none'; // 'follow' | 'wait' | 'none'
    this.isDowned = false;
    this.downedTimer = 0;
    this.combatTarget = null;
    this.combatTimer = 0;
    this.waitAnchorPos = null;

    // Bench Double Seating State
    this.isSittingOnBench = false;
    this.benchSeatPos = null;

    // RDR2 Living Family, Career & Daily Schedule System
    this.surname = options.surname || null;
    this.familyId = options.familyId || null;
    this.familyRole = options.familyRole || (this.age === 'child' ? 'child' : 'adult');
    this.familyMembers = [];
    this.jobType = options.jobType || (this.age === 'child' ? 'child' : 'elder');
    this.workLabel = options.workLabel || (this.age === 'child' ? 'Playing at Plaza' : 'Town Duties');
    this.homeData = options.homeData || null;
    this.workData = options.workData || null;
    this.village = options.village || null;
    this.activityState = 'wander';
    this.activityLabel = 'Exploring Town';
    this.workActionTimer = 0;
    this.guardPatrolAngle = Math.random() * Math.PI * 2;
    this._lastNameplateKey = '';

    if (options.homeBed) {
      this.homeBed = { x: options.homeBed.x, y: options.homeBed.y, z: options.homeBed.z };
      Villager.claimedBeds.set(`${this.homeBed.x},${this.homeBed.y},${this.homeBed.z}`, this);
    }

    // Procedural Identity & Personality System based on Demographics
    const MALE_NAMES = [
      "Eldrin the Wise", "Garrick Stonehand", "Bram the Vigilant", "Orin Silverleaf",
      "Silas Ironbrow", "Rowan Earthshaper", "Finnian Starwatcher", "Thorne the Bold",
      "Alaric Shieldbearer", "Cedric of Vivefall", "Tobias Cropweaver", "Kaelen Dawnseeker",
      "Morin Hearthguard", "Varek Cloudstrider", "Lorien Whisperwind", "Corin the Builder"
    ];
    const FEMALE_NAMES = [
      "Astrid Sunwhisper", "Lyra Dawnbinder", "Freya Stonehaven", "Selene Starweaver",
      "Kaelia Silverbrook", "Brynn Meadowlark", "Aria Frostbloom", "Elowen Hearthkeeper",
      "Morwenna Emberlight", "Thera Windrider", "Yvaine Nightshade", "Rowena Clearbrook",
      "Kallista Dawnchaser", "Mirela Hearthfire", "Vespera Moonlit", "Elira Bloomweaver"
    ];
    const CHILD_NAMES = [
      "Pip", "Milo", "Toby", "Lily", "Ella", "Finny", "Rosie", "Barty", "Pippa", "Leo", "Tilly", "Sammy"
    ];

    const MALE_PROFESSIONS = [
      "Village Elder • Keeper of Vivefall Lore",
      "Master Blacksmith • Forger of Steel",
      "Grand Herbalist • Alchemist of the Plains",
      "Crop Overseer • Master of the Harvest",
      "Night Watchman • Sentinel of the Gates",
      "Castle Historian • Chronicler of the Dark War",
      "Astronomer • Watcher of the Eclipse",
      "Woodcutter • Guardian of the Timberland"
    ];
    const FEMALE_PROFESSIONS = [
      "Village Herbalist • Alchemist of the Grove",
      "Master Weaver • Artisan of Vivefall",
      "Village Botanist • Keeper of the Blooms",
      "Archivist & Chronicler of Legends",
      "Hearth Mother • Provisioner of the Realm",
      "Night Sentinel • Guardian of the Watchtower",
      "Alchemist • Brewer of Healing Draughts",
      "Stargazer • Reader of the Constellations"
    ];
    const CHILD_PROFESSIONS = [
      "Village Child • Playful Scout",
      "Young Adventurer-in-Training",
      "Curious Apprentice • Bug Catcher",
      "Village Kid • Berry Gatherer",
      "Playful Troublemaker • Tag Champion",
      "Flower Picker • Apprentice Dreamer"
    ];

    const TRAITS = [
      "Vigilant", "Wise", "Kindhearted", "Superstitious", "Courageous", 
      "Mystical", "Hardworking", "Cautious", "Curious", "Optimistic", "Playful"
    ];

    if (options.name) {
      this.name = options.name;
      const roleLabels = {
        blacksmith: 'Master Blacksmith • Forge & Foundry',
        farmer: 'Village Farmer • Harvest Keeper',
        merchant: 'Market Merchant • Stall Trader',
        baker: 'Village Baker • Hearth Provisioner',
        herbalist: 'Apothecary Herbalist • Potion Brewer',
        elder: 'Town Elder • Council Leader',
        guard: 'Town Guard • Protector of the Plaza',
        child: 'Village Child • Playful Scout'
      };
      this.profession = roleLabels[this.jobType] || 'Citizen of Vivefall';
      const roleAvatars = {
        blacksmith: '⚒️', farmer: '🌾', merchant: '⚖️', baker: '🥖',
        herbalist: '🌿', elder: '👑', guard: '🛡️', child: '🧒'
      };
      this.avatar = roleAvatars[this.jobType] || '🧑';
    } else if (this.age === 'child') {
      this.name = CHILD_NAMES[Math.floor(Math.random() * CHILD_NAMES.length)];
      this.profession = CHILD_PROFESSIONS[Math.floor(Math.random() * CHILD_PROFESSIONS.length)];
      this.avatar = ["🧒", "👧", "🪁", "🧸", "🍎", "🌸"][Math.floor(Math.random() * 6)];
    } else if (this.gender === 'female') {
      this.name = FEMALE_NAMES[Math.floor(Math.random() * FEMALE_NAMES.length)];
      this.profession = FEMALE_PROFESSIONS[Math.floor(Math.random() * FEMALE_PROFESSIONS.length)];
      this.avatar = ["👩‍🌾", "🧙‍♀️", "🏹", "✨", "🌺", "🛡️"][Math.floor(Math.random() * 6)];
    } else {
      this.name = MALE_NAMES[Math.floor(Math.random() * MALE_NAMES.length)];
      this.profession = MALE_PROFESSIONS[Math.floor(Math.random() * MALE_PROFESSIONS.length)];
      this.avatar = ["🧙", "🧑‍🌾", "🔨", "🛡️", "📜", "🏹", "🌾"][Math.floor(Math.random() * 7)];
    }

    this.trait = TRAITS[Math.floor(Math.random() * TRAITS.length)];

    // Trades
    this.trades = [
      { input1: { id: 'wheat', count: 6 }, input2: null, output: { id: 'emerald', count: 1 } },
      { input1: { id: 'emerald', count: 1 }, input2: null, output: { id: 'bread', count: 3 } },
      { input1: { id: 'cobblestone', count: 8 }, input2: null, output: { id: 'emerald', count: 1 } },
      { input1: { id: 'emerald', count: 2 }, input2: null, output: { id: 'iron_ingot', count: 1 } }
    ];

    this.buildModel();
  }

  getTrustTier() {
    if (this.trust >= 100) {
      return {
        tier: 5,
        title: this.age === 'child' ? "Best Friend Forever!" : "Devoted Companion",
        badge: this.age === 'child' ? "⭐ Best Friend" : "👑 Companion Ready",
        icon: this.age === 'child' ? "⭐" : "👑",
        color: "#fbbf24", // Gold
        min: 100, max: 100
      };
    } else if (this.trust >= 75) {
      return {
        tier: 4,
        title: "Honored Ally",
        badge: "🔮 Honored Ally",
        icon: "🔮",
        color: "#c084fc", // Purple
        min: 75, max: 99
      };
    } else if (this.trust >= 50) {
      return {
        tier: 3,
        title: "Trusted Friend",
        badge: "💚 Trusted Friend",
        icon: "💚",
        color: "#34d399", // Emerald Green
        min: 50, max: 74
      };
    } else if (this.trust >= 25) {
      return {
        tier: 2,
        title: "Acquaintance",
        badge: "🤝 Acquaintance",
        icon: "🤝",
        color: "#38bdf8", // Sky Blue
        min: 25, max: 49
      };
    } else {
      return {
        tier: 1,
        title: "Cautious Stranger",
        badge: "👤 Cautious Stranger",
        icon: "👤",
        color: "#94a3b8", // Slate Gray
        min: 0, max: 24
      };
    }
  }

  changeTrust(delta, reason = '') {
    const oldTrust = this.trust;
    this.trust = Math.max(0, Math.min(100, this.trust + delta));
    const tier = this.getTrustTier();

    if (delta !== 0) {
      const isGain = delta > 0;
      const text = `${isGain ? '✨ +' : '⚠️ '}${delta} Trust with ${this.name}! (${this.trust}/100 • ${tier.title})${reason ? ' — ' + reason : ''}`;
      this.showTrustNotification(text, isGain ? tier.color : '#ef4444');
      
      if (isGain) {
        this.engine.sounds?.playPop?.();
      } else {
        this.engine.sounds?.playHit?.();
      }
    }

    if (this.engine.inventory && this.engine.inventory.activeVillager === this) {
      this.engine.inventory.renderTrades();
    }

    return this.trust;
  }

  showTrustNotification(text, color = '#38bdf8') {
    let container = document.getElementById('trust-notification-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'trust-notification-container';
      container.style.position = 'fixed';
      container.style.top = '75px';
      container.style.left = '50%';
      container.style.transform = 'translateX(-50%)';
      container.style.display = 'flex';
      container.style.flexDirection = 'column';
      container.style.alignItems = 'center';
      container.style.gap = '8px';
      container.style.zIndex = '99999';
      container.style.pointerEvents = 'none';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'trust-toast-pill';
    toast.style.background = 'rgba(15, 23, 42, 0.94)';
    toast.style.border = `2px solid ${color}`;
    toast.style.boxShadow = `0 4px 18px ${color}55`;
    toast.style.color = '#ffffff';
    toast.style.padding = '8px 18px';
    toast.style.borderRadius = '20px';
    toast.style.fontFamily = "'VT323', monospace";
    toast.style.fontSize = '20px';
    toast.style.letterSpacing = '0.5px';
    toast.style.animation = 'fadeInDown 0.3s ease';
    toast.innerHTML = text;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      toast.style.transition = 'all 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }, 2800);
  }

  // Backward compatible helper for existing callers
  getLoreDialogue(topic = 'lore') {
    const res = this.getSkyrimDialogue(topic);
    return typeof res === 'string' ? res : res.response;
  }

  // Dynamic Skyrim-Style Dialogue Engine with Gameplay Deed Recognition & Trust Progression
  getSkyrimDialogue(topic = 'greet') {
    const tier = this.getTrustTier();
    const achievements = this.engine.achievements || {};
    const inventory = this.engine.inventory;

    // Greeting dialogue based on trust tier
    if (topic === 'greet') {
      if (this.isCompanion) {
        return {
          response: `"Zuzu! My trusted champion. My blade is sharp and my spirit is ready. Where do we march next?"`,
          trustDelta: 0
        };
      }
      if (tier.tier === 5) {
        if (this.age === 'child') {
          return {
            response: `"ZUZU!! My favorite hero in the whole wide world! Are we going to play tag, or are you going to show me another shiny emerald?!"`,
            trustDelta: 0
          };
        }
        return {
          response: `"Hail, Zuzu! My sworn friend. You have proven your honor time and again. Say the word, and my sword shall stand beside yours in battle!"`,
          trustDelta: 0
        };
      } else if (tier.tier === 4) {
        return {
          response: `"Hail, Zuzu! The elders speak highly of your valor. With a champion like you walking our lands, hope begins to stir in Vivefall once more!"`,
          trustDelta: 0
        };
      } else if (tier.tier === 3) {
        return {
          response: `"A warm welcome, my friend Zuzu! Come, take respite by our hearth. It is always a relief to see your friendly face return safely from the dark."`,
          trustDelta: 0
        };
      } else if (tier.tier === 2) {
        return {
          response: `"Greetings again, Zuzu. You're beginning to earn genuine respect around here. What can I do for you today?"`,
          trustDelta: 0
        };
      } else {
        // Tier 1: Stranger
        if (this.age === 'child') {
          return {
            response: `"[Peeks curiously from behind a fence] Whoa! Who are you, mister? You look like a stranger from far away! Are you an adventurer or a scary monster hunter?"`,
            trustDelta: 0
          };
        } else if (this.gender === 'female') {
          return {
            response: `"[Eyes you warily] Halt right there, stranger. We don't see many outsiders walking into Vivefall alive. Who are you, and what brings you to our hearths?"`,
            trustDelta: 0
          };
        } else {
          return {
            response: `"[Glares with folded arms] State your business, traveler. In these dark times, every unfamiliar face could be a spy or a scoundrel. Who are you?"`,
            trustDelta: 0
          };
        }
      }
    }

    // Branch 1: Stranger Information Gathering & Introductions
    if (topic === 'who_is_zuzu') {
      const isFirst = !this.discussedTopics.has('who_is_zuzu');
      this.discussedTopics.add('who_is_zuzu');
      if (this.age === 'child') {
        return {
          response: `"Zuzu? That's a super cool name! I'm glad you're nice, Zuzu! Some people out there have big swords and look really mean, but you have kind eyes!"`,
          trustDelta: isFirst ? 10 : 0
        };
      }
      return {
        response: `"Zuzu, you say? An unfamiliar name in Vivefall... but your words carry honesty. In an age where the dark corrupts so many hearts, a peaceful traveler is a blessing. Consider yourself welcome in our village."`,
        trustDelta: isFirst ? 10 : 0
      };
    }

    if (topic === 'about_villager') {
      const isFirst = !this.discussedTopics.has('about_villager');
      this.discussedTopics.add('about_villager');
      if (this.age === 'child') {
        return {
          response: `"I'm ${this.name}! I help the elders gather sweet berries and watch the sheep! Sometimes I hide by the well and play pranks on the watchmen, but don't tell them!"`,
          trustDelta: isFirst ? 6 : 0
        };
      }
      return {
        response: `"I am ${this.name}, serving as our ${this.profession}. Our people have tended these lands for generations. We survive the endless night by looking out for one another and keeping our steel sharp."`,
        trustDelta: isFirst ? 6 : 0
      };
    }

    if (topic === 'why_fear_night') {
      const isFirst = !this.discussedTopics.has('why_fear_night');
      this.discussedTopics.add('why_fear_night');
      return {
        response: `"Before the sky fractured, Vivefall knew peace. But the Dark King arose, casting a nocturnal curse to shroud our world in eternal gloom! Each night he commands legions of the undead — bloodthirsty zombies and bone archers! That is why we bar our heavy doors and sleep early."`,
        trustDelta: isFirst ? 6 : 0
      };
    }

    // Branch 2: Skyrim-Style Gameplay Deed Recognition
    if (topic === 'deed_monsters') {
      const isFirst = !this.discussedTopics.has('deed_monsters');
      this.discussedTopics.add('deed_monsters');
      if (this.age === 'child') {
        return {
          response: `"WHOA! You really fought off the scary zombies and giant spiders in the dark?! You're the bravest warrior ever, Zuzu!! Did you chop them into pieces?!"`,
          trustDelta: isFirst ? 12 : 0
        };
      } else if (this.gender === 'female') {
        return {
          response: `"So the whispers from the night watch were true! They saw the piles of fallen bones and slain fiends beyond the stockade. To stand alone against the nocturnal horde requires a lion's courage. Vivefall owes you a great debt, Zuzu."`,
          trustDelta: isFirst ? 12 : 0
        };
      } else {
        return {
          response: `"By the old gods! Our watchmen watched your duel from the parapets. You cut down those fiends with ruthless poise! An outsider who sheds blood to protect our gates is an outsider worthy of respect."`,
          trustDelta: isFirst ? 12 : 0
        };
      }
    }

    if (topic === 'deed_diamond') {
      const isFirst = !this.discussedTopics.has('deed_diamond');
      this.discussedTopics.add('deed_diamond');
      return {
        response: `"Heavens above... let me gaze upon those gems! Real diamonds from the molten abysses! Old miners claim only one in a hundred return alive from those scorching granite caverns. You possess iron resolve, Zuzu."`,
        trustDelta: isFirst ? 10 : 0
      };
    }

    if (topic === 'deed_iron') {
      const isFirst = !this.discussedTopics.has('deed_iron');
      this.discussedTopics.add('deed_iron');
      return {
        response: `"A skilled craftsman and smith! High grade tempered iron is the heartbeat of our survival. Good weapons turn back the dead; good tools build civilizations."`,
        trustDelta: isFirst ? 8 : 0
      };
    }

    if (topic === 'deed_bow') {
      const isFirst = !this.discussedTopics.has('deed_bow');
      this.discussedTopics.add('deed_bow');
      return {
        response: `"A marksman's eye! Those skeletal archers picked off many of our sentinels across the mist. Strike them from the shadows before they notch an arrow!"`,
        trustDelta: isFirst ? 8 : 0
      };
    }

    if (topic === 'deed_dark_castle') {
      const isFirst = !this.discussedTopics.has('deed_dark_castle');
      this.discussedTopics.add('deed_dark_castle');
      return {
        response: `"[Gasp] The ancient warding monoliths in the village square are blazing with ethereal fire! The 5 Sacred Seals have been broken! The Dark King's obsidian fortress is exposed! You are the champion foretold in our sacred chronicles, Zuzu! Go and vanquish the sovereign of the dead!"`,
        trustDelta: isFirst ? 20 : 0
      };
    }

    // Branch 3: Lore & Secrets
    if (topic === 'lore_dark_king') {
      return {
        response: `"The Dark King commands ancient necrotic magic from atop the Dark Castle. He tested his soul magic by casting a permanent nocturnal curse over Vivefall! He cannot be wounded by plain stones or sticks — you must forge diamond weapons, brew swift healing potions, and wear heavy armor to face his dark magic!"`,
        trustDelta: 4
      };
    }

    if (topic === 'lore_survival_tips') {
      return {
        response: `"Listen closely: In the snow tundras, freezing blizzards can blind you; keep warm stew and torches close. In cherry blossom groves, giant spiders nest in the canopy. And deep in the subterranean caverns, never dig down without water to freeze treacherous lava pools!"`,
        trustDelta: 4
      };
    }

    if (topic === 'lore_village_rumors') {
      const rumors = [
        `"Old Silas swears he spotted a shadowy winged terror circling the peak beyond the Dark Castle..."`,
        `"The soil near the pumpkin patches grows richer under the moonlight. The dead seem to fear the scent of pumpkin lanterns."`,
        `"They say inside the Dark Castle lies the ancient Mystic Book of Return — capable of unweaving any curse!"`
      ];
      return {
        response: rumors[Math.floor(Math.random() * rumors.length)],
        trustDelta: 2
      };
    }

    // Branch 4: Gift Giving (Increases Trust)
    if (topic === 'gift_bread') {
      return {
        response: `"Fresh, warm bread! Oh, what a blessed gift. Traveling on an empty stomach is treacherous. Thank you so much, Zuzu!"`,
        trustDelta: 8,
        giftConsumed: 'bread'
      };
    }

    if (topic === 'gift_flower') {
      if (this.age === 'child') {
        return {
          response: `"A pretty wildflower for me?! YAY! It smells like sweet sunshine! I'm going to keep it safe in my secret treasure box! Thank you, Zuzu!!"`,
          trustDelta: 12,
          giftConsumed: 'flower'
        };
      } else if (this.gender === 'female') {
        return {
          response: `"What a gorgeous blossom! In a land tormented by nightfall, such delicate beauty warms the spirit. You have a poetic heart, Zuzu. Thank you."`,
          trustDelta: 12,
          giftConsumed: 'flower'
        };
      } else {
        return {
          response: `"A flower from the quiet glades. It is easy to forget the beauty of Vivefall when we are surrounded by monsters. I appreciate your kindness, traveler."`,
          trustDelta: 10,
          giftConsumed: 'flower'
        };
      }
    }

    if (topic === 'gift_emerald') {
      return {
        response: `"A sparkling emerald?! Heavens above, Zuzu! Such generosity is unheard of! You honor our entire house with this treasure!"`,
        trustDelta: 16,
        giftConsumed: 'emerald'
      };
    }

    if (topic === 'gift_apple') {
      return {
        response: `"A crisp, sweet apple! What a delightful snack for long days. Thank you, Zuzu!"`,
        trustDelta: 10,
        giftConsumed: 'apple'
      };
    }

    // Branch 5: Companion Recruitment & Orders
    if (topic === 'recruit_companion') {
      if (this.age === 'child') {
        return {
          response: `"I wanna go on an adventure so bad!! But the elders say I have to stay safe inside the village walls until I grow bigger. But take this lucky gift from my pocket — it'll protect you against the Dark King!"`,
          trustDelta: 5,
          childGift: true
        };
      }
      return {
        response: `"It would be my highest honor, Zuzu. I swear my blade and my life to your cause. No thrall of the Dark King shall strike you down while breath remains in my chest!"`,
        trustDelta: 0,
        companionAction: 'recruit'
      };
    }

    if (topic === 'companion_follow') {
      return {
        response: `"Right behind you, Zuzu! Lead on!"`,
        trustDelta: 0,
        companionAction: 'follow'
      };
    }

    if (topic === 'companion_wait') {
      return {
        response: `"Understood. I will hold this position and guard the perimeter. Stay safe out there, friend!"`,
        trustDelta: 0,
        companionAction: 'wait'
      };
    }

    if (topic === 'companion_dismiss') {
      return {
        response: `"Farewell for now, Zuzu. Our battles together were glorious! Come find me whenever you need a loyal blade again."`,
        trustDelta: 0,
        companionAction: 'dismiss'
      };
    }

    if (topic === 'about_family') {
      if (this.familyMembers && this.familyMembers.length > 0) {
        const names = this.familyMembers.map(m => `${m.name.split(' ')[0]} (${m.familyRole})`).join(' and ');
        return {
          response: `"I live right here in our family manor with ${names}. Every morning we share breakfast around the table before heading to work, and gather again at sunset!"`,
          trustDelta: this.discussedTopics.has('about_family') ? 0 : 8
        };
      }
      return {
        response: `"All of us in Vivefall look out for one another like one big family."`,
        trustDelta: 4
      };
    }

    if (topic === 'about_schedule') {
      const sched = {
        sleeping: `right now I'm resting in bed until 06:00 sunrise.`,
        breakfast: `I'm sharing breakfast at home before work begins at 07:30.`,
        commute_work: `I'm on my way to start my shift: ${this.workLabel}.`,
        working: `I'm busy ${this.workLabel.toLowerCase()} until midday break at 12:30.`,
        plaza_break: `I'm enjoying my midday break by the fountain in the Grand Plaza.`,
        afternoon_work: `I'm finishing my afternoon shift (${this.workLabel.toLowerCase()}) until 17:30.`,
        commute_home: `work is done! I'm walking home to my family for supper.`,
        dinner: `my family is gathered around the dining table for dinner right now.`,
        evening_porch: `I'm enjoying the warm lantern glow outside before turning in at 20:30.`
      };
      return {
        response: `"My days follow the town bell — ${sched[this.activityState] || 'tending to my daily village duties.'}"`,
        trustDelta: this.discussedTopics.has('about_schedule') ? 0 : 6
      };
    }

    // Default fallback
    return {
      response: `"May fortune light your steps, Zuzu."`,
      trustDelta: 0
    };
  }

  buildModel() {
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    const headTex = createVillagerHeadTexture(this.gender, this.age);
    const robeTex = createVillagerRobeTexture(this.gender, this.age, Math.floor(Math.random() * 5));

    const skinMat = new THREE.MeshLambertMaterial({ 
      color: this.age === 'child' ? 0xf3b49a : (this.gender === 'female' ? 0xe8a98f : 0xdf9f7f) 
    });
    const headFrontMat = new THREE.MeshLambertMaterial({ map: headTex });
    
    const headMaterials = [
      skinMat, skinMat, skinMat, skinMat, headFrontMat, skinMat
    ];

    const robeMat = new THREE.MeshLambertMaterial({ map: robeTex });
    const collarMat = new THREE.MeshLambertMaterial({ color: 0x4a2e1d });
    const shoeMat = new THREE.MeshLambertMaterial({ color: 0x222222 });

    const torsoGeom = new THREE.BoxGeometry(0.55, 0.85, 0.45);
    const torsoMesh = new THREE.Mesh(torsoGeom, robeMat);
    torsoMesh.position.set(0, 0.82, 0);
    this.mesh.add(torsoMesh);

    const collarGeom = new THREE.BoxGeometry(0.58, 0.1, 0.48);
    const collarMesh = new THREE.Mesh(collarGeom, collarMat);
    collarMesh.position.set(0, 1.2, 0);
    this.mesh.add(collarMesh);

    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 1.45, 0);
    
    const headGeom = new THREE.BoxGeometry(0.48, 0.48, 0.48);
    const headMesh = new THREE.Mesh(headGeom, headMaterials);
    this.headGroup.add(headMesh);
    
    // Distinct nose: smaller cute nose for females & children
    const noseWidth = this.age === 'child' ? 0.08 : (this.gender === 'female' ? 0.09 : 0.12);
    const noseHeight = this.age === 'child' ? 0.14 : (this.gender === 'female' ? 0.16 : 0.22);
    const noseDepth = this.age === 'child' ? 0.10 : (this.gender === 'female' ? 0.12 : 0.16);
    const noseGeom = new THREE.BoxGeometry(noseWidth, noseHeight, noseDepth);
    const noseMesh = new THREE.Mesh(noseGeom, skinMat);
    noseMesh.position.set(0, -0.05, 0.26);
    this.headGroup.add(noseMesh);

    // Female Hair: Volumetric hair cap and long side braids/locks
    if (this.gender === 'female') {
      const hairPalettes = [0x3c2214, 0xb88842, 0x6e2613, 0x1d1410, 0x8a4b2a];
      const hairColor = hairPalettes[Math.floor(Math.random() * hairPalettes.length)];
      const hairMat = new THREE.MeshLambertMaterial({ color: hairColor });

      // Hair top volume
      const hairTopGeom = new THREE.BoxGeometry(0.52, 0.18, 0.52);
      const hairTop = new THREE.Mesh(hairTopGeom, hairMat);
      hairTop.position.set(0, 0.18, 0);
      this.headGroup.add(hairTop);

      // Left braid/strand
      const braidGeom = new THREE.BoxGeometry(0.12, 0.44, 0.14);
      const leftBraid = new THREE.Mesh(braidGeom, hairMat);
      leftBraid.position.set(-0.24, -0.16, 0.08);
      this.headGroup.add(leftBraid);

      // Right braid/strand
      const rightBraid = new THREE.Mesh(braidGeom, hairMat);
      rightBraid.position.set(0.24, -0.16, 0.08);
      this.headGroup.add(rightBraid);

      // Floral hair pin
      const pinGeom = new THREE.BoxGeometry(0.08, 0.08, 0.08);
      const pinMat = new THREE.MeshLambertMaterial({ color: 0xff6b81 });
      const pin = new THREE.Mesh(pinGeom, pinMat);
      pin.position.set(0.22, 0.16, 0.22);
      this.headGroup.add(pin);
    }
    
    this.mesh.add(this.headGroup);

    const armGeom = new THREE.BoxGeometry(0.65, 0.22, 0.24);
    const armMesh = new THREE.Mesh(armGeom, robeMat);
    armMesh.position.set(0, 0.72, 0.26);
    this.mesh.add(armMesh);

    this.leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.48, 0.18), shoeMat);
    this.leftLeg.position.set(-0.11, 0.24, 0);
    this.mesh.add(this.leftLeg);

    this.rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.48, 0.18), shoeMat);
    this.rightLeg.position.set(0.11, 0.24, 0);
    this.mesh.add(this.rightLeg);

    // Companion Sword (Iron Sword equipped on companion's right side)
    this.companionSwordMesh = new THREE.Group();
    const bladeGeom = new THREE.BoxGeometry(0.08, 0.52, 0.03);
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0xd8dde5, metalness: 0.8, roughness: 0.25 });
    const blade = new THREE.Mesh(bladeGeom, bladeMat);
    blade.position.set(0, 0.26, 0);
    this.companionSwordMesh.add(blade);

    const guardGeom = new THREE.BoxGeometry(0.22, 0.04, 0.06);
    const guardMat = new THREE.MeshLambertMaterial({ color: 0xc89832 });
    const guard = new THREE.Mesh(guardGeom, guardMat);
    guard.position.set(0, 0.02, 0);
    this.companionSwordMesh.add(guard);

    const hiltGeom = new THREE.BoxGeometry(0.05, 0.12, 0.05);
    const hiltMat = new THREE.MeshLambertMaterial({ color: 0x4e2c14 });
    const hilt = new THREE.Mesh(hiltGeom, hiltMat);
    hilt.position.set(0, -0.06, 0);
    this.companionSwordMesh.add(hilt);

    this.companionSwordMesh.position.set(0.32, 0.70, 0.22);
    this.companionSwordMesh.rotation.set(0.3, 0, -0.2);
    this.companionSwordMesh.visible = this.isCompanion;
    this.mesh.add(this.companionSwordMesh);

    // Role-specific 3D accessories & handheld work tools!
    this.toolPivot = new THREE.Group();
    this.toolPivot.position.set(0.30, 0.76, 0.28);
    this.mesh.add(this.toolPivot);
    const woodMat = new THREE.MeshLambertMaterial({ color: 0x6f4323 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.25 });

    if (this.jobType === 'blacksmith') {
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.06), woodMat);
      handle.position.set(0, 0.16, 0);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.12, 0.12), steelMat);
      head.position.set(0, 0.36, 0);
      this.toolPivot.add(handle, head);
      // Leather smith apron accent
      const apron = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.48, 0.05), new THREE.MeshLambertMaterial({ color: 0x3b2314 }));
      apron.position.set(0, 0.65, 0.24);
      this.mesh.add(apron);
    } else if (this.jobType === 'farmer') {
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.62, 0.05), woodMat);
      handle.position.set(0, 0.22, 0);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.06), steelMat);
      blade.position.set(0.08, 0.50, 0);
      this.toolPivot.add(handle, blade);
      // Woven straw sun hat
      const brim = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.05, 0.76), new THREE.MeshLambertMaterial({ color: 0xe6c35c }));
      brim.position.set(0, 0.25, 0);
      const crown = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.14, 0.48), new THREE.MeshLambertMaterial({ color: 0xd4aa3c }));
      crown.position.set(0, 0.32, 0);
      this.headGroup.add(brim, crown);
    } else if (this.jobType === 'guard') {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.56, 0.03), steelMat);
      blade.position.set(0, 0.28, 0);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.06), new THREE.MeshLambertMaterial({ color: 0xd9a72c }));
      this.toolPivot.add(blade, guard);
      // Round town crest shield on left arm
      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.44, 0.36), new THREE.MeshStandardMaterial({ color: 0x1e40af, metalness: 0.4, roughness: 0.5 }));
      shield.position.set(-0.34, 0.76, 0.22);
      this.mesh.add(shield);
      // Iron helm band
      const helm = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.16, 0.52), steelMat);
      helm.position.set(0, 0.20, 0);
      this.headGroup.add(helm);
    } else if (this.jobType === 'herbalist') {
      const flask = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.20, 0.14), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
      flask.position.set(0, 0.10, 0.06);
      this.toolPivot.add(flask);
    } else if (this.jobType === 'elder') {
      const scroll = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.06), new THREE.MeshLambertMaterial({ color: 0xfef3c7 }));
      scroll.position.set(0, 0.12, 0.05);
      this.toolPivot.add(scroll);
      // Tall royal elder hat
      const hat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.46), new THREE.MeshLambertMaterial({ color: 0x312e81 }));
      hat.position.set(0, 0.34, 0);
      const goldBand = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.06, 0.49), new THREE.MeshLambertMaterial({ color: 0xfbbf24 }));
      goldBand.position.set(0, 0.26, 0);
      this.headGroup.add(hat, goldBand);
    } else if (this.jobType === 'baker' || this.jobType === 'merchant') {
      const loaf = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.12, 0.14),
        new THREE.MeshLambertMaterial({ color: this.jobType === 'baker' ? 0xd98a3c : 0x7c3aed })
      );
      loaf.position.set(0, 0.06, 0.06);
      this.toolPivot.add(loaf);
    }

    // Floating Nameplate & Live RDR2 Activity Badge Sprite
    this.nameplateCanvas = document.createElement('canvas');
    this.nameplateCanvas.width = 256;
    this.nameplateCanvas.height = 68;
    this.nameplateTex = new THREE.CanvasTexture(this.nameplateCanvas);
    this.nameplateTex.minFilter = THREE.LinearFilter;
    const npMat = new THREE.SpriteMaterial({ map: this.nameplateTex, transparent: true, depthTest: false });
    this.nameplateSprite = new THREE.Sprite(npMat);
    this.nameplateSprite.position.set(0, this.age === 'child' ? 2.45 : 2.18, 0);
    this.nameplateSprite.scale.set(2.0, 0.54, 1);
    this.mesh.add(this.nameplateSprite);
    this.refreshNameplate();

    // Child scaling
    if (this.age === 'child') {
      this.mesh.scale.set(0.58, 0.58, 0.58);
    }

    this.mesh.traverse(child => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  swingWeapon() {
    if (!this.companionSwordMesh) return;
    let start = performance.now();
    const origRotX = this.companionSwordMesh.rotation.x;
    const anim = () => {
      const p = (performance.now() - start) / 220;
      if (p >= 1) {
        this.companionSwordMesh.rotation.x = origRotX;
      } else {
        this.companionSwordMesh.rotation.x = origRotX + Math.sin(p * Math.PI) * 1.4;
        requestAnimationFrame(anim);
      }
    };
    requestAnimationFrame(anim);
  }

  takeDamage(amount, attacker = null) {
    if (this.isDead) return;
    if (this.isSleeping) {
      this.isSleeping = false;
      this.mesh.rotation.x = 0;
      this.mesh.rotation.z = 0;
    }

    const isAttackedByPlayer = (attacker === this.engine.player) || 
      (attacker === null && this.engine.player && this.position.distanceTo(this.engine.player.position) < 4.5);

    if (isAttackedByPlayer) {
      // Attacking villager decreases trust score!
      const penalty = this.isCompanion ? -20 : -35;
      this.changeTrust(penalty, "Attacked by player!");

      // If companion and trust drops below 40, companion abandons player
      if (this.isCompanion && this.trust < 40) {
        this.isCompanion = false;
        this.companionOrder = 'none';
        if (this.companionSwordMesh) this.companionSwordMesh.visible = false;
        this.showTrustNotification(`💔 ${this.name} broke the companion oath due to your hostility!`, '#ef4444');
      }

      // Nearby villagers witness this crime and also lose trust!
      if (this.engine.mobs && this.engine.mobs.mobs) {
        this.engine.mobs.mobs.forEach(m => {
          if (m instanceof Villager && m !== this && !m.isDead && m.position.distanceTo(this.position) < 18) {
            m.changeTrust(-15, "Witnessed violence against villager");
            m.isRunningAway = true;
            m.runAwayTimer = 4.5;
          }
        });
      }
    }

    // Companion Downed Protection (Essential NPC system like Skyrim!)
    if (this.isCompanion && (this.health - amount <= 0)) {
      this.health = 1;
      this.isDowned = true;
      this.downedTimer = 0;
      this.mesh.rotation.x = Math.PI / 4;
      this.engine.sounds?.playHit?.();
      this.flashRed();
      this.showTrustNotification(`🛡️ Companion ${this.name} is downed! Defend them until danger clears!`, '#f59e0b');
      return;
    }

    this.health = Math.max(0, this.health - amount);
    this.engine.sounds?.playHit?.();
    this.flashRed();

    this.isRunningAway = true;
    this.runAwayTimer = 3.5;
    this.wanderTimer = 0;

    const sourcePos = (attacker && attacker.position) || this.engine.player?.position || this.position;
    const kb = new THREE.Vector3().subVectors(this.position, sourcePos);
    kb.y = 0;
    kb.normalize().multiplyScalar(4.5);
    this.velocity.x = kb.x;
    this.velocity.z = kb.z;
    this.velocity.y = 4.0;

    if (this.health <= 0) this.die();
  }

  flashRed() {
    this.mesh.traverse(child => {
      if (child.isMesh && child.material && !Array.isArray(child.material) && child.material.color) {
        if (!child.materialIsCloned) {
          child.material = child.material.clone();
          child.materialIsCloned = true;
          child.originalColor = child.material.color.clone();
        }
        child.material.color.setHex(0xff3333);
      }
    });
    setTimeout(() => {
      this.mesh.traverse(child => {
        if (child.isMesh && child.material && !Array.isArray(child.material) && child.material.color && child.originalColor) {
          child.material.color.copy(child.originalColor);
        }
      });
    }, 200);
  }

  die() {
    this.releaseBed();
    this.isDead = true;
    this.engine.unlockAchievement('defeat_mobs');
    let startTime = performance.now();
    const anim = () => {
      const progress = (performance.now() - startTime) / 450;
      if (progress >= 1) {
        this.mesh.parent?.remove(this.mesh);
      } else {
        this.mesh.rotation.z = progress * (Math.PI / 2);
        this.mesh.position.y = this.position.y - progress * 0.3;
        requestAnimationFrame(anim);
      }
    };
    requestAnimationFrame(anim);
  }

  releaseBed() {
    if (this.homeBed) {
      const k = `${Math.floor(this.homeBed.x)},${Math.floor(this.homeBed.y)},${Math.floor(this.homeBed.z)}`;
      if (Villager.claimedBeds.get(k) === this) Villager.claimedBeds.delete(k);
    }
  }

  assignBed(bed, partner) {
    this.releaseBed();
    this.homeBed = { x: bed.x, y: bed.y, z: bed.z };
    this.targetBed = this.homeBed;
    this.cachedDoorway = null;
    const k1 = `${bed.x},${bed.y},${bed.z}`;
    Villager.claimedBeds.set(k1, this);
    if (partner) {
      const k2 = `${partner.x},${partner.y},${partner.z}`;
      Villager.claimedBeds.set(k2, this);
    }
  }

  findHouseDoorway(bx, by, bz) {
    const world = this.engine.world;
    let bestDoor = null;
    let minDoorDistSq = Infinity;

    for (let dx = -3; dx <= 3; dx++) {
      for (let dz = -3; dz <= 3; dz++) {
        if (Math.abs(dx) < 2 && Math.abs(dz) < 2) continue;

        const doorX = bx + dx;
        const doorZ = bz + dz;
        const bFoot = world.getBlock(doorX, by, doorZ);
        const bHead = world.getBlock(doorX, by + 1, doorZ);
        const bFloor = world.getBlock(doorX, by - 1, doorZ);

        if (bFoot === BLOCK.AIR && bHead === BLOCK.AIR && BLOCK_DEFS[bFloor]?.solid) {
          const dirX = Math.sign(dx);
          const dirZ = Math.sign(dz);
          const outsideX = doorX + (Math.abs(dx) >= Math.abs(dz) ? dirX * 1.5 : 0);
          const outsideZ = doorZ + (Math.abs(dz) > Math.abs(dx) ? dirZ * 1.5 : 0);
          const insideX = doorX - (Math.abs(dx) >= Math.abs(dz) ? dirX * 0.8 : 0);
          const insideZ = doorZ - (Math.abs(dz) > Math.abs(dx) ? dirZ * 0.8 : 0);

          const distSq = dx * dx + dz * dz;
          if (distSq < minDoorDistSq) {
            minDoorDistSq = distSq;
            bestDoor = {
              doorX: doorX + 0.5,
              doorZ: doorZ + 0.5,
              outsideX: outsideX + 0.5,
              outsideZ: outsideZ + 0.5,
              insideX: insideX + 0.5,
              insideZ: insideZ + 0.5,
              bedX: bx,
              bedZ: bz
            };
          }
        }
      }
    }
    return bestDoor;
  }

  handleCompanionBehavior(delta) {
    const player = this.engine.player;
    if (!player) return;

    // Seated on bench beside player
    if (this.isSittingOnBench && this.benchSeatPos) {
      this.position.copy(this.benchSeatPos);
      this.mesh.position.copy(this.position);
      this.velocity.set(0, 0, 0);
      if (this.leftLeg && this.rightLeg) {
        this.leftLeg.rotation.x = -Math.PI / 2;
        this.rightLeg.rotation.x = -Math.PI / 2;
      }
      return;
    }

    // 1. Downed recovery state (essential companion system)
    if (this.isDowned) {
      this.downedTimer += delta;
      this.velocity.set(0, 0, 0);
      this.mesh.rotation.x = Math.PI / 4; // Kneeling posture
      
      let hostileNear = false;
      if (this.engine.mobs && this.engine.mobs.mobs) {
        for (const m of this.engine.mobs.mobs) {
          if (!m.isDead && (m instanceof Zombie || m instanceof Skeleton || m instanceof Spider || m instanceof Panther || m instanceof DarkBoss)) {
            if (m.position.distanceTo(this.position) < 7) {
              hostileNear = true;
              break;
            }
          }
        }
      }

      // Automatically recovers after 7 seconds if no monsters right next to them
      if (this.downedTimer >= 7.0 && !hostileNear) {
        this.isDowned = false;
        this.downedTimer = 0;
        this.health = this.maxHealth;
        this.mesh.rotation.x = 0;
        this.showTrustNotification(`✨ [Companion] ${this.name} caught their breath and returned to the fight!`, '#34d399');
      }
      return;
    }

    this.mesh.rotation.x = 0;

    // 2. Scan for hostile mobs
    this.combatTimer -= delta;
    let target = null;
    let minDist = 14;

    if (this.engine.mobs && this.engine.mobs.mobs) {
      for (const m of this.engine.mobs.mobs) {
        if (!m.isDead && (m instanceof Zombie || m instanceof Skeleton || m instanceof Spider || m instanceof Panther || m instanceof DarkBoss)) {
          const distToComp = m.position.distanceTo(this.position);
          const distToPlayer = m.position.distanceTo(player.position);
          const effectiveDist = Math.min(distToComp, distToPlayer);
          
          if (effectiveDist < minDist) {
            minDist = effectiveDist;
            target = m;
          }
        }
      }
    }

    this.combatTarget = target;

    // If companion order is 'wait', stay at waiting location unless a hostile comes within 5.5 blocks
    if (this.companionOrder === 'wait' && (!target || target.position.distanceTo(this.position) > 5.5)) {
      this.velocity.x = 0;
      this.velocity.z = 0;
      this.leftLeg.rotation.x = 0;
      this.rightLeg.rotation.x = 0;
      return;
    }

    // 3. Combat Engagement
    if (this.combatTarget) {
      const dx = this.combatTarget.position.x - this.position.x;
      const dz = this.combatTarget.position.z - this.position.z;
      const dist2D = Math.hypot(dx, dz);

      if (dist2D > 1.8) {
        // Run towards hostile target
        const combatSpeed = this.speed * 2.2;
        this.velocity.x = (dx / dist2D) * combatSpeed;
        this.velocity.z = (dz / dist2D) * combatSpeed;
        this.mesh.rotation.y = Math.atan2(dx, dz);

        const swing = Math.sin(performance.now() * 0.014) * 0.55;
        this.leftLeg.rotation.x = swing;
        this.rightLeg.rotation.x = -swing;
      } else {
        // In melee range! Attack!
        this.velocity.x = 0;
        this.velocity.z = 0;
        this.mesh.rotation.y = Math.atan2(dx, dz);

        if (this.combatTimer <= 0) {
          this.combatTimer = 0.75;
          this.swingWeapon();
          this.engine.sounds?.playHit?.();
          this.combatTarget.takeDamage(7, this);
        }
      }

      // Jump over obstacles while pursuing
      if (this.onGround && (Math.abs(this.velocity.x) > 0.01 || Math.abs(this.velocity.z) > 0.01)) {
        const ax = Math.floor(this.position.x + Math.sign(this.velocity.x) * 0.4);
        const az = Math.floor(this.position.z + Math.sign(this.velocity.z) * 0.4);
        const blockAhead = this.engine.world.getBlock(ax, Math.floor(this.position.y), az);
        const blockAbove = this.engine.world.getBlock(ax, Math.floor(this.position.y + 1.0), az);
        if (BLOCK_DEFS[blockAhead]?.solid && !BLOCK_DEFS[blockAbove]?.solid) {
          this.velocity.y = 8.5;
        }
      }

      this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
      this.mesh.position.copy(this.position);
      return;
    }

    // 4. Following Player (out of combat)
    if (this.companionOrder === 'follow') {
      const distToPlayer = this.position.distanceTo(player.position);

      // Teleport if too far (> 35 blocks)
      if (distToPlayer > 35) {
        this.position.copy(player.position).add(new THREE.Vector3(1.5, 0.2, 1.5));
        this.mesh.position.copy(this.position);
        this.velocity.set(0, 0, 0);
        return;
      }

      // Follow if beyond 2.8 blocks
      if (distToPlayer > 2.8) {
        const dx = player.position.x - this.position.x;
        const dz = player.position.z - this.position.z;
        const dist2D = Math.hypot(dx, dz);
        const followSpeed = distToPlayer > 8 ? this.speed * 2.3 : this.speed * 1.6;

        this.velocity.x = (dx / dist2D) * followSpeed;
        this.velocity.z = (dz / dist2D) * followSpeed;
        this.mesh.rotation.y = Math.atan2(dx, dz);

        const swing = Math.sin(performance.now() * 0.012) * 0.45;
        this.leftLeg.rotation.x = swing;
        this.rightLeg.rotation.x = -swing;

        // Jump over 1-block obstacles
        if (this.onGround) {
          const ax = Math.floor(this.position.x + Math.sign(this.velocity.x) * 0.4);
          const az = Math.floor(this.position.z + Math.sign(this.velocity.z) * 0.4);
          const blockAhead = this.engine.world.getBlock(ax, Math.floor(this.position.y), az);
          const blockAbove = this.engine.world.getBlock(ax, Math.floor(this.position.y + 1.0), az);
          if (BLOCK_DEFS[blockAhead]?.solid && !BLOCK_DEFS[blockAbove]?.solid) {
            this.velocity.y = 8.5;
          }
        }
      } else {
        // Close enough: stand and face forward
        this.velocity.x = 0;
        this.velocity.z = 0;
        this.leftLeg.rotation.x = 0;
        this.rightLeg.rotation.x = 0;
      }

      this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
      this.mesh.position.copy(this.position);
    }
  }

  sitOnBench(x, y, z) {
    this.isSittingOnBench = true;
    this.benchSeatPos = new THREE.Vector3(x, y, z);
    this.position.copy(this.benchSeatPos);
    this.mesh.position.copy(this.position);
    this.velocity.set(0, 0, 0);
    this.mesh.rotation.y = 0;
    if (this.leftLeg && this.rightLeg) {
      this.leftLeg.rotation.x = -Math.PI / 2;
      this.rightLeg.rotation.x = -Math.PI / 2;
    }
  }

  standUpFromBench() {
    if (!this.isSittingOnBench) return;
    this.isSittingOnBench = false;
    this.benchSeatPos = null;
    this.position.y += 0.4;
    this.mesh.position.copy(this.position);
    if (this.leftLeg && this.rightLeg) {
      this.leftLeg.rotation.x = 0;
      this.rightLeg.rotation.x = 0;
    }
  }

  refreshNameplate() {
    if (!this.nameplateCanvas || !this.nameplateTex) return;
    const key = `${this.name}|${this.activityLabel}|${this.isCompanion ? 1 : 0}`;
    if (this._lastNameplateKey === key) return;
    this._lastNameplateKey = key;

    const ctx = this.nameplateCanvas.getContext('2d');
    ctx.clearRect(0, 0, 256, 68);

    // Sleek dark translucent pill
    ctx.fillStyle = 'rgba(10, 15, 28, 0.72)';
    ctx.strokeStyle = this.isCompanion ? '#fbbf24' : 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(10, 6, 236, 56, 12);
    } else {
      ctx.rect(10, 6, 236, 56);
    }
    ctx.fill();
    ctx.stroke();

    // Name line
    ctx.textAlign = 'center';
    ctx.font = 'bold 21px "VT323", monospace';
    ctx.fillStyle = this.isCompanion ? '#fde047' : '#f8fafc';
    ctx.fillText(this.name || 'Villager', 128, 30);

    // Live activity subtitle
    ctx.font = '16px "VT323", monospace';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(this.activityLabel || 'Living Life', 128, 52);

    this.nameplateTex.needsUpdate = true;
  }

  getScheduleSlot(hours) {
    if (hours >= 20.5 || hours < 6.0) return { state: 'sleeping', label: '🌙 Heading to Bed' };
    if (hours >= 6.0 && hours < 7.5) return { state: 'breakfast', label: '🍳 Family Breakfast' };
    if (hours >= 7.5 && hours < 8.0) return { state: 'commute_work', label: '🚶 Heading to Work' };
    if (hours >= 8.0 && hours < 12.5) return { state: 'working', label: `⚒️ ${this.workLabel}` };
    if (hours >= 12.5 && hours < 14.0) return { state: 'plaza_break', label: '☕ Plaza Break' };
    if (hours >= 14.0 && hours < 17.5) return { state: 'afternoon_work', label: `⚒️ ${this.workLabel}` };
    if (hours >= 17.5 && hours < 19.0) return { state: 'dinner', label: '🍽️ Family Dinner' };
    return { state: 'evening_porch', label: '🏮 Evening Stroll' };
  }

  // Returns true if a villager can walk across grid column (x, z) near baseY (avoiding walls, water, furniture!)
  isWalkableNode(x, y, z, goalX, goalZ) {
    const world = this.engine.world;
    if (!world) return false;
    // Allow stepping onto exact goal tile (e.g., beside/onto bed or chair)
    if (x === goalX && z === goalZ) return true;

    const isBlocking = (bid) => {
      if (bid === BLOCK.AIR) return false;
      if (bid === BLOCK.WATER) return true;
      if (bid === BLOCK.FLOWER_RED || bid === BLOCK.FLOWER_YELLOW || bid === BLOCK.FLOWER_BLUE || bid === BLOCK.FLOWER_PINK || bid === BLOCK.TORCH || bid === BLOCK.COPPER_WIRE || bid === BLOCK.LANTERN || bid === BLOCK.LANTERN_ON) return false;
      return !!BLOCK_DEFS[bid]?.solid;
    };

    // Check current level, +1 step up, or -1 step down
    for (const dy of [0, 1, -1]) {
      const fy = y + dy;
      const floor = world.getBlock(x, fy - 1, z);
      const feet = world.getBlock(x, fy, z);
      const head = world.getBlock(x, fy + 1, z);
      const floorSolid = !!BLOCK_DEFS[floor]?.solid && floor !== BLOCK.WATER;
      if (floorSolid && !isBlocking(feet) && !isBlocking(head)) {
        return true;
      }
    }
    return false;
  }

  // Fast node-based A* grid pathfinder (routes around walls, doorways, tables, chairs & beds!)
  computePath(goalWorldX, goalWorldZ, refY = null, maxNodes = 420) {
    const startX = Math.floor(this.position.x);
    const startZ = Math.floor(this.position.z);
    const goalX = Math.floor(goalWorldX);
    const goalZ = Math.floor(goalWorldZ);
    const baseY = refY !== null ? Math.floor(refY) : Math.floor(this.position.y + 0.1);

    if (startX === goalX && startZ === goalZ) {
      return [{ x: goalWorldX, z: goalWorldZ }];
    }

    const key = (x, z) => `${x},${z}`;
    const open = [{ x: startX, z: startZ, g: 0, f: Math.abs(goalX - startX) + Math.abs(goalZ - startZ) }];
    const cameFrom = new Map();
    const gScore = new Map([[key(startX, startZ), 0]]);
    const closed = new Set();
    const dirs = [[1,0],[-1,0],[0,1],[0,-1]];

    let bestNode = { x: startX, z: startZ, h: Math.abs(goalX - startX) + Math.abs(goalZ - startZ) };
    let expanded = 0;

    while (open.length > 0 && expanded < maxNodes) {
      // Pop lowest f node
      let bestIdx = 0;
      for (let i = 1; i < open.length; i++) {
        if (open[i].f < open[bestIdx].f) bestIdx = i;
      }
      const cur = open.splice(bestIdx, 1)[0];
      const ck = key(cur.x, cur.z);
      if (closed.has(ck)) continue;
      closed.add(ck);
      expanded++;

      const hCur = Math.abs(goalX - cur.x) + Math.abs(goalZ - cur.z);
      if (hCur < bestNode.h) bestNode = { x: cur.x, z: cur.z, h: hCur };

      if (cur.x === goalX && cur.z === goalZ) {
        bestNode = { x: cur.x, z: cur.z, h: 0 };
        break;
      }

      for (const [dx, dz] of dirs) {
        const nx = cur.x + dx;
        const nz = cur.z + dz;
        const nk = key(nx, nz);
        if (closed.has(nk)) continue;
        // Clamp search radius to 28 blocks around start
        if (Math.abs(nx - startX) > 28 || Math.abs(nz - startZ) > 28) continue;
        if (!this.isWalkableNode(nx, baseY, nz, goalX, goalZ)) continue;

        const tentG = cur.g + 1;
        if (tentG < (gScore.get(nk) ?? Infinity)) {
          cameFrom.set(nk, ck);
          gScore.set(nk, tentG);
          const h = Math.abs(goalX - nx) + Math.abs(goalZ - nz);
          open.push({ x: nx, z: nz, g: tentG, f: tentG + h });
        }
      }
    }

    // Reconstruct waypoint nodes (centered on each block: +0.5, +0.5)
    const nodes = [];
    let traceKey = key(bestNode.x, bestNode.z);
    while (traceKey && traceKey !== key(startX, startZ)) {
      const [px, pz] = traceKey.split(',').map(Number);
      nodes.unshift({ x: px + 0.5, z: pz + 0.5 });
      traceKey = cameFrom.get(traceKey);
    }
    if (bestNode.x === goalX && bestNode.z === goalZ && nodes.length > 0) {
      nodes[nodes.length - 1] = { x: goalWorldX, z: goalWorldZ };
    }
    return nodes;
  }

  // Follow cached node-based A* path smoothly with anti-stuck recovery!
  followPathTo(goalX, goalZ, refY, delta, speedMult = 1.0) {
    const goalDist = Math.hypot(goalX - this.position.x, goalZ - this.position.z);
    if (goalDist <= 0.55) {
      this.navPath = [];
      this.navStuckTimer = 0;
      this.velocity.x = 0;
      this.velocity.z = 0;
      this.isMoving = false;
      this.leftLeg.rotation.x = 0;
      this.rightLeg.rotation.x = 0;
      this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
      this.mesh.position.copy(this.position);
      return true;
    }

    const goalKey = `${Math.floor(goalX)},${Math.floor(goalZ)}`;
    this.navRepathTimer = (this.navRepathTimer || 0) - delta;
    if (!this.navPath || this.navGoalKey !== goalKey || (this.navPath.length === 0 && this.navRepathTimer <= 0) || this.navRepathTimer <= -1.6) {
      this.navGoalKey = goalKey;
      this.navPath = this.computePath(goalX, goalZ, refY);
      this.navRepathTimer = 1.4 + Math.random() * 0.6;
    }

    // Anti-stuck progress tracker
    if (!this.navLastPos) this.navLastPos = this.position.clone();
    this.navStuckTimer = (this.navStuckTimer || 0) + delta;
    if (this.navStuckTimer > 1.2) {
      const moved = Math.hypot(this.position.x - this.navLastPos.x, this.position.z - this.navLastPos.z);
      this.navLastPos.copy(this.position);
      if (moved < 0.22) {
        // Recompute A* path and pop blocked node if needed
        this.navPath = this.computePath(goalX, goalZ, refY);
        this.navNudgeCount = (this.navNudgeCount || 0) + 1;
        if (this.navNudgeCount >= 3) {
          // Safe soft unstuck nudge onto next node (prevents doorway crowding deadlocks!)
          const next = this.navPath[0];
          if (next) {
            this.position.x = next.x;
            this.position.z = next.z;
            this.navPath.shift();
          }
          this.navNudgeCount = 0;
        }
      } else {
        this.navNudgeCount = 0;
      }
      this.navStuckTimer = 0;
    }

    // Advance along waypoint node queue
    while (this.navPath.length > 0 && Math.hypot(this.navPath[0].x - this.position.x, this.navPath[0].z - this.position.z) < 0.42) {
      this.navPath.shift();
    }

    const wp = this.navPath.length > 0 ? this.navPath[0] : { x: goalX, z: goalZ };
    this.steerToward(wp.x, wp.z, delta, speedMult);
    return false;
  }

  steerToward(targetX, targetZ, delta, speedMult = 1.0) {
    const dx = targetX - this.position.x;
    const dz = targetZ - this.position.z;
    const dist2D = Math.hypot(dx, dz);
    if (dist2D <= 0.35) {
      this.velocity.x = 0;
      this.velocity.z = 0;
      this.isMoving = false;
      this.leftLeg.rotation.x = 0;
      this.rightLeg.rotation.x = 0;
      this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
      this.mesh.position.copy(this.position);
      return true; // arrived!
    }

    const spd = this.speed * speedMult;
    let vx = (dx / dist2D) * spd;
    let vz = (dz / dist2D) * spd;

    const forwardX = Math.floor(this.position.x + Math.sign(vx) * 0.45);
    const forwardZ = Math.floor(this.position.z + Math.sign(vz) * 0.45);
    const blockAhead = this.engine.world.getBlock(forwardX, Math.floor(this.position.y), forwardZ);
    const blockAbove = this.engine.world.getBlock(forwardX, Math.floor(this.position.y + 1.0), forwardZ);

    if (BLOCK_DEFS[blockAhead]?.solid) {
      if (!BLOCK_DEFS[blockAbove]?.solid) {
        if (this.onGround) this.velocity.y = 8.5;
      } else {
        const canMoveX = !BLOCK_DEFS[this.engine.world.getBlock(forwardX, Math.floor(this.position.y), Math.floor(this.position.z))]?.solid;
        const canMoveZ = !BLOCK_DEFS[this.engine.world.getBlock(Math.floor(this.position.x), Math.floor(this.position.y), forwardZ)]?.solid;
        if (canMoveX && !canMoveZ) { vz = 0; vx = Math.sign(vx) * spd; }
        else if (canMoveZ && !canMoveX) { vx = 0; vz = Math.sign(vz) * spd; }
      }
    }

    this.velocity.x = vx;
    this.velocity.z = vz;
    this.mesh.rotation.y = Math.atan2(vx, vz);
    this.isMoving = true;

    const swing = Math.sin(performance.now() * 0.0085 * speedMult) * 0.45;
    this.leftLeg.rotation.x = swing;
    this.rightLeg.rotation.x = -swing;

    if (this.age === 'child' && this.onGround && Math.random() < 0.03) {
      this.velocity.y = 5.0;
    }

    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
    this.mesh.position.copy(this.position);
    return false;
  }

  performWorkAction(delta) {
    this.workActionTimer += delta;
    const t = this.workActionTimer;

    if (this.toolPivot) {
      if (this.jobType === 'blacksmith') {
        // Hammer forging strikes + bright sparks!
        this.toolPivot.rotation.x = -Math.abs(Math.sin(t * 5.2)) * 1.45;
        if (Math.sin(t * 5.2) < -0.92 && Math.random() < 0.35 && this.engine.spawnSparkParticle) {
          this.engine.spawnSparkParticle(this.position.x + Math.sin(this.mesh.rotation.y) * 0.6, this.position.y + 0.9, this.position.z + Math.cos(this.mesh.rotation.y) * 0.6);
        }
      } else if (this.jobType === 'farmer') {
        // Gentle tilling / harvesting sweep
        this.toolPivot.rotation.x = Math.sin(t * 2.8) * 0.65;
        this.headGroup.rotation.x = 0.25 + Math.sin(t * 2.8) * 0.1;
      } else if (this.jobType === 'merchant' || this.jobType === 'baker' || this.jobType === 'herbalist' || this.jobType === 'elder') {
        // Welcoming gestures & nodding
        this.toolPivot.rotation.x = Math.sin(t * 1.6) * 0.18;
        this.headGroup.rotation.y = Math.sin(t * 0.9) * 0.35;
      }
    }
  }

  update(delta) {
    if (this.isDead) return;

    // Hide distant nameplates cleanly for immersion & crisp FPS
    if (this.nameplateSprite && this.engine.player) {
      const distSq = this.position.distanceToSquared(this.engine.player.position);
      this.nameplateSprite.visible = distSq < 324; // 18 blocks
    }

    if (this.isSittingOnBench && this.benchSeatPos) {
      this.position.copy(this.benchSeatPos);
      this.mesh.position.copy(this.position);
      this.velocity.set(0, 0, 0);
      if (this.leftLeg && this.rightLeg) {
        this.leftLeg.rotation.x = -Math.PI / 2;
        this.rightLeg.rotation.x = -Math.PI / 2;
      }
      this.activityLabel = '🪑 Resting on Bench';
      this.refreshNameplate();
      return;
    }

    // Active Companion Behavior (Follow & Combat Defense)
    if (this.isCompanion) {
      this.activityLabel = this.companionOrder === 'wait' ? '🛡️ Guarding' : '👑 Following Zuzu';
      this.refreshNameplate();
      this.handleCompanionBehavior(delta);
      return;
    }

    if (this.isRunningAway) {
      this.runAwayTimer -= delta;
      if (this.runAwayTimer <= 0) this.isRunningAway = false;
      this.activityLabel = '😱 Fleeing Danger!';
      this.refreshNameplate();
      this.wander(delta);
      return;
    }

    const hours = (this.engine.timeOfDay / 24000) * 24.0;
    const sched = this.getScheduleSlot(hours);
    const isNight = sched.state === 'sleeping';

    // 1. If currently sleeping in bed
    if (this.isSleeping) {
      if (!isNight) {
        // Wake up refreshed at sunrise (06:00) and step beside bed!
        this.isSleeping = false;
        this.targetBed = null;
        this.mesh.rotation.set(0, Math.random() * Math.PI * 2, 0);
        this.position.y += 0.55;
        this.mesh.position.copy(this.position);
      } else {
        this.velocity.set(0, 0, 0);
        this.mesh.position.copy(this.position);
        this.mesh.rotation.x = Math.PI / 2;
        this.mesh.rotation.y = this.sleepAngle || 0;
        this.mesh.rotation.z = 0;
        this.leftLeg.rotation.x = 0;
        this.rightLeg.rotation.x = 0;
        if (Math.random() < 0.015) this.spawnZzzParticle();
        this.activityLabel = '💤 Sleeping';
        this.refreshNameplate();
        return;
      }
    }

    // Update live schedule label on nameplate
    this.activityState = sched.state;
    this.activityLabel = sched.label;
    this.refreshNameplate();

    // Reset tool/head rotation when not actively working
    if (this.toolPivot && sched.state !== 'working' && sched.state !== 'afternoon_work') {
      this.toolPivot.rotation.x *= 0.85;
    }
    if (this.headGroup && sched.state !== 'working' && sched.state !== 'afternoon_work') {
      this.headGroup.rotation.x *= 0.85;
      this.headGroup.rotation.y *= 0.85;
    }

    // 2. Family Life & Daily Schedule (Node-based A* routing through wide doorways & town streets!)
    if (this.homeData && !isNight) {
      const refY = this.homeData.center.y;

      // A. Breakfast & Dinner: Gather around the family manor dining table!
      if (sched.state === 'breakfast' || sched.state === 'dinner') {
        const seatOffset = this.familyRole === 'father' ? -0.9 : (this.familyRole === 'mother' ? 0.9 : 0);
        const goalX = this.homeData.tablePos.x + seatOffset;
        const goalZ = this.homeData.tablePos.z + (this.familyRole === 'child' ? -0.8 : 0.8);
        const arrived = this.followPathTo(goalX, goalZ, refY, delta, 1.0);
        if (arrived) {
          this.mesh.rotation.y = Math.atan2(this.homeData.tablePos.x - this.position.x, this.homeData.tablePos.z - this.position.z);
          this.activityLabel = sched.state === 'breakfast' ? '🍳 Eating Breakfast' : '🍽️ Eating Dinner';
          this.refreshNameplate();
        }
        return;
      }

      // B. Commute & Work Shifts (A* straight to workplace + active animated work!)
      if (sched.state === 'commute_work' || sched.state === 'working' || sched.state === 'afternoon_work') {
        if (this.jobType === 'guard' && this.village?.center && sched.state !== 'commute_work') {
          this.guardPatrolAngle += delta * 0.35;
          const px = this.village.center.x + Math.cos(this.guardPatrolAngle) * 5.0;
          const pz = this.village.center.z + Math.sin(this.guardPatrolAngle) * 5.0;
          this.followPathTo(px, pz, refY, delta, 0.9);
          return;
        }
        if (this.workData?.pos) {
          const arrived = this.followPathTo(this.workData.pos.x, this.workData.pos.z, this.workData.pos.y, delta, 1.15);
          if (arrived) {
            this.performWorkAction(delta);
            if (this.age === 'child' && Math.random() < 0.03 && this.onGround) {
              this.velocity.y = 5.4;
            }
          } else {
            this.activityLabel = `🚶 Going to ${this.workLabel}`;
            this.refreshNameplate();
          }
          return;
        }
      }

      // C. Midday Plaza Break: Gather near the central fountain & benches
      if (sched.state === 'plaza_break' && this.village?.plazaPoints?.length) {
        const idx = this.familyRole === 'father' ? 0 : (this.familyRole === 'mother' ? 1 : 2);
        const pt = this.village.plazaPoints[idx % this.village.plazaPoints.length];
        const arrived = this.followPathTo(pt.x, pt.z, pt.y, delta, 0.95);
        if (arrived) {
          this.mesh.rotation.y = Math.atan2(this.village.center.x - this.position.x, this.village.center.z - this.position.z);
        }
        return;
      }

      // D. Evening Lantern Stroll near Family Porch
      if (sched.state === 'evening_porch' && this.homeData.porchPos) {
        const off = this.familyRole === 'father' ? -1.1 : (this.familyRole === 'mother' ? 1.1 : 0);
        const arrived = this.followPathTo(this.homeData.porchPos.x + off, this.homeData.porchPos.z, refY, delta, 0.85);
        if (arrived && this.village?.center) {
          this.mesh.rotation.y = Math.atan2(this.village.center.x - this.position.x, this.village.center.z - this.position.z);
        }
        return;
      }
    }

    // 3. Bedtime / Nighttime: Node-based A* path straight to assigned family bed!
    if (isNight && !this.isRunningAway) {
      if (this.homeBed) {
        const b = this.engine.world.getBlock(this.homeBed.x, this.homeBed.y, this.homeBed.z);
        if (b !== BLOCK.BED_HEAD && b !== BLOCK.BED_FOOT) {
          this.releaseBed();
          this.homeBed = null;
          this.targetBed = null;
        } else {
          this.targetBed = this.homeBed;
        }
      }

      if (!this.targetBed) {
        this.sleepCheckTimer -= delta;
        if (this.sleepCheckTimer <= 0) {
          this.sleepCheckTimer = 1.0;
          this.findNearestBed();
        }
      }

      if (this.targetBed) {
        const bx = Math.floor(this.targetBed.x);
        const by = Math.floor(this.targetBed.y);
        const bz = Math.floor(this.targetBed.z);
        const bedCenterX = bx + 0.5;
        const bedCenterZ = bz + 0.5;
        const distToBed = Math.hypot(this.position.x - bedCenterX, this.position.z - bedCenterZ);

        // Snap cleanly into bed laying HORIZONTALLY when beside assigned mattress!
        if (distToBed < 1.35) {
          this.isSleeping = true;
          this.navPath = [];
          this.velocity.set(0, 0, 0);

          let headX = bx, headY = by, headZ = bz;
          let footX = bx, footZ = bz;
          const bid = this.engine.world.getBlock(bx, by, bz);
          const neighbors = [{ x: 1, z: 0 }, { x: -1, z: 0 }, { x: 0, z: 1 }, { x: 0, z: -1 }];
          const partnerType = bid === BLOCK.BED_FOOT ? BLOCK.BED_HEAD : BLOCK.BED_FOOT;

          for (const n of neighbors) {
            if (this.engine.world.getBlock(bx + n.x, by, bz + n.z) === partnerType) {
              if (bid === BLOCK.BED_FOOT) {
                headX = bx + n.x;
                headZ = bz + n.z;
              } else {
                footX = bx + n.x;
                footZ = bz + n.z;
              }
              break;
            }
          }

          this.sleepAngle = Math.atan2(headX - footX, headZ - footZ);
          this.position.set(footX + 0.5, headY + 0.68, footZ + 0.5);
          this.mesh.position.copy(this.position);
          this.mesh.rotation.set(Math.PI / 2, this.sleepAngle, 0);
          this.leftLeg.rotation.x = 0;
          this.rightLeg.rotation.x = 0;
          this.activityLabel = '💤 Sleeping';
          this.refreshNameplate();
          return;
        }

        // Navigate via A* nodes straight through the wide doorway to the assigned bed!
        this.activityLabel = '🌙 Heading to Bed';
        this.refreshNameplate();
        this.followPathTo(bedCenterX, bedCenterZ, by, delta, 1.15);
        return;
      }
    }

    // 4. Fallback only if no home/bed/schedule assigned
    this.wander(delta);
  }

  wander(delta) {
    this.wanderTimer -= delta;
    
    if (this.wanderTimer <= 0) {
      if (this.isRunningAway || Math.random() < 0.6) {
        this.isMoving = true;
        const angle = this.isRunningAway ? Math.atan2(this.position.x - this.engine.player.position.x, this.position.z - this.engine.player.position.z) + (Math.random() - 0.5) : Math.random() * Math.PI * 2;
        this.moveDir.set(Math.sin(angle), 0, Math.cos(angle)).normalize();
        this.wanderTimer = this.isRunningAway ? 0.8 : 1.5 + Math.random() * 2.5;
        this.mesh.rotation.y = Math.atan2(this.moveDir.x, this.moveDir.z);
      } else {
        this.isMoving = false;
        this.wanderTimer = 1.0 + Math.random() * 2.0;
      }
    }

    const currentSpeed = this.isRunningAway ? this.speed * 2.5 : this.speed;

    if (this.isMoving) {
      this.velocity.x = this.moveDir.x * currentSpeed;
      this.velocity.z = this.moveDir.z * currentSpeed;
      
      const swing = Math.sin(performance.now() * (this.isRunningAway ? 0.016 : 0.008)) * 0.45;
      this.leftLeg.rotation.x = swing;
      this.rightLeg.rotation.x = -swing;
    } else {
      this.velocity.x = 0;
      this.velocity.z = 0;
      this.leftLeg.rotation.x = 0;
      this.rightLeg.rotation.x = 0;
    }

    if (this.onGround && (Math.abs(this.velocity.x) > 0.01 || Math.abs(this.velocity.z) > 0.01)) {
      const ax = Math.floor(this.position.x + Math.sign(this.velocity.x) * 0.4);
      const az = Math.floor(this.position.z + Math.sign(this.velocity.z) * 0.4);
      const blockAhead = this.engine.world.getBlock(ax, Math.floor(this.position.y), az);
      const blockAbove = this.engine.world.getBlock(ax, Math.floor(this.position.y + 1.0), az);
      if (BLOCK_DEFS[blockAhead]?.solid && !BLOCK_DEFS[blockAbove]?.solid) {
        this.velocity.y = 8.5;
      }
    }

    // Playful hops for child villagers
    if (this.age === 'child' && this.isMoving && this.onGround && Math.random() < 0.035) {
      this.velocity.y = 5.2;
    }

    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
    this.mesh.position.copy(this.position);
  }

  findNearestBed() {
    const world = this.engine.world;
    const px = Math.floor(this.position.x), py = Math.floor(this.position.y), pz = Math.floor(this.position.z);
    let closestBed = null, closestPartner = null, closestDistSq = Infinity;
    const radius = 24, yRadius = 6;

    for (let dx = -radius; dx <= radius; dx++) {
      for (let dz = -radius; dz <= radius; dz++) {
        for (let dy = -yRadius; dy <= yRadius; dy++) {
          const bx = px + dx, by = py + dy, bz = pz + dz;
          const block = world.getBlock(bx, by, bz);
          if (block === BLOCK.BED_HEAD || block === BLOCK.BED_FOOT) {
            const k1 = `${bx},${by},${bz}`;
            const claimer1 = Villager.claimedBeds.get(k1);
            if (claimer1 && claimer1 !== this && !claimer1.isDead) continue;

            const partnerType = block === BLOCK.BED_HEAD ? BLOCK.BED_FOOT : BLOCK.BED_HEAD;
            const neighbors = [{ x: 1, z: 0 }, { x: -1, z: 0 }, { x: 0, z: 1 }, { x: 0, z: -1 }];
            let partnerCoord = null;
            let partnerClaimed = false;

            for (const n of neighbors) {
              if (world.getBlock(bx + n.x, by, bz + n.z) === partnerType) {
                partnerCoord = { x: bx + n.x, y: by, z: bz + n.z };
                const claimer2 = Villager.claimedBeds.get(`${partnerCoord.x},${partnerCoord.y},${partnerCoord.z}`);
                if (claimer2 && claimer2 !== this && !claimer2.isDead) {
                  partnerClaimed = true;
                }
                break;
              }
            }
            if (partnerClaimed) continue;

            const distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < closestDistSq) {
              closestDistSq = distSq;
              closestBed = { x: bx, y: by, z: bz };
              closestPartner = partnerCoord;
            }
          }
        }
      }
    }

    if (closestBed) {
      this.assignBed(closestBed, closestPartner);
    }
  }

  spawnZzzParticle() {
    const text = document.createElement('div');
    text.className = 'zzz-text';
    text.textContent = 'Zzz';
    text.style.position = 'absolute';
    text.style.color = '#aa88ff';
    text.style.fontFamily = "'VT323', monospace";
    text.style.fontSize = '20px';
    text.style.textShadow = '1px 1px 0 #000';
    text.style.pointerEvents = 'none';
    text.style.zIndex = '100';

    const headPos = this.position.clone().add(new THREE.Vector3(0, 1.0, 0));
    headPos.project(this.engine.camera);
    if (headPos.z > 1) return;

    const x = (headPos.x * .5 + .5) * window.innerWidth;
    const y = (-(headPos.y * .5) + .5) * window.innerHeight;
    text.style.left = `${x}px`;
    text.style.top = `${y}px`;
    document.body.appendChild(text);

    let startTime = performance.now();
    const duration = 1200;
    const anim = () => {
      const progress = (performance.now() - startTime) / duration;
      if (progress >= 1) {
        text.remove();
      } else {
        text.style.left = `${x + Math.sin(progress * 10) * 15}px`;
        text.style.top = `${y - progress * 40}px`;
        text.style.opacity = 1 - progress;
        requestAnimationFrame(anim);
      }
    };
    requestAnimationFrame(anim);
  }
}

class Sheep {
  constructor(engine, x, y, z, biome = 'plains') {
    this.engine = engine;
    this.position = new THREE.Vector3(x, y, z);
    this.biome = biome;
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.width = 0.6;
    this.height = 0.9;
    this.onGround = false;
    this.speed = 1.0;
    this.health = 8;
    this.isDead = false;

    this.wanderTimer = 0;
    this.isMoving = false;
    this.moveDir = new THREE.Vector3();
    this.isRunningAway = false;
    this.runAwayTimer = 0;
    this.drops = [
      { id: 'raw_mutton', min: 1, max: 2 },
      { id: 'wool', min: 1, max: 2 }
    ];
    
    this.buildModel();
  }

  buildModel() {
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    let woolColor = 0xfafafa;
    if (this.biome === 'cherry_blossom') woolColor = 0xffb7d5;
    else if (this.biome === 'jungle') woolColor = 0xffd700;
    else if (this.biome === 'snow') woolColor = 0xe6f2ff;
    else if (this.biome === 'mountains') woolColor = 0xd0d0d0;

    const woolMat = new THREE.MeshLambertMaterial({ color: woolColor });
    const skinMat = new THREE.MeshLambertMaterial({ color: 0xdfbca7 });
    const eyeMat = new THREE.MeshLambertMaterial({ color: 0x000000 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 0.8), woolMat);
    body.position.set(0, 0.45, 0);
    this.mesh.add(body);

    this.head = new THREE.Group();
    this.head.position.set(0, 0.65, 0.45);
    
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), woolMat);
    this.head.add(headMesh);
    
    const faceMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.08), skinMat);
    faceMesh.position.set(0, -0.06, 0.16);
    this.head.add(faceMesh);

    const eyeGeom = new THREE.BoxGeometry(0.06, 0.04, 0.02);
    const leftEye = new THREE.Mesh(eyeGeom, eyeMat);
    leftEye.position.set(-0.08, -0.04, 0.2);
    this.head.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeom, eyeMat);
    rightEye.position.set(0.08, -0.04, 0.2);
    this.head.add(rightEye);

    this.mesh.add(this.head);

    const legGeom = new THREE.BoxGeometry(0.12, 0.35, 0.12);
    this.legs = [];
    const legPositions = [
      [-0.18, 0.175, 0.25], [0.18, 0.175, 0.25], [-0.18, 0.175, -0.25], [0.18, 0.175, -0.25]
    ];
    legPositions.forEach(pos => {
      const leg = new THREE.Mesh(legGeom, woolMat);
      leg.position.set(...pos);
      this.mesh.add(leg);
      this.legs.push(leg);
    });

    this.mesh.traverse(child => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  takeDamage(amount) {
    if (this.isDead) return;
    this.health = Math.max(0, this.health - amount);
    this.engine.sounds.playHit();
    this.flashRed();

    this.isRunningAway = true;
    this.runAwayTimer = 3.5;
    this.wanderTimer = 0;

    const playerPos = this.engine.player.position;
    const kb = new THREE.Vector3().subVectors(this.position, playerPos);
    kb.y = 0;
    kb.normalize().multiplyScalar(4.0);
    this.velocity.x = kb.x;
    this.velocity.z = kb.z;
    this.velocity.y = 3.5;

    if (this.health <= 0) this.die();
  }

  flashRed() {
    this.mesh.traverse(child => {
      if (child.isMesh && child.material) {
        if (!child.materialIsCloned) {
          child.material = child.material.clone();
          child.materialIsCloned = true;
          child.originalColor = child.material.color.clone();
        }
        child.material.color.setHex(0xff3333);
      }
    });
    setTimeout(() => {
      this.mesh.traverse(child => {
        if (child.isMesh && child.material && child.originalColor) {
          child.material.color.copy(child.originalColor);
        }
      });
    }, 200);
  }

  die() {
    this.isDead = true;
    this.engine.unlockAchievement('defeat_mobs');
    const x = this.position.x, y = this.position.y + 0.3, z = this.position.z;
    this.drops.forEach(drop => {
      const count = drop.min + Math.floor(Math.random() * (drop.max - drop.min + 1));
      for (let i = 0; i < count; i++) {
        this.engine.spawnItemDrop(x, y, z, drop.id);
      }
    });

    let startTime = performance.now();
    const anim = () => {
      const progress = (performance.now() - startTime) / 400;
      if (progress >= 1) {
        this.mesh.parent?.remove(this.mesh);
      } else {
        this.mesh.rotation.z = progress * (Math.PI / 2);
        this.mesh.position.y = this.position.y - progress * 0.2;
        requestAnimationFrame(anim);
      }
    };
    requestAnimationFrame(anim);
  }

  update(delta) {
    if (this.isDead) return;

    if (this.isRunningAway) {
      this.runAwayTimer -= delta;
      if (this.runAwayTimer <= 0) this.isRunningAway = false;
    }

    this.wanderTimer -= delta;
    if (this.wanderTimer <= 0) {
      if (this.isRunningAway || Math.random() < 0.5) {
        this.isMoving = true;
        const angle = this.isRunningAway ? Math.atan2(this.position.x - this.engine.player.position.x, this.position.z - this.engine.player.position.z) + (Math.random() - 0.5) : Math.random() * Math.PI * 2;
        this.moveDir.set(Math.sin(angle), 0, Math.cos(angle)).normalize();
        this.wanderTimer = this.isRunningAway ? 0.8 : 2.0 + Math.random() * 3.0;
        this.mesh.rotation.y = Math.atan2(this.moveDir.x, this.moveDir.z);
      } else {
        this.isMoving = false;
        this.wanderTimer = 1.5 + Math.random() * 2.5;
      }
    }

    const currentSpeed = this.isRunningAway ? this.speed * 2.5 : this.speed;

    if (this.isMoving) {
      this.velocity.x = this.moveDir.x * currentSpeed;
      this.velocity.z = this.moveDir.z * currentSpeed;

      const swing = Math.sin(performance.now() * (this.isRunningAway ? 0.016 : 0.008)) * 0.5;
      this.legs[0].rotation.x = swing;
      this.legs[1].rotation.x = -swing;
      this.legs[2].rotation.x = -swing;
      this.legs[3].rotation.x = swing;
    } else {
      this.velocity.x = 0;
      this.velocity.z = 0;
      this.legs.forEach(l => l.rotation.x = 0);
    }

    if (this.onGround && (Math.abs(this.velocity.x) > 0.01 || Math.abs(this.velocity.z) > 0.01)) {
      const ax = Math.floor(this.position.x + Math.sign(this.velocity.x) * 0.4);
      const az = Math.floor(this.position.z + Math.sign(this.velocity.z) * 0.4);
      const blockAhead = this.engine.world.getBlock(ax, Math.floor(this.position.y), az);
      const blockAbove = this.engine.world.getBlock(ax, Math.floor(this.position.y + 1.0), az);
      if (BLOCK_DEFS[blockAhead]?.solid && !BLOCK_DEFS[blockAbove]?.solid) {
        this.velocity.y = 8.5;
      }
    }

    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
    this.mesh.position.copy(this.position);

    if (this.position.y < -30) this.mesh.parent?.remove(this.mesh);
  }
}

class Zombie {
  constructor(engine, x, y, z, biome = 'plains') {
    this.engine = engine;
    this.position = new THREE.Vector3(x, y, z);
    this.biome = biome;
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.width = 0.6;
    this.height = 1.8;
    this.onGround = false;
    this.speed = 1.8;
    this.health = 20;
    this.isDead = false;
    this.wanderTimer = 0;
    this.isMoving = false;
    this.moveDir = new THREE.Vector3();
    this.drops = [{ id: 'rotten_flesh', min: 1, max: 2 }];

    this.buildModel();
  }

  buildModel() {
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    let skinColor = 0x44aa44;
    let shirtColor = 0x2244aa;
    let pantsColor = 0x552255;

    if (this.biome === 'snow') {
      skinColor = 0x99ccff; // Frost Yeti Zombie
      shirtColor = 0xe6f2ff;
      pantsColor = 0x3b5998;
    } else if (this.biome === 'desert') {
      skinColor = 0xd2b48c; // Sand Husk Zombie
      shirtColor = 0xc2a649;
      pantsColor = 0x6e5223;
    } else if (this.biome === 'jungle') {
      skinColor = 0x1b5e20; // Deep Jungle Serpent Zombie
      shirtColor = 0x33691e;
      pantsColor = 0x2e7d32;
    }

    const skinMat = new THREE.MeshLambertMaterial({ color: skinColor });
    const shirtMat = new THREE.MeshLambertMaterial({ color: shirtColor });
    const pantsMat = new THREE.MeshLambertMaterial({ color: pantsColor });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.8, 0.4), shirtMat);
    torso.position.set(0, 0.8, 0);
    this.mesh.add(torso);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.48), skinMat);
    head.position.set(0, 1.44, 0);
    this.mesh.add(head);

    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.6, 0.18), skinMat);
    leftArm.position.set(-0.35, 0.9, 0.22);
    leftArm.rotation.x = Math.PI / 2;
    this.mesh.add(leftArm);

    const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.6, 0.18), skinMat);
    rightArm.position.set(0.35, 0.9, 0.22);
    rightArm.rotation.x = Math.PI / 2;
    this.mesh.add(rightArm);

    this.leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.5, 0.18), pantsMat);
    this.leftLeg.position.set(-0.11, 0.25, 0);
    this.mesh.add(this.leftLeg);

    this.rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.5, 0.18), pantsMat);
    this.rightLeg.position.set(0.11, 0.25, 0);
    this.mesh.add(this.rightLeg);

    this.mesh.traverse(child => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  takeDamage(amount) {
    if (this.isDead) return;
    this.health = Math.max(0, this.health - amount);
    this.engine.sounds.playHit();
    this.flashRed();

    const playerPos = this.engine.player.position;
    const kb = new THREE.Vector3().subVectors(this.position, playerPos);
    kb.y = 0;
    kb.normalize().multiplyScalar(4.0);
    this.velocity.x = kb.x;
    this.velocity.z = kb.z;
    this.velocity.y = 3.5;

    if (this.health <= 0) this.die();
  }

  flashRed() {
    this.mesh.traverse(child => {
      if (child.isMesh && child.material) {
        if (!child.materialIsCloned) {
          child.material = child.material.clone();
          child.materialIsCloned = true;
          child.originalColor = child.material.color.clone();
        }
        child.material.color.setHex(0xff3333);
      }
    });
    setTimeout(() => {
      this.mesh.traverse(child => {
        if (child.isMesh && child.material && child.originalColor) {
          child.material.color.copy(child.originalColor);
        }
      });
    }, 200);
  }

  die() {
    this.isDead = true;
    this.engine.unlockAchievement('defeat_mobs');
    const x = this.position.x, y = this.position.y + 0.5, z = this.position.z;
    this.drops.forEach(drop => {
      const count = drop.min + Math.floor(Math.random() * (drop.max - drop.min + 1));
      for (let i = 0; i < count; i++) {
        this.engine.spawnItemDrop(x, y, z, drop.id);
      }
    });

    let startTime = performance.now();
    const anim = () => {
      const progress = (performance.now() - startTime) / 400;
      if (progress >= 1) {
        this.mesh.parent?.remove(this.mesh);
      } else {
        this.mesh.rotation.z = progress * (Math.PI / 2);
        this.mesh.position.y = this.position.y - progress * 0.3;
        requestAnimationFrame(anim);
      }
    };
    requestAnimationFrame(anim);
  }

  update(delta) {
    if (this.isDead) return;

    const isDay = this.engine.timeOfDay >= 6000 && this.engine.timeOfDay <= 18000;
    if (isDay) {
      const bx = Math.floor(this.position.x);
      const bz = Math.floor(this.position.z);
      const terrainH = this.engine.world.getTerrainHeight(bx, bz);
      if (this.position.y >= terrainH - 0.5) {
        this.health -= delta * 5.0;
        if (this.health <= 0) {
          this.mesh.parent?.remove(this.mesh);
          return;
        }
      }
    }

    if (this.engine.player && !this.engine.player.isDead) {
      const playerPos = this.engine.player.position;
      const dist = this.position.distanceTo(playerPos);

      if (dist < 40) {
        const dir = new THREE.Vector3().subVectors(playerPos, this.position);
        dir.y = 0;
        dir.normalize();

        this.velocity.x = dir.x * this.speed;
        this.velocity.z = dir.z * this.speed;
        this.mesh.rotation.y = Math.atan2(dir.x, dir.z);

        const swing = Math.sin(performance.now() * 0.01) * 0.5;
        this.leftLeg.rotation.x = swing;
        this.rightLeg.rotation.x = -swing;

        if (dist < 1.1) {
          if (Math.random() < 0.02) {
            this.engine.player.takeDamage(2, "Slain by a Zombie");
          }
        }
      } else {
        this.wanderTimer -= delta;
        if (this.wanderTimer <= 0) {
          if (Math.random() < 0.4) {
            this.isMoving = true;
            const angle = Math.random() * Math.PI * 2;
            this.moveDir.set(Math.cos(angle), 0, Math.sin(angle)).normalize();
            this.wanderTimer = 2.0 + Math.random() * 3.0;
            this.mesh.rotation.y = Math.atan2(this.moveDir.x, this.moveDir.z);
          } else {
            this.isMoving = false;
            this.wanderTimer = 1.5 + Math.random() * 2.5;
          }
        }

        if (this.isMoving) {
          this.velocity.x = this.moveDir.x * (this.speed * 0.6);
          this.velocity.z = this.moveDir.z * (this.speed * 0.6);
          const swing = Math.sin(performance.now() * 0.005) * 0.3;
          this.leftLeg.rotation.x = swing;
          this.rightLeg.rotation.x = -swing;
        } else {
          this.velocity.set(0, 0, 0);
          this.leftLeg.rotation.x = 0;
          this.rightLeg.rotation.x = 0;
        }
      }
    }

    if (this.onGround && (Math.abs(this.velocity.x) > 0.01 || Math.abs(this.velocity.z) > 0.01)) {
      const ax = Math.floor(this.position.x + Math.sign(this.velocity.x) * 0.4);
      const az = Math.floor(this.position.z + Math.sign(this.velocity.z) * 0.4);
      const blockAhead = this.engine.world.getBlock(ax, Math.floor(this.position.y), az);
      const blockAbove = this.engine.world.getBlock(ax, Math.floor(this.position.y + 1.0), az);
      if (BLOCK_DEFS[blockAhead]?.solid && !BLOCK_DEFS[blockAbove]?.solid) {
        this.velocity.y = 8.5;
      }
    }

    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
    this.mesh.position.copy(this.position);

    if (this.position.y < -30) this.mesh.parent?.remove(this.mesh);
  }
}

class Cow {
  constructor(engine, x, y, z) {
    this.engine = engine;
    this.position = new THREE.Vector3(x, y, z);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.width = 0.8;
    this.height = 1.2;
    this.onGround = false;
    this.speed = 1.0;
    this.health = 10;
    this.isDead = false;
    this.wanderTimer = 0;
    this.isMoving = false;
    this.moveDir = new THREE.Vector3();
    this.isRunningAway = false;
    this.runAwayTimer = 0;
    this.drops = [{ id: 'raw_beef', min: 1, max: 3 }];
    
    this.buildModel();
  }

  buildModel() {
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    const skinMat = new THREE.MeshLambertMaterial({ color: 0x5c4033 });
    const hornMat = new THREE.MeshLambertMaterial({ color: 0xdddddd });
    const eyeMat = new THREE.MeshLambertMaterial({ color: 0x000000 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.65, 1.1), skinMat);
    body.position.set(0, 0.6, 0);
    this.mesh.add(body);

    this.head = new THREE.Group();
    this.head.position.set(0, 0.9, 0.6);
    
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 0.35), skinMat);
    this.head.add(headMesh);

    const leftHorn = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.06), hornMat);
    leftHorn.position.set(-0.16, 0.2, -0.06);
    leftHorn.rotation.z = 0.2;
    this.head.add(leftHorn);

    const rightHorn = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.06), hornMat);
    rightHorn.position.set(0.16, 0.2, -0.06);
    rightHorn.rotation.z = -0.2;
    this.head.add(rightHorn);

    const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.02), eyeMat);
    leftEye.position.set(-0.09, 0.05, 0.18);
    this.head.add(leftEye);
    
    const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.02), eyeMat);
    rightEye.position.set(0.09, 0.05, 0.18);
    this.head.add(rightEye);

    this.mesh.add(this.head);

    const legGeom = new THREE.BoxGeometry(0.16, 0.45, 0.16);
    this.legs = [];
    const legPos = [
      [-0.22, 0.225, 0.35], [0.22, 0.225, 0.35], [-0.22, 0.225, -0.35], [0.22, 0.225, -0.35]
    ];
    legPos.forEach(pos => {
      const leg = new THREE.Mesh(legGeom, skinMat);
      leg.position.set(...pos);
      this.mesh.add(leg);
      this.legs.push(leg);
    });

    this.mesh.traverse(child => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  takeDamage(amount) {
    if (this.isDead) return;
    this.health = Math.max(0, this.health - amount);
    this.engine.sounds.playHit();
    this.flashRed();

    this.isRunningAway = true;
    this.runAwayTimer = 3.5;
    this.wanderTimer = 0;

    const playerPos = this.engine.player.position;
    const kb = new THREE.Vector3().subVectors(this.position, playerPos);
    kb.y = 0;
    kb.normalize().multiplyScalar(4.0);
    this.velocity.x = kb.x;
    this.velocity.z = kb.z;
    this.velocity.y = 3.5;

    if (this.health <= 0) this.die();
  }

  flashRed() {
    this.mesh.traverse(child => {
      if (child.isMesh && child.material) {
        if (!child.materialIsCloned) {
          child.material = child.material.clone();
          child.materialIsCloned = true;
          child.originalColor = child.material.color.clone();
        }
        child.material.color.setHex(0xff3333);
      }
    });
    setTimeout(() => {
      this.mesh.traverse(child => {
        if (child.isMesh && child.material && child.originalColor) {
          child.material.color.copy(child.originalColor);
        }
      });
    }, 200);
  }

  die() {
    this.isDead = true;
    this.engine.unlockAchievement('defeat_mobs');
    const x = this.position.x, y = this.position.y + 0.4, z = this.position.z;
    this.drops.forEach(drop => {
      const count = drop.min + Math.floor(Math.random() * (drop.max - drop.min + 1));
      for (let i = 0; i < count; i++) {
        this.engine.spawnItemDrop(x, y, z, drop.id);
      }
    });

    let startTime = performance.now();
    const anim = () => {
      const progress = (performance.now() - startTime) / 400;
      if (progress >= 1) {
        this.mesh.parent?.remove(this.mesh);
      } else {
        this.mesh.rotation.z = progress * (Math.PI / 2);
        this.mesh.position.y = this.position.y - progress * 0.3;
        requestAnimationFrame(anim);
      }
    };
    requestAnimationFrame(anim);
  }

  update(delta) {
    if (this.isDead) return;

    if (this.isRunningAway) {
      this.runAwayTimer -= delta;
      if (this.runAwayTimer <= 0) this.isRunningAway = false;
    }

    this.wanderTimer -= delta;
    if (this.wanderTimer <= 0) {
      if (this.isRunningAway || Math.random() < 0.6) {
        this.isMoving = true;
        const angle = this.isRunningAway ? Math.atan2(this.position.x - this.engine.player.position.x, this.position.z - this.engine.player.position.z) + (Math.random() - 0.5) : Math.random() * Math.PI * 2;
        this.moveDir.set(Math.sin(angle), 0, Math.cos(angle)).normalize();
        this.wanderTimer = this.isRunningAway ? 0.8 : 2.0 + Math.random() * 3.0;
        this.mesh.rotation.y = Math.atan2(this.moveDir.x, this.moveDir.z);
      } else {
        this.isMoving = false;
        this.wanderTimer = 1.5 + Math.random() * 2.5;
      }
    }

    const currentSpeed = this.isRunningAway ? this.speed * 2.5 : this.speed;

    if (this.isMoving) {
      this.velocity.x = this.moveDir.x * currentSpeed;
      this.velocity.z = this.moveDir.z * currentSpeed;

      const swing = Math.sin(performance.now() * (this.isRunningAway ? 0.016 : 0.008)) * 0.5;
      this.legs[0].rotation.x = swing;
      this.legs[1].rotation.x = -swing;
      this.legs[2].rotation.x = -swing;
      this.legs[3].rotation.x = swing;
    } else {
      this.velocity.x = 0;
      this.velocity.z = 0;
      this.legs.forEach(l => l.rotation.x = 0);
    }

    if (this.onGround && (Math.abs(this.velocity.x) > 0.01 || Math.abs(this.velocity.z) > 0.01)) {
      const ax = Math.floor(this.position.x + Math.sign(this.velocity.x) * 0.5);
      const az = Math.floor(this.position.z + Math.sign(this.velocity.z) * 0.5);
      const blockAhead = this.engine.world.getBlock(ax, Math.floor(this.position.y), az);
      const blockAbove = this.engine.world.getBlock(ax, Math.floor(this.position.y + 1.0), az);
      if (BLOCK_DEFS[blockAhead]?.solid && !BLOCK_DEFS[blockAbove]?.solid) {
        this.velocity.y = 8.5;
      }
    }

    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
    this.mesh.position.copy(this.position);

    if (this.position.y < -30) this.mesh.parent?.remove(this.mesh);
  }
}

class Chicken {
  constructor(engine, x, y, z) {
    this.engine = engine;
    this.position = new THREE.Vector3(x, y, z);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.width = 0.35;
    this.height = 0.5;
    this.onGround = false;
    this.speed = 0.8;
    this.health = 4;
    this.isDead = false;
    this.wanderTimer = 0;
    this.isMoving = false;
    this.moveDir = new THREE.Vector3();
    this.isRunningAway = false;
    this.runAwayTimer = 0;
    this.drops = [{ id: 'raw_chicken', min: 1, max: 1 }];
    
    this.buildModel();
  }

  buildModel() {
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    const featherMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const beakMat = new THREE.MeshLambertMaterial({ color: 0xffaa00 });
    const wattleMat = new THREE.MeshLambertMaterial({ color: 0xff2222 });
    const legMat = new THREE.MeshLambertMaterial({ color: 0xffaa00 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.25, 0.4), featherMat);
    body.position.set(0, 0.22, 0);
    this.mesh.add(body);

    this.head = new THREE.Group();
    this.head.position.set(0, 0.4, 0.15);
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.18), featherMat);
    this.head.add(headMesh);

    const beak = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.12), beakMat);
    beak.position.set(0, 0, 0.12);
    this.head.add(beak);

    const wattle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.06), wattleMat);
    wattle.position.set(0, -0.08, 0.08);
    this.head.add(wattle);

    this.mesh.add(this.head);

    this.leftWing = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.25), featherMat);
    this.leftWing.position.set(-0.16, 0.24, 0);
    this.mesh.add(this.leftWing);

    this.rightWing = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.25), featherMat);
    this.rightWing.position.set(0.16, 0.24, 0);
    this.mesh.add(this.rightWing);

    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.15, 0.04), legMat);
    leftLeg.position.set(-0.06, 0.075, 0);
    this.mesh.add(leftLeg);
    this.leftLeg = leftLeg;

    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.15, 0.04), legMat);
    rightLeg.position.set(0.06, 0.075, 0);
    this.mesh.add(rightLeg);
    this.rightLeg = rightLeg;

    this.mesh.traverse(child => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  takeDamage(amount) {
    if (this.isDead) return;
    this.health = Math.max(0, this.health - amount);
    this.engine.sounds.playHit();
    this.flashRed();

    this.isRunningAway = true;
    this.runAwayTimer = 3.5;
    this.wanderTimer = 0;

    const playerPos = this.engine.player.position;
    const kb = new THREE.Vector3().subVectors(this.position, playerPos);
    kb.y = 0;
    kb.normalize().multiplyScalar(4.0);
    this.velocity.x = kb.x;
    this.velocity.z = kb.z;
    this.velocity.y = 3.0;

    if (this.health <= 0) this.die();
  }

  flashRed() {
    this.mesh.traverse(child => {
      if (child.isMesh && child.material) {
        if (!child.materialIsCloned) {
          child.material = child.material.clone();
          child.materialIsCloned = true;
          child.originalColor = child.material.color.clone();
        }
        child.material.color.setHex(0xff3333);
      }
    });
    setTimeout(() => {
      this.mesh.traverse(child => {
        if (child.isMesh && child.material && child.originalColor) {
          child.material.color.copy(child.originalColor);
        }
      });
    }, 200);
  }

  die() {
    this.isDead = true;
    this.engine.unlockAchievement('defeat_mobs');
    const x = this.position.x, y = this.position.y + 0.2, z = this.position.z;
    this.drops.forEach(drop => {
      this.engine.spawnItemDrop(x, y, z, drop.id);
    });

    let startTime = performance.now();
    const anim = () => {
      const progress = (performance.now() - startTime) / 400;
      if (progress >= 1) {
        this.mesh.parent?.remove(this.mesh);
      } else {
        this.mesh.rotation.z = progress * (Math.PI / 2);
        this.mesh.position.y = this.position.y - progress * 0.2;
        requestAnimationFrame(anim);
      }
    };
    requestAnimationFrame(anim);
  }

  update(delta) {
    if (this.isDead) return;

    if (this.isRunningAway) {
      this.runAwayTimer -= delta;
      if (this.runAwayTimer <= 0) this.isRunningAway = false;
    }

    this.wanderTimer -= delta;
    if (this.wanderTimer <= 0) {
      if (this.isRunningAway || Math.random() < 0.6) {
        this.isMoving = true;
        const angle = this.isRunningAway ? Math.atan2(this.position.x - this.engine.player.position.x, this.position.z - this.engine.player.position.z) + (Math.random() - 0.5) : Math.random() * Math.PI * 2;
        this.moveDir.set(Math.sin(angle), 0, Math.cos(angle)).normalize();
        this.wanderTimer = this.isRunningAway ? 0.8 : 2.0 + Math.random() * 3.0;
        this.mesh.rotation.y = Math.atan2(this.moveDir.x, this.moveDir.z);
      } else {
        this.isMoving = false;
        this.wanderTimer = 1.5 + Math.random() * 2.5;
      }
    }

    const currentSpeed = this.isRunningAway ? this.speed * 2.5 : this.speed;

    if (this.isMoving) {
      this.velocity.x = this.moveDir.x * currentSpeed;
      this.velocity.z = this.moveDir.z * currentSpeed;

      const swing = Math.sin(performance.now() * (this.isRunningAway ? 0.024 : 0.012)) * 0.6;
      this.leftLeg.rotation.x = swing;
      this.rightLeg.rotation.x = -swing;

      const flap = Math.sin(performance.now() * 0.03) * 0.4;
      this.leftWing.rotation.z = -Math.abs(flap);
      this.rightWing.rotation.z = Math.abs(flap);
    } else {
      this.velocity.x = 0;
      this.velocity.z = 0;
      this.leftLeg.rotation.x = 0;
      this.rightLeg.rotation.x = 0;
      this.leftWing.rotation.z = 0;
      this.rightWing.rotation.z = 0;
    }

    if (!this.onGround && this.velocity.y < 0) {
      this.velocity.y = -1.5;
      const flap = Math.sin(performance.now() * 0.05) * 0.6;
      this.leftWing.rotation.z = -Math.abs(flap);
      this.rightWing.rotation.z = Math.abs(flap);
    } else {
      this.velocity.y -= 20.0 * delta;
    }

    if (this.onGround && (Math.abs(this.velocity.x) > 0.01 || Math.abs(this.velocity.z) > 0.01)) {
      const ax = Math.floor(this.position.x + Math.sign(this.velocity.x) * 0.3);
      const az = Math.floor(this.position.z + Math.sign(this.velocity.z) * 0.3);
      const blockAhead = this.engine.world.getBlock(ax, Math.floor(this.position.y), az);
      const blockAbove = this.engine.world.getBlock(ax, Math.floor(this.position.y + 0.6), az);
      if (BLOCK_DEFS[blockAhead]?.solid && !BLOCK_DEFS[blockAbove]?.solid) {
        this.velocity.y = 5.0;
      }
    }

    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
    this.mesh.position.copy(this.position);

    if (this.position.y < -30) this.mesh.parent?.remove(this.mesh);
  }
}

class Skeleton {
  constructor(engine, x, y, z, biome = 'plains') {
    this.engine = engine;
    this.position = new THREE.Vector3(x, y, z);
    this.biome = biome;
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.width = 0.6;
    this.height = 1.8;
    this.onGround = false;
    this.speed = 1.6;
    this.health = 20;
    this.isDead = false;
    this.wanderTimer = 0;
    this.isMoving = false;
    this.moveDir = new THREE.Vector3();
    this.shootTimer = 0;
    this.drops = [
      { id: 'arrow', min: 1, max: 2 },
      { id: 'bone', min: 1, max: 2 }
    ];

    this.buildModel();
  }

  buildModel() {
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    let boneColor = 0xdddddd;
    if (this.biome === 'snow' || this.biome === 'mountains') {
      boneColor = 0x80d8ff; // Frost Ice Skeleton
    } else if (this.biome === 'jungle') {
      boneColor = 0xa5d6a7; // Mossy Skeleton
    }

    const boneMat = new THREE.MeshLambertMaterial({ color: boneColor });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.8, 0.12), boneMat);
    torso.position.set(0, 0.8, 0);
    this.mesh.add(torso);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.38), boneMat);
    head.position.set(0, 1.39, 0);
    this.mesh.add(head);

    this.leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.6, 0.08), boneMat);
    this.leftArm.position.set(-0.2, 0.8, 0);
    this.mesh.add(this.leftArm);

    this.rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.6, 0.08), boneMat);
    this.rightArm.position.set(0.2, 0.8, 0);
    this.mesh.add(this.rightArm);

    this.leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.08), boneMat);
    this.leftLeg.position.set(-0.08, 0.25, 0);
    this.mesh.add(this.leftLeg);

    this.rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.08), boneMat);
    this.rightLeg.position.set(0.08, 0.25, 0);
    this.mesh.add(this.rightLeg);

    this.mesh.traverse(child => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  takeDamage(amount) {
    if (this.isDead) return;
    this.health = Math.max(0, this.health - amount);
    this.engine.sounds.playHit();
    this.flashRed();

    const playerPos = this.engine.player.position;
    const kb = new THREE.Vector3().subVectors(this.position, playerPos);
    kb.y = 0;
    kb.normalize().multiplyScalar(4.0);
    this.velocity.x = kb.x;
    this.velocity.z = kb.z;
    this.velocity.y = 3.5;

    if (this.health <= 0) this.die();
  }

  flashRed() {
    this.mesh.traverse(child => {
      if (child.isMesh && child.material) {
        if (!child.materialIsCloned) {
          child.material = child.material.clone();
          child.materialIsCloned = true;
          child.originalColor = child.material.color.clone();
        }
        child.material.color.setHex(0xff3333);
      }
    });
    setTimeout(() => {
      this.mesh.traverse(child => {
        if (child.isMesh && child.material && child.originalColor) {
          child.material.color.copy(child.originalColor);
        }
      });
    }, 200);
  }

  die() {
    this.isDead = true;
    this.engine.unlockAchievement('defeat_mobs');
    const x = this.position.x, y = this.position.y + 0.5, z = this.position.z;
    this.drops.forEach(drop => {
      const count = drop.min + Math.floor(Math.random() * (drop.max - drop.min + 1));
      for (let i = 0; i < count; i++) {
        this.engine.spawnItemDrop(x, y, z, drop.id);
      }
    });

    let startTime = performance.now();
    const anim = () => {
      const progress = (performance.now() - startTime) / 400;
      if (progress >= 1) {
        this.mesh.parent?.remove(this.mesh);
      } else {
        this.mesh.rotation.z = progress * (Math.PI / 2);
        this.mesh.position.y = this.position.y - progress * 0.3;
        requestAnimationFrame(anim);
      }
    };
    requestAnimationFrame(anim);
  }

  update(delta) {
    if (this.isDead) return;

    const isDay = this.engine.timeOfDay >= 6000 && this.engine.timeOfDay <= 18000;
    if (isDay) {
      const bx = Math.floor(this.position.x);
      const bz = Math.floor(this.position.z);
      const terrainH = this.engine.world.getTerrainHeight(bx, bz);
      if (this.position.y >= terrainH - 0.5) {
        this.health -= delta * 5.0;
        if (this.health <= 0) {
          this.mesh.parent?.remove(this.mesh);
          return;
        }
      }
    }

    if (this.engine.player && !this.engine.player.isDead) {
      const playerPos = this.engine.player.position;
      const dist = this.position.distanceTo(playerPos);

      if (dist < 40) {
        const dir = new THREE.Vector3().subVectors(playerPos, this.position);
        dir.y = 0;
        dir.normalize();

        this.mesh.rotation.y = Math.atan2(dir.x, dir.z);

        this.leftArm.rotation.x = Math.PI / 2;
        this.rightArm.rotation.x = Math.PI / 2;

        if (dist > 8) {
          this.velocity.x = dir.x * this.speed;
          this.velocity.z = dir.z * this.speed;
          
          const swing = Math.sin(performance.now() * 0.008) * 0.5;
          this.leftLeg.rotation.x = swing;
          this.rightLeg.rotation.x = -swing;
        } else {
          this.velocity.set(0, 0, 0);
          this.leftLeg.rotation.x = 0;
          this.rightLeg.rotation.x = 0;
        }

        this.shootTimer += delta;
        if (dist < 18 && this.shootTimer >= 2.0) {
          this.shootTimer = 0;
          const arrowDir = new THREE.Vector3().subVectors(
            playerPos.clone().add(new THREE.Vector3(0, 1.2, 0)),
            this.position.clone().add(new THREE.Vector3(0, 1.0, 0))
          ).normalize();
          
          this.engine.spawnArrow(this.position.x, this.position.y + 1.0, this.position.z, arrowDir);
        }
      } else {
        this.leftArm.rotation.x = 0;
        this.rightArm.rotation.x = 0;
        
        this.wanderTimer -= delta;
        if (this.wanderTimer <= 0) {
          if (Math.random() < 0.4) {
            this.isMoving = true;
            const angle = Math.random() * Math.PI * 2;
            this.moveDir.set(Math.cos(angle), 0, Math.sin(angle)).normalize();
            this.wanderTimer = 2.0 + Math.random() * 3.0;
            this.mesh.rotation.y = Math.atan2(this.moveDir.x, this.moveDir.z);
          } else {
            this.isMoving = false;
            this.wanderTimer = 1.5 + Math.random() * 2.5;
          }
        }

        if (this.isMoving) {
          this.velocity.x = this.moveDir.x * (this.speed * 0.6);
          this.velocity.z = this.moveDir.z * (this.speed * 0.6);
          
          const swing = Math.sin(performance.now() * 0.005) * 0.3;
          this.leftLeg.rotation.x = swing;
          this.rightLeg.rotation.x = -swing;
        } else {
          this.velocity.set(0, 0, 0);
          this.leftLeg.rotation.x = 0;
          this.rightLeg.rotation.x = 0;
        }
      }
    }

    if (this.onGround && (Math.abs(this.velocity.x) > 0.01 || Math.abs(this.velocity.z) > 0.01)) {
      const ax = Math.floor(this.position.x + Math.sign(this.velocity.x) * 0.4);
      const az = Math.floor(this.position.z + Math.sign(this.velocity.z) * 0.4);
      const blockAhead = this.engine.world.getBlock(ax, Math.floor(this.position.y), az);
      const blockAbove = this.engine.world.getBlock(ax, Math.floor(this.position.y + 1.0), az);
      if (BLOCK_DEFS[blockAhead]?.solid && !BLOCK_DEFS[blockAbove]?.solid) {
        this.velocity.y = 8.5;
      }
    }

    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
    this.mesh.position.copy(this.position);

    if (this.position.y < -30) this.mesh.parent?.remove(this.mesh);
  }
}

class Spider {
  constructor(engine, x, y, z, biome = 'plains') {
    this.engine = engine;
    this.position = new THREE.Vector3(x, y, z);
    this.biome = biome;
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.width = 0.8;
    this.height = 0.4;
    this.onGround = false;
    this.speed = 2.4;
    this.health = 16;
    this.isDead = false;
    this.wanderTimer = 0;
    this.isMoving = false;
    this.moveDir = new THREE.Vector3();
    this.jumpAttackTimer = 0;
    this.drops = [{ id: 'string', min: 1, max: 2 }];

    this.buildModel();
  }

  buildModel() {
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    let bodyColor = 0x1f1f1f;
    let eyeColor = 0xcc0000;

    if (this.biome === 'jungle') {
      bodyColor = 0x00c853; // Emerald Poison Jungle Spider
      eyeColor = 0xff1744;
    } else if (this.biome === 'desert') {
      bodyColor = 0xd7ccc8; // Sand Spider
      eyeColor = 0xff9100;
    } else if (this.biome === 'snow') {
      bodyColor = 0x81d4fa; // Frost Spider
      eyeColor = 0x00e5ff;
    }

    const bodyMat = new THREE.MeshLambertMaterial({ color: bodyColor });
    const eyeMat = new THREE.MeshLambertMaterial({ color: 0xee2222 });

    const abdomen = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.75), bodyMat);
    abdomen.position.set(0, 0.22, -0.1);
    this.mesh.add(abdomen);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.3, 0.35), bodyMat);
    head.position.set(0, 0.22, 0.28);
    this.mesh.add(head);

    const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.02), eyeMat);
    leftEye.position.set(-0.08, 0.26, 0.45);
    this.mesh.add(leftEye);

    const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.02), eyeMat);
    rightEye.position.set(0.08, 0.26, 0.45);
    this.mesh.add(rightEye);

    this.legs = [];
    const legGeom = new THREE.BoxGeometry(0.48, 0.06, 0.06);
    
    const hingesList = [
      [-0.2, 0.22, 0.15, 0.5], [0.2, 0.22, 0.15, -0.5],
      [-0.2, 0.22, 0.0, 0.3], [0.2, 0.22, 0.0, -0.3],
      [-0.2, 0.22, -0.15, -0.3], [0.2, 0.22, -0.15, 0.3],
      [-0.2, 0.22, -0.3, -0.5], [0.2, 0.22, -0.3, 0.5]
    ];

    hingesList.forEach(h => {
      const leg = new THREE.Mesh(legGeom, bodyMat);
      leg.position.set(h[0], h[1], h[2]);
      leg.rotation.y = h[3];
      leg.rotation.z = -0.2 * Math.sign(h[0]);
      this.mesh.add(leg);
      this.legs.push(leg);
    });

    this.mesh.traverse(child => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  takeDamage(amount) {
    if (this.isDead) return;
    this.health = Math.max(0, this.health - amount);
    this.engine.sounds.playHit();
    this.flashRed();

    const playerPos = this.engine.player.position;
    const kb = new THREE.Vector3().subVectors(this.position, playerPos);
    kb.y = 0;
    kb.normalize().multiplyScalar(4.0);
    this.velocity.x = kb.x;
    this.velocity.z = kb.z;
    this.velocity.y = 3.5;

    if (this.health <= 0) this.die();
  }

  flashRed() {
    this.mesh.traverse(child => {
      if (child.isMesh && child.material) {
        if (!child.materialIsCloned) {
          child.material = child.material.clone();
          child.materialIsCloned = true;
          child.originalColor = child.material.color.clone();
        }
        child.material.color.setHex(0xff3333);
      }
    });
    setTimeout(() => {
      this.mesh.traverse(child => {
        if (child.isMesh && child.material && child.originalColor) {
          child.material.color.copy(child.originalColor);
        }
      });
    }, 200);
  }

  die() {
    this.isDead = true;
    this.engine.unlockAchievement('defeat_mobs');
    const x = this.position.x, y = this.position.y + 0.2, z = this.position.z;
    this.drops.forEach(drop => {
      const count = drop.min + Math.floor(Math.random() * (drop.max - drop.min + 1));
      for (let i = 0; i < count; i++) {
        this.engine.spawnItemDrop(x, y, z, drop.id);
      }
    });

    let startTime = performance.now();
    const anim = () => {
      const progress = (performance.now() - startTime) / 400;
      if (progress >= 1) {
        this.mesh.parent?.remove(this.mesh);
      } else {
        this.mesh.rotation.z = progress * (Math.PI / 2);
        this.mesh.position.y = this.position.y - progress * 0.15;
        requestAnimationFrame(anim);
      }
    };
    requestAnimationFrame(anim);
  }

  update(delta) {
    if (this.isDead) return;

    if (this.engine.player && !this.engine.player.isDead) {
      const playerPos = this.engine.player.position;
      const dist = this.position.distanceTo(playerPos);

      const isNight = this.engine.timeOfDay > 18000 || this.engine.timeOfDay < 6000;
      const isAggressive = isNight || this.health < 16;

      if (isAggressive && dist < 30) {
        const dir = new THREE.Vector3().subVectors(playerPos, this.position);
        dir.y = 0;
        dir.normalize();

        this.mesh.rotation.y = Math.atan2(dir.x, dir.z);

        this.velocity.x = dir.x * this.speed;
        this.velocity.z = dir.z * this.speed;

        const time = performance.now() * 0.02;
        this.legs.forEach((l, idx) => {
          l.rotation.y = hingesData[idx][3] + Math.sin(time + idx) * 0.15;
        });

        this.jumpAttackTimer += delta;
        if (dist < 4.0 && this.onGround && this.jumpAttackTimer >= 1.8) {
          this.jumpAttackTimer = 0;
          this.velocity.y = 5.0;
          this.velocity.x = dir.x * this.speed * 1.5;
          this.velocity.z = dir.z * this.speed * 1.5;
        }

        if (dist < 1.0) {
          if (Math.random() < 0.03) {
            this.engine.player.takeDamage(2, "Bitten by a Spider");
          }
        }
      } else {
        this.wanderTimer -= delta;
        if (this.wanderTimer <= 0) {
          if (Math.random() < 0.4) {
            this.isMoving = true;
            const angle = Math.random() * Math.PI * 2;
            this.moveDir.set(Math.cos(angle), 0, Math.sin(angle)).normalize();
            this.wanderTimer = 2.0 + Math.random() * 3.0;
            this.mesh.rotation.y = Math.atan2(this.moveDir.x, this.moveDir.z);
          } else {
            this.isMoving = false;
            this.wanderTimer = 1.5 + Math.random() * 2.5;
          }
        }

        if (this.isMoving) {
          this.velocity.x = this.moveDir.x * (this.speed * 0.5);
          this.velocity.z = this.moveDir.z * (this.speed * 0.5);
          
          const time = performance.now() * 0.01;
          this.legs.forEach((l, idx) => {
            l.rotation.y = hingesData[idx][3] + Math.sin(time + idx) * 0.08;
          });
        } else {
          this.velocity.set(0, 0, 0);
          this.legs.forEach((l, idx) => l.rotation.y = hingesData[idx][3]);
        }
      }
    }

    const frontX = this.position.x + Math.sign(this.velocity.x) * 0.55;
    const frontZ = this.position.z + Math.sign(this.velocity.z) * 0.55;
    const blockAhead = this.engine.world.getBlock(Math.floor(frontX), Math.floor(this.position.y), Math.floor(frontZ));
    if (BLOCK_DEFS[blockAhead]?.solid) {
      this.velocity.y = 5.0;
      this.onGround = false;
    } else {
      if (this.onGround && (Math.abs(this.velocity.x) > 0.01 || Math.abs(this.velocity.z) > 0.01)) {
        const ax = Math.floor(this.position.x + Math.sign(this.velocity.x) * 0.4);
        const az = Math.floor(this.position.z + Math.sign(this.velocity.z) * 0.4);
        const blockAhead = this.engine.world.getBlock(ax, Math.floor(this.position.y), az);
        if (BLOCK_DEFS[blockAhead]?.solid) {
          this.velocity.y = 6.0;
        }
      }
    }

    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
    this.mesh.position.copy(this.position);

    if (this.position.y < -30) this.mesh.parent?.remove(this.mesh);
  }
}

const hingesData = [
  [-0.2, 0.22, 0.15, 0.5], [0.2, 0.22, 0.15, -0.5],
  [-0.2, 0.22, 0.0, 0.3], [0.2, 0.22, 0.0, -0.3],
  [-0.2, 0.22, -0.15, -0.3], [0.2, 0.22, -0.15, 0.3],
  [-0.2, 0.22, -0.3, -0.5], [0.2, 0.22, -0.3, 0.5]
];

export class DarkBoss {
  constructor(engine, x, y, z) {
    this.engine = engine;
    this.position = new THREE.Vector3(x, y, z);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.width = 1.2;
    this.height = 2.8;
    this.onGround = false;
    this.speed = 2.0;
    this.health = 100;
    this.maxHealth = 100;
    this.isDead = false;
    this.spellTimer = 0;
    this.drops = [{ id: 'mystic_book', min: 1, max: 1 }];

    this.buildModel();
    this.updateBossUI();
  }

  buildModel() {
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    const darkMat = new THREE.MeshLambertMaterial({ color: 0x111122 });
    const redMat = new THREE.MeshBasicMaterial({ color: 0xff0033 });
    const goldMat = new THREE.MeshLambertMaterial({ color: 0xffaa00 });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.4, 0.6), darkMat);
    torso.position.set(0, 1.4, 0);
    this.mesh.add(torso);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.7), darkMat);
    head.position.set(0, 2.4, 0);
    this.mesh.add(head);

    const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.04), redMat);
    leftEye.position.set(-0.16, 2.45, 0.36);
    this.mesh.add(leftEye);

    const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.04), redMat);
    rightEye.position.set(0.16, 2.45, 0.36);
    this.mesh.add(rightEye);

    const leftHorn = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.1), goldMat);
    leftHorn.position.set(-0.28, 2.85, 0);
    leftHorn.rotation.z = 0.3;
    this.mesh.add(leftHorn);

    const rightHorn = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.1), goldMat);
    rightHorn.position.set(0.28, 2.85, 0);
    rightHorn.rotation.z = -0.3;
    this.mesh.add(rightHorn);

    this.leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.1, 0.3), darkMat);
    this.leftArm.position.set(-0.68, 1.4, 0);
    this.mesh.add(this.leftArm);

    this.rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.1, 0.3), darkMat);
    this.rightArm.position.set(0.68, 1.4, 0);
    this.mesh.add(this.rightArm);

    this.leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.8, 0.35), darkMat);
    this.leftLeg.position.set(-0.25, 0.4, 0);
    this.mesh.add(this.leftLeg);

    this.rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.8, 0.35), darkMat);
    this.rightLeg.position.set(0.25, 0.4, 0);
    this.mesh.add(this.rightLeg);

    this.mesh.traverse(c => {
      if (c.isMesh) {
        c.castShadow = true;
        c.receiveShadow = true;
      }
    });
  }

  updateBossUI() {
    let container = document.getElementById('boss-bar-container');
    if (!container) return;
    if (this.isDead || this.health <= 0) {
      container.classList.add('hidden');
      return;
    }
    container.classList.remove('hidden');
    const bar = document.getElementById('boss-bar-fill');
    const text = document.getElementById('boss-bar-text');
    const pct = Math.max(0, (this.health / this.maxHealth) * 100);
    if (bar) bar.style.width = `${pct}%`;
    if (text) text.textContent = `👹 DARK LORD - HP: ${this.health} / ${this.maxHealth}`;
  }

  takeDamage(amount) {
    if (this.isDead) return;
    this.health = Math.max(0, this.health - amount);
    this.engine.sounds.playHit();
    this.flashRed();
    this.updateBossUI();

    if (this.health <= 0) this.die();
  }

  flashRed() {
    this.mesh.traverse(child => {
      if (child.isMesh && child.material) {
        if (!child.materialIsCloned) {
          child.material = child.material.clone();
          child.materialIsCloned = true;
          child.originalColor = child.material.color.clone();
        }
        child.material.color.setHex(0xff0000);
      }
    });
    setTimeout(() => {
      this.mesh.traverse(child => {
        if (child.isMesh && child.material && child.originalColor) {
          child.material.color.copy(child.originalColor);
        }
      });
    }, 200);
  }

  die() {
    this.isDead = true;
    this.engine.unlockAchievement('defeat_mobs');
    this.updateBossUI();
    const x = this.position.x, y = this.position.y + 1.0, z = this.position.z;
    this.drops.forEach(drop => {
      this.engine.spawnItemDrop(x, y, z, drop.id);
    });

    let startTime = performance.now();
    const anim = () => {
      const progress = (performance.now() - startTime) / 600;
      if (progress >= 1) {
        this.mesh.parent?.remove(this.mesh);
      } else {
        this.mesh.rotation.z = progress * (Math.PI / 2);
        this.mesh.position.y = this.position.y - progress * 0.5;
        requestAnimationFrame(anim);
      }
    };
    requestAnimationFrame(anim);
  }

  update(delta) {
    if (this.isDead) return;

    if (this.engine.player && !this.engine.player.isDead) {
      const playerPos = this.engine.player.position;
      const dist = this.position.distanceTo(playerPos);

      if (dist < 45) {
        this.updateBossUI();
        const dir = new THREE.Vector3().subVectors(playerPos, this.position);
        dir.y = 0;
        dir.normalize();

        this.mesh.rotation.y = Math.atan2(dir.x, dir.z);

        if (dist > 2.5) {
          this.velocity.x = dir.x * this.speed;
          this.velocity.z = dir.z * this.speed;
          const swing = Math.sin(performance.now() * 0.008) * 0.6;
          this.leftLeg.rotation.x = swing;
          this.rightLeg.rotation.x = -swing;
        } else {
          this.velocity.set(0, 0, 0);
          this.leftLeg.rotation.x = 0;
          this.rightLeg.rotation.x = 0;
          if (Math.random() < 0.04) {
            this.engine.player.takeDamage(4, "Struck by the Dark Lord");
          }
        }

        this.spellTimer += delta;
        if (dist < 25 && this.spellTimer >= 3.0) {
          this.spellTimer = 0;
          const spellDir = new THREE.Vector3().subVectors(
            playerPos.clone().add(new THREE.Vector3(0, 1.2, 0)),
            this.position.clone().add(new THREE.Vector3(0, 1.8, 0))
          ).normalize();
          this.engine.spawnArrow(this.position.x, this.position.y + 1.8, this.position.z, spellDir);
        }
      }
    }

    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
    this.mesh.position.copy(this.position);
  }
}

class PolarBear {
  constructor(engine, x, y, z) {
    this.engine = engine;
    this.position = new THREE.Vector3(x, y, z);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.width = 0.9;
    this.height = 1.2;
    this.onGround = false;
    this.speed = 1.2;
    this.health = 25;
    this.isDead = false;
    this.wanderTimer = 0;
    this.isMoving = false;
    this.moveDir = new THREE.Vector3();
    this.isRunningAway = false;
    this.runAwayTimer = 0;
    this.drops = [{ id: 'raw_mutton', min: 1, max: 3 }];
    this.buildModel();
  }

  buildModel() {
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    const furMat = new THREE.MeshLambertMaterial({ color: 0xf5f7fa });
    const noseMat = new THREE.MeshLambertMaterial({ color: 0x111111 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.75, 1.3), furMat);
    body.position.set(0, 0.65, 0);
    this.mesh.add(body);

    this.head = new THREE.Group();
    this.head.position.set(0, 0.85, 0.75);
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.48, 0.5), furMat);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.28), furMat);
    snout.position.set(0, -0.05, 0.32);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.08), noseMat);
    nose.position.set(0, 0.02, 0.47);
    this.head.add(headMesh, snout, nose);
    this.mesh.add(this.head);

    this.legs = [];
    const legGeo = new THREE.BoxGeometry(0.26, 0.45, 0.26);
    const pos = [[-0.32, 0.22, 0.45], [0.32, 0.22, 0.45], [-0.32, 0.22, -0.45], [0.32, 0.22, -0.45]];
    pos.forEach(p => {
      const leg = new THREE.Mesh(legGeo, furMat);
      leg.position.set(...p);
      this.mesh.add(leg);
      this.legs.push(leg);
    });
  }

  takeDamage(amount) {
    if (this.isDead) return;
    this.health -= amount;
    this.isRunningAway = true;
    this.runAwayTimer = 4.0;
    this.flashRed();
    if (this.health <= 0) this.die();
  }

  flashRed() {
    this.mesh.traverse(child => {
      if (child.isMesh) {
        const orig = child.material.color.getHex();
        child.material.color.setHex(0xff3333);
        setTimeout(() => child.material?.color.setHex(orig), 200);
      }
    });
  }

  die() {
    this.isDead = true;
    this.engine.unlockAchievement('defeat_mobs');
    this.drops.forEach(d => {
      const count = Math.floor(d.min + Math.random() * (d.max - d.min + 1));
      for (let i = 0; i < count; i++) {
        this.engine.spawnItemDrop(this.position.x, this.position.y + 0.5, this.position.z, d.id);
      }
    });
    this.mesh.parent?.remove(this.mesh);
  }

  update(delta) {
    if (this.isDead) return;
    if (this.isRunningAway) {
      this.runAwayTimer -= delta;
      if (this.runAwayTimer <= 0) this.isRunningAway = false;
    }
    this.wanderTimer -= delta;
    if (this.wanderTimer <= 0) {
      if (this.isRunningAway || Math.random() < 0.5) {
        this.isMoving = true;
        const angle = this.isRunningAway ? Math.atan2(this.position.x - this.engine.player.position.x, this.position.z - this.engine.player.position.z) + (Math.random() - 0.5) : Math.random() * Math.PI * 2;
        this.moveDir.set(Math.sin(angle), 0, Math.cos(angle)).normalize();
        this.wanderTimer = this.isRunningAway ? 0.8 : 2.5 + Math.random() * 3.0;
        this.mesh.rotation.y = Math.atan2(this.moveDir.x, this.moveDir.z);
      } else {
        this.isMoving = false;
        this.wanderTimer = 2.0 + Math.random() * 3.0;
      }
    }

    const currentSpeed = this.isRunningAway ? this.speed * 2.2 : this.speed;
    if (this.isMoving) {
      this.velocity.x = this.moveDir.x * currentSpeed;
      this.velocity.z = this.moveDir.z * currentSpeed;
      const swing = Math.sin(performance.now() * 0.008) * 0.4;
      this.legs[0].rotation.x = swing;
      this.legs[1].rotation.x = -swing;
      this.legs[2].rotation.x = -swing;
      this.legs[3].rotation.x = swing;
    } else {
      this.velocity.x = 0;
      this.velocity.z = 0;
      this.legs.forEach(l => l.rotation.x = 0);
    }
    this.velocity.y -= 20.0 * delta;
    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
    this.mesh.position.copy(this.position);
    if (this.position.y < -30) this.mesh.parent?.remove(this.mesh);
  }
}

class Goat {
  constructor(engine, x, y, z) {
    this.engine = engine;
    this.position = new THREE.Vector3(x, y, z);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.width = 0.6;
    this.height = 0.9;
    this.onGround = false;
    this.speed = 1.6;
    this.health = 12;
    this.isDead = false;
    this.wanderTimer = 0;
    this.isMoving = false;
    this.moveDir = new THREE.Vector3();
    this.isRunningAway = false;
    this.runAwayTimer = 0;
    this.drops = [{ id: 'raw_mutton', min: 1, max: 2 }, { id: 'wool', min: 1, max: 1 }];
    this.buildModel();
  }

  buildModel() {
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    const coatMat = new THREE.MeshLambertMaterial({ color: 0xededed });
    const hornMat = new THREE.MeshLambertMaterial({ color: 0x4a3b32 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.75), coatMat);
    body.position.set(0, 0.45, 0);
    this.mesh.add(body);

    this.head = new THREE.Group();
    this.head.position.set(0, 0.65, 0.4);
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.32), coatMat);
    const hornL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.25, 0.08), hornMat);
    hornL.position.set(-0.1, 0.22, -0.05);
    hornL.rotation.x = -0.3;
    const hornR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.25, 0.08), hornMat);
    hornR.position.set(0.1, 0.22, -0.05);
    hornR.rotation.x = -0.3;
    this.head.add(headMesh, hornL, hornR);
    this.mesh.add(this.head);

    this.legs = [];
    const legGeo = new THREE.BoxGeometry(0.14, 0.35, 0.14);
    const pos = [[-0.18, 0.17, 0.25], [0.18, 0.17, 0.25], [-0.18, 0.17, -0.25], [0.18, 0.17, -0.25]];
    pos.forEach(p => {
      const leg = new THREE.Mesh(legGeo, coatMat);
      leg.position.set(...p);
      this.mesh.add(leg);
      this.legs.push(leg);
    });
  }

  takeDamage(amount) {
    if (this.isDead) return;
    this.health -= amount;
    this.isRunningAway = true;
    this.runAwayTimer = 4.0;
    this.flashRed();
    if (this.health <= 0) this.die();
  }

  flashRed() {
    this.mesh.traverse(child => {
      if (child.isMesh) {
        const orig = child.material.color.getHex();
        child.material.color.setHex(0xff3333);
        setTimeout(() => child.material?.color.setHex(orig), 200);
      }
    });
  }

  die() {
    this.isDead = true;
    this.engine.unlockAchievement('defeat_mobs');
    this.drops.forEach(d => {
      const count = Math.floor(d.min + Math.random() * (d.max - d.min + 1));
      for (let i = 0; i < count; i++) {
        this.engine.spawnItemDrop(this.position.x, this.position.y + 0.5, this.position.z, d.id);
      }
    });
    this.mesh.parent?.remove(this.mesh);
  }

  update(delta) {
    if (this.isDead) return;
    if (this.isRunningAway) {
      this.runAwayTimer -= delta;
      if (this.runAwayTimer <= 0) this.isRunningAway = false;
    }
    this.wanderTimer -= delta;
    if (this.wanderTimer <= 0) {
      if (this.isRunningAway || Math.random() < 0.5) {
        this.isMoving = true;
        const angle = this.isRunningAway ? Math.atan2(this.position.x - this.engine.player.position.x, this.position.z - this.engine.player.position.z) + (Math.random() - 0.5) : Math.random() * Math.PI * 2;
        this.moveDir.set(Math.sin(angle), 0, Math.cos(angle)).normalize();
        this.wanderTimer = this.isRunningAway ? 0.8 : 2.0 + Math.random() * 3.0;
        this.mesh.rotation.y = Math.atan2(this.moveDir.x, this.moveDir.z);
        if (this.onGround && Math.random() < 0.4) this.velocity.y = 8.0;
      } else {
        this.isMoving = false;
        this.wanderTimer = 1.5 + Math.random() * 2.5;
      }
    }

    const currentSpeed = this.isRunningAway ? this.speed * 2.5 : this.speed;
    if (this.isMoving) {
      this.velocity.x = this.moveDir.x * currentSpeed;
      this.velocity.z = this.moveDir.z * currentSpeed;
      const swing = Math.sin(performance.now() * 0.012) * 0.5;
      this.legs[0].rotation.x = swing;
      this.legs[1].rotation.x = -swing;
      this.legs[2].rotation.x = -swing;
      this.legs[3].rotation.x = swing;
    } else {
      this.velocity.x = 0;
      this.velocity.z = 0;
      this.legs.forEach(l => l.rotation.x = 0);
    }
    this.velocity.y -= 20.0 * delta;
    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
    this.mesh.position.copy(this.position);
    if (this.position.y < -30) this.mesh.parent?.remove(this.mesh);
  }
}

class Panther {
  constructor(engine, x, y, z) {
    this.engine = engine;
    this.position = new THREE.Vector3(x, y, z);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.width = 0.5;
    this.height = 0.6;
    this.onGround = false;
    this.speed = 2.2;
    this.health = 14;
    this.isDead = false;
    this.wanderTimer = 0;
    this.isMoving = false;
    this.moveDir = new THREE.Vector3();
    this.isRunningAway = false;
    this.runAwayTimer = 0;
    this.drops = [{ id: 'raw_mutton', min: 1, max: 2 }];
    this.buildModel();
  }

  buildModel() {
    this.mesh = new THREE.Group();
    this.mesh.position.copy(this.position);

    const furMat = new THREE.MeshLambertMaterial({ color: 0x1a1a1a });
    const eyeMat = new THREE.MeshLambertMaterial({ color: 0xffeb3b });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.38, 0.85), furMat);
    body.position.set(0, 0.35, 0);
    this.mesh.add(body);

    this.head = new THREE.Group();
    this.head.position.set(0, 0.48, 0.45);
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.25, 0.28), furMat);
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.02), eyeMat);
    eyeL.position.set(-0.08, 0.04, 0.15);
    const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.02), eyeMat);
    eyeR.position.set(0.08, 0.04, 0.15);
    this.head.add(headMesh, eyeL, eyeR);
    this.mesh.add(this.head);

    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.45), furMat);
    tail.position.set(0, 0.42, -0.6);
    tail.rotation.x = -0.4;
    this.mesh.add(tail);

    this.legs = [];
    const legGeo = new THREE.BoxGeometry(0.12, 0.28, 0.12);
    const pos = [[-0.16, 0.14, 0.3], [0.16, 0.14, 0.3], [-0.16, 0.14, -0.3], [0.16, 0.14, -0.3]];
    pos.forEach(p => {
      const leg = new THREE.Mesh(legGeo, furMat);
      leg.position.set(...p);
      this.mesh.add(leg);
      this.legs.push(leg);
    });
  }

  takeDamage(amount) {
    if (this.isDead) return;
    this.health -= amount;
    this.isRunningAway = true;
    this.runAwayTimer = 4.0;
    this.flashRed();
    if (this.health <= 0) this.die();
  }

  flashRed() {
    this.mesh.traverse(child => {
      if (child.isMesh) {
        const orig = child.material.color.getHex();
        child.material.color.setHex(0xff3333);
        setTimeout(() => child.material?.color.setHex(orig), 200);
      }
    });
  }

  die() {
    this.isDead = true;
    this.engine.unlockAchievement('defeat_mobs');
    this.drops.forEach(d => {
      const count = Math.floor(d.min + Math.random() * (d.max - d.min + 1));
      for (let i = 0; i < count; i++) {
        this.engine.spawnItemDrop(this.position.x, this.position.y + 0.5, this.position.z, d.id);
      }
    });
    this.mesh.parent?.remove(this.mesh);
  }

  update(delta) {
    if (this.isDead) return;
    if (this.isRunningAway) {
      this.runAwayTimer -= delta;
      if (this.runAwayTimer <= 0) this.isRunningAway = false;
    }
    this.wanderTimer -= delta;
    if (this.wanderTimer <= 0) {
      if (this.isRunningAway || Math.random() < 0.6) {
        this.isMoving = true;
        const angle = this.isRunningAway ? Math.atan2(this.position.x - this.engine.player.position.x, this.position.z - this.engine.player.position.z) + (Math.random() - 0.5) : Math.random() * Math.PI * 2;
        this.moveDir.set(Math.sin(angle), 0, Math.cos(angle)).normalize();
        this.wanderTimer = this.isRunningAway ? 0.6 : 1.5 + Math.random() * 2.5;
        this.mesh.rotation.y = Math.atan2(this.moveDir.x, this.moveDir.z);
      } else {
        this.isMoving = false;
        this.wanderTimer = 1.0 + Math.random() * 2.0;
      }
    }

    const currentSpeed = this.isRunningAway ? this.speed * 2.4 : this.speed;
    if (this.isMoving) {
      this.velocity.x = this.moveDir.x * currentSpeed;
      this.velocity.z = this.moveDir.z * currentSpeed;
      const swing = Math.sin(performance.now() * 0.016) * 0.6;
      this.legs[0].rotation.x = swing;
      this.legs[1].rotation.x = -swing;
      this.legs[2].rotation.x = -swing;
      this.legs[3].rotation.x = swing;
    } else {
      this.velocity.x = 0;
      this.velocity.z = 0;
      this.legs.forEach(l => l.rotation.x = 0);
    }
    this.velocity.y -= 20.0 * delta;
    this.onGround = this.engine.physics.applyMovement(this.position, this.velocity, this.width, this.height, delta, false);
    this.mesh.position.copy(this.position);
    if (this.position.y < -30) this.mesh.parent?.remove(this.mesh);
  }
}
