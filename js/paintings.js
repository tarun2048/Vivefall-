import * as THREE from 'three';

export const PAINTINGS_ARTWORKS = [
  { id: 'sunset_valley', title: 'Sunset Valley', url: 'images/painting_sunset_valley.jpg' },
  { id: 'skull_rose', title: 'Skull and Rose', url: 'images/painting_skull_rose.jpg' },
  { id: 'wanderer', title: 'The Wanderer', url: 'images/painting_wanderer.jpg' },
  { id: 'elemental_orb', title: 'Elemental Orb', url: 'images/painting_elemental_orb.jpg' },
  { id: 'cozy_cottage', title: 'Cozy Cottage', url: 'images/painting_cozy_cottage.jpg' }
];

export class PaintingsManager {
  constructor(engine) {
    this.engine = engine;
    this.paintings = [];
    this.textures = [];
    this.textureLoader = new THREE.TextureLoader();
    this.raycaster = new THREE.Raycaster();

    this.initTextures();
  }

  initTextures() {
    PAINTINGS_ARTWORKS.forEach((art, idx) => {
      this.textureLoader.load(art.url, (tex) => {
        tex.magFilter = THREE.NearestFilter;
        tex.minFilter = THREE.NearestFilter;
        tex.generateMipmaps = false;
        this.textures[idx] = tex;
        // Update any paintings already referencing this artwork
        this.paintings.forEach(p => {
          if (p.artIndex === idx && p.canvasMesh) {
            p.canvasMesh.material.map = tex;
            p.canvasMesh.material.needsUpdate = true;
          }
        });
      }, undefined, (err) => {
        console.warn('Failed to load painting texture:', art.url, err);
      });
    });
  }

  // Create a 3D painting mesh with carved wooden frame and pixelated art canvas
  createPaintingMesh(artIndex) {
    const group = new THREE.Group();
    group.name = 'painting';

    // 1. Ornate Dark Oak Border Frame (1.5 x 1.5 blocks)
    const frameMat = new THREE.MeshLambertMaterial({ color: 0x3a2212 }); // Dark rich wood
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.6, roughness: 0.4 }); // Gold inlay

    // Frame backboard
    const backGeo = new THREE.BoxGeometry(1.5, 1.5, 0.04);
    const backMesh = new THREE.Mesh(backGeo, frameMat);
    group.add(backMesh);

    // Frame outer 4 borders
    const borderThickness = 0.08;
    const borderDepth = 0.06;

    // Top & Bottom
    const tbGeo = new THREE.BoxGeometry(1.54, borderThickness, borderDepth);
    const topBar = new THREE.Mesh(tbGeo, goldMat);
    topBar.position.set(0, 0.73, 0.02);
    const btmBar = new THREE.Mesh(tbGeo, goldMat);
    btmBar.position.set(0, -0.73, 0.02);

    // Left & Right
    const lrGeo = new THREE.BoxGeometry(borderThickness, 1.54, borderDepth);
    const leftBar = new THREE.Mesh(lrGeo, goldMat);
    leftBar.position.set(-0.73, 0, 0.02);
    const rightBar = new THREE.Mesh(lrGeo, goldMat);
    rightBar.position.set(0.73, 0, 0.02);

    group.add(topBar, btmBar, leftBar, rightBar);

    // 2. Pixel Canvas Quad
    const canvasGeo = new THREE.PlaneGeometry(1.38, 1.38);
    const tex = this.textures[artIndex] || null;
    const canvasMat = new THREE.MeshBasicMaterial({
      map: tex,
      color: 0xffffff,
      side: THREE.DoubleSide
    });
    const canvasMesh = new THREE.Mesh(canvasGeo, canvasMat);
    canvasMesh.position.set(0, 0, 0.025);
    group.add(canvasMesh);

    // Invisible hit-box volume for raycasting clicks
    const hitGeo = new THREE.BoxGeometry(1.54, 1.54, 0.2);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitBox = new THREE.Mesh(hitGeo, hitMat);
    hitBox.name = 'painting_hitbox';
    group.add(hitBox);

    return { group, canvasMesh, hitBox };
  }

  // Attempt to place a painting on a wall
  placePainting(blockX, blockY, blockZ, normal) {
    // Can only hang on vertical walls (normal.y must be 0)
    if (Math.abs(normal.y) > 0.01) {
      if (this.engine.showToast) this.engine.showToast('Paintings must be hung on a vertical wall!', '#f87171');
      return false;
    }

    const artIndex = Math.floor(Math.random() * PAINTINGS_ARTWORKS.length);
    const { group, canvasMesh, hitBox } = this.createPaintingMesh(artIndex);

    // Wall positioning: Flush on the surface facing outwards
    const px = blockX + 0.5 + normal.x * 0.52;
    const py = blockY + 0.5;
    const pz = blockZ + 0.5 + normal.z * 0.52;

    group.position.set(px, py, pz);

    let yaw = 0;
    if (normal.z > 0.5) yaw = 0; // Facing South (+Z)
    else if (normal.z < -0.5) yaw = Math.PI; // Facing North (-Z)
    else if (normal.x > 0.5) yaw = Math.PI / 2; // Facing East (+X)
    else if (normal.x < -0.5) yaw = -Math.PI / 2; // Facing West (-X)

    group.rotation.y = yaw;

    this.engine.scene.add(group);

    const paintingRecord = {
      id: 'p_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      blockX, blockY, blockZ,
      normal: { x: normal.x, y: normal.y, z: normal.z },
      artIndex,
      group,
      canvasMesh,
      hitBox
    };

    this.paintings.push(paintingRecord);
    this.save();

    if (this.engine.sounds?.playPlace) this.engine.sounds.playPlace();
    const art = PAINTINGS_ARTWORKS[artIndex];
    if (this.engine.showToast) {
      this.engine.showToast(`🖼️ Hung Painting: "${art.title}" (Right-click to cycle artwork)`, '#38bdf8');
    }

    return true;
  }

  // Raycast against paintings from camera
  checkPaintingClick(camera, maxDist = 5.0) {
    if (!this.paintings.length) return null;

    this.raycaster.setFromCamera({ x: 0, y: 0 }, camera);
    const hitCandidates = this.paintings.map(p => p.hitBox || p.group);
    const intersects = this.raycaster.intersectObjects(hitCandidates, true);

    if (intersects.length > 0 && intersects[0].distance <= maxDist) {
      const hitObj = intersects[0].object;
      const found = this.paintings.find(p => p.group === hitObj || p.hitBox === hitObj || p.group.children.includes(hitObj));
      if (found) {
        return { painting: found, point: intersects[0].point };
      }
    }
    return null;
  }

  // Cycle artwork on right-click
  cycleArtwork(painting) {
    if (!painting) return;
    painting.artIndex = (painting.artIndex + 1) % PAINTINGS_ARTWORKS.length;
    const art = PAINTINGS_ARTWORKS[painting.artIndex];

    const tex = this.textures[painting.artIndex];
    if (tex && painting.canvasMesh) {
      painting.canvasMesh.material.map = tex;
      painting.canvasMesh.material.needsUpdate = true;
    }

    if (this.engine.sounds?.playClick) this.engine.sounds.playClick();
    if (this.engine.showToast) {
      this.engine.showToast(`🖼️ "${art.title}" (${painting.artIndex + 1}/${PAINTINGS_ARTWORKS.length})`, '#facc15');
    }
    this.save();
  }

  // Break painting on left-click / attack
  breakPainting(painting) {
    if (!painting) return;

    const idx = this.paintings.indexOf(painting);
    if (idx !== -1) {
      this.paintings.splice(idx, 1);
    }

    if (painting.group) {
      this.engine.scene.remove(painting.group);
      painting.group.traverse(child => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) child.material.dispose?.();
      });
    }

    // Spawn item drop
    const dropPos = painting.group ? painting.group.position : { x: painting.blockX, y: painting.blockY, z: painting.blockZ };
    if (this.engine.spawnItemDrop) {
      this.engine.spawnItemDrop(dropPos.x, dropPos.y, dropPos.z, 'painting');
    }

    if (this.engine.sounds?.playHit) this.engine.sounds.playHit();
    if (this.engine.showToast) {
      this.engine.showToast('🖼️ Painting broken!', '#e2e8f0');
    }

    this.save();
  }

  removePaintingsOnBlock(blockX, blockY, blockZ) {
    const toRemove = this.paintings.filter(p => p.blockX === blockX && p.blockY === blockY && p.blockZ === blockZ);
    toRemove.forEach(p => this.breakPainting(p));
  }

  clear() {
    this.paintings.forEach(p => {
      if (p.group) {
        this.engine.scene.remove(p.group);
        p.group.traverse(child => {
          if (child.geometry) child.geometry.dispose();
          if (child.material) child.material.dispose?.();
        });
      }
    });
    this.paintings = [];
  }

  serialize() {
    return this.paintings.map(p => ({
      blockX: p.blockX,
      blockY: p.blockY,
      blockZ: p.blockZ,
      normal: p.normal,
      artIndex: p.artIndex
    }));
  }

  deserialize(data) {
    this.clear();
    if (!Array.isArray(data)) return;
    data.forEach(d => {
      if (!d || !d.normal) return;
      const safeArtIndex = Math.min(PAINTINGS_ARTWORKS.length - 1, Math.max(0, d.artIndex || 0));
      const { group, canvasMesh, hitBox } = this.createPaintingMesh(safeArtIndex);
      const px = d.blockX + 0.5 + d.normal.x * 0.52;
      const py = d.blockY + 0.5;
      const pz = d.blockZ + 0.5 + d.normal.z * 0.52;
      group.position.set(px, py, pz);

      let yaw = 0;
      if (d.normal.z > 0.5) yaw = 0;
      else if (d.normal.z < -0.5) yaw = Math.PI;
      else if (d.normal.x > 0.5) yaw = Math.PI / 2;
      else if (d.normal.x < -0.5) yaw = -Math.PI / 2;
      group.rotation.y = yaw;

      this.engine.scene.add(group);
      this.paintings.push({
        id: 'p_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        blockX: d.blockX,
        blockY: d.blockY,
        blockZ: d.blockZ,
        normal: d.normal,
        artIndex: safeArtIndex,
        group,
        canvasMesh,
        hitBox
      });
    });
  }

  save() {
    try {
      const key = this.engine.activeWorldId ? `vivefall_paintings_${this.engine.activeWorldId}` : 'vivefall_paintings';
      localStorage.setItem(key, JSON.stringify(this.serialize()));
    } catch (e) {
      console.warn('Failed to save paintings to storage', e);
    }
  }

  load() {
    try {
      const key = this.engine.activeWorldId ? `vivefall_paintings_${this.engine.activeWorldId}` : 'vivefall_paintings';
      const raw = localStorage.getItem(key);
      if (!raw) {
        this.clear();
        return;
      }
      const data = JSON.parse(raw);
      this.deserialize(data);
    } catch (e) {
      console.warn('Failed to load paintings from storage', e);
    }
  }
}

