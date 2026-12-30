import * as THREE from 'three';

/**
 * GraphicsManager
 * Manages performance optimization mode, shader presets/themes, dynamic shadows,
 * 3D undulating water waves, foliage wind swaying, procedural texture packs,
 * volumetric sun rays (god rays), particle density, and FOV controls.
 * 
 * All settings are stored locally in localStorage and are strictly CLIENT-SIDE,
 * enabling multiplayer participants on low-end and high-end hardware to play
 * together seamlessly in the same realm without graphical conflicts.
 */
export class GraphicsManager {
  constructor(engine) {
    this.engine = engine;

    // Default configuration
    this.defaults = {
      optimizerMode: false,
      shaderPreset: 'vibrant',     // 'vanilla', 'vibrant', 'realistic', 'cyberpunk', 'cozy', 'retro'
      texturePack: 'default',      // 'default', 'realistic', 'fantasy', 'cyberpunk', 'smooth'
      shadows: 'medium',           // 'off', 'low', 'medium', 'high'
      waterReflections: 'high',    // 'off', 'simple', 'high'
      waterAnimation: true,        // true, false (Physical 3D undulating waves)
      foliageSway: true,           // true, false (Wind simulation for leaves & flowers)
      godRays: true,               // true, false (Volumetric atmospheric sun beams)
      volumetricHalos: true,       // true, false (Celestial halos around sun & moon)
      fov: 75,                     // 60 - 100 degrees
      viewBobbing: true,           // true, false
      resolutionScale: 1.0,        // 0.75, 1.0, 1.5
      particleDensity: 'high',     // 'off', 'low', 'high'
      renderDistance: 4            // 2 - 8
    };

    // Active configuration
    this.config = this.loadConfig();

    // Shader Presets Definitions (Minecraft Shader Style)
    this.shaderPresets = {
      vanilla: {
        id: 'vanilla',
        name: 'Vanilla Classic',
        badge: 'CLASSIC',
        icon: '🌿',
        desc: 'Authentic clean voxel aesthetic with natural daylight and standard lighting.',
        toneMapping: THREE.LinearToneMapping,
        toneMappingExposure: 1.0,
        sunIntensity: 0.85,
        ambientIntensity: 0.45,
        sunColor: 0xffffff,
        ambientColor: 0xffffff,
        waterColor: 0x3d70e0,
        waterOpacity: 0.62,
        waterRoughness: 0.15,
        waterMetalness: 0.1,
        filterCss: 'none'
      },
      vibrant: {
        id: 'vibrant',
        name: 'BSL Vibrant',
        badge: 'POPULAR',
        icon: '✨',
        desc: 'Rich saturated foliage, warm golden-hour sunlight, bright water specular highlights, and vibrant sky.',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
        sunIntensity: 1.05,
        ambientIntensity: 0.5,
        sunColor: 0xfff3db,
        ambientColor: 0xffeecc,
        waterColor: 0x0099ff,
        waterOpacity: 0.55,
        waterRoughness: 0.08,
        waterMetalness: 0.25,
        filterCss: 'saturate(1.22) contrast(1.08)'
      },
      realistic: {
        id: 'realistic',
        name: 'SEUS Realistic',
        badge: 'CINEMATIC',
        icon: '🌅',
        desc: 'ACESFilmic tone-mapping, Rayleigh atmospheric soft lighting, clear reflective mirror water, and deep contact shadows.',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
        sunIntensity: 0.95,
        ambientIntensity: 0.4,
        sunColor: 0xffedd5,
        ambientColor: 0xdbeafe,
        waterColor: 0x1d4ed8,
        waterOpacity: 0.5,
        waterRoughness: 0.05,
        waterMetalness: 0.4,
        filterCss: 'contrast(1.12) brightness(1.02)'
      },
      cyberpunk: {
        id: 'cyberpunk',
        name: 'Cyberpunk Neon',
        badge: 'STYLIZED',
        icon: '🌆',
        desc: 'Moody electric atmosphere, neon cyan/magenta ambient tints, glowing water luminescence, and stylized voxel contrast.',
        toneMapping: THREE.CineonToneMapping,
        toneMappingExposure: 1.25,
        sunIntensity: 0.8,
        ambientIntensity: 0.55,
        sunColor: 0x06b6d4,
        ambientColor: 0xc084fc,
        waterColor: 0x06b6d4,
        waterOpacity: 0.7,
        waterRoughness: 0.04,
        waterMetalness: 0.5,
        filterCss: 'contrast(1.18) saturate(1.3) hue-rotate(-5deg)'
      },
      cozy: {
        id: 'cozy',
        name: 'Cozy Fantasy',
        badge: 'DREAMY',
        icon: '🌸',
        desc: 'Dreamy pastel fairy-tale tones, warm soft peachy twilight, gentle tranquil water, and magical ambiance.',
        toneMapping: THREE.ReinhardToneMapping,
        toneMappingExposure: 1.2,
        sunIntensity: 0.9,
        ambientIntensity: 0.6,
        sunColor: 0xffe4e6,
        ambientColor: 0xf3e8ff,
        waterColor: 0xa855f7,
        waterOpacity: 0.58,
        waterRoughness: 0.12,
        waterMetalness: 0.15,
        filterCss: 'saturate(1.15) brightness(1.04) contrast(0.98)'
      },
      retro: {
        id: 'retro',
        name: 'Retro 90s Voxel',
        badge: 'ARCADE',
        icon: '🕹️',
        desc: 'High-contrast arcade pixel aesthetic, vibrant primary colors, sharp pixel outlines, and nostalgic vintage vibe.',
        toneMapping: THREE.LinearToneMapping,
        toneMappingExposure: 1.1,
        sunIntensity: 1.0,
        ambientIntensity: 0.5,
        sunColor: 0xffffff,
        ambientColor: 0xffffff,
        waterColor: 0x2563eb,
        waterOpacity: 0.75,
        waterRoughness: 0.2,
        waterMetalness: 0.0,
        filterCss: 'contrast(1.25) saturate(1.35)'
      }
    };

    this.waterAnimTime = 0;
    this.foliageAnimTime = 0;
    this.waterUniforms = null;
    this.foliageUniforms = null;
    this.godRaysCanvas = null;
    this.godRaysCtx = null;

    this.initUI();
    this.setupGodRaysCanvas();
  }

  loadConfig() {
    try {
      const saved = localStorage.getItem('vivefall_graphics_config');
      if (saved) {
        return Object.assign({}, this.defaults, JSON.parse(saved));
      }
    } catch (e) {
      console.warn('[Graphics] Failed to read localStorage graphics config', e);
    }
    return Object.assign({}, this.defaults);
  }

  saveConfig() {
    try {
      localStorage.setItem('vivefall_graphics_config', JSON.stringify(this.config));
    } catch (e) {
      console.warn('[Graphics] Failed to persist graphics config', e);
    }
  }

  /**
   * Apply all active graphics configurations to the Three.js scene and engine
   */
  applyAll() {
    this.applyOptimizerMode(this.config.optimizerMode, false);
    this.applyTexturePack(this.config.texturePack);
    this.applyShaderPreset(this.config.shaderPreset);
    this.applyShadowQuality(this.config.shadows);
    this.applyWaterQuality(this.config.waterReflections);
    this.applyResolutionScale(this.config.resolutionScale);
    this.applyVolumetricHalos(this.config.volumetricHalos);
    this.applyFOV(this.config.fov);
    this.setupWaterShader();
    this.setupFoliageShader();
    this.syncUI();
  }

  /**
   * Texture Pack Swapper
   */
  applyTexturePack(packName) {
    this.config.texturePack = packName || 'default';
    if (this.engine.world && this.engine.world.setTexturePack) {
      this.engine.world.setTexturePack(this.config.texturePack);
    }
    this.saveConfig();
  }

  /**
   * Setup Real-time 3D Undulating Wave Vertex Shader on Water Material
   */
  setupWaterShader() {
    if (!this.engine.world || !this.engine.world.waterMaterial) return;
    const wm = this.engine.world.waterMaterial;
    if (wm._hasWaveShader) return;
    wm._hasWaveShader = true;

    const uniforms = {
      uWaterTime: { value: 0 },
      uWaterWaveAmp: { value: 0.075 },
      uWaterWaveFreq: { value: 1.4 },
      uWaterAnimation: { value: (this.config.waterAnimation && !this.config.optimizerMode) ? 1.0 : 0.0 }
    };
    this.waterUniforms = uniforms;

    wm.customProgramCacheKey = () => 'vivefall_water_3d_wave_shader';

    wm.onBeforeCompile = (shader) => {
      shader.uniforms.uWaterTime = uniforms.uWaterTime;
      shader.uniforms.uWaterWaveAmp = uniforms.uWaterWaveAmp;
      shader.uniforms.uWaterWaveFreq = uniforms.uWaterWaveFreq;
      shader.uniforms.uWaterAnimation = uniforms.uWaterAnimation;

      shader.vertexShader = `
        uniform float uWaterTime;
        uniform float uWaterWaveAmp;
        uniform float uWaterWaveFreq;
        uniform float uWaterAnimation;
      ` + shader.vertexShader;

      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        if (uWaterAnimation > 0.5) {
          float w1 = sin(transformed.x * uWaterWaveFreq + uWaterTime * 2.2) * uWaterWaveAmp;
          float w2 = cos(transformed.z * (uWaterWaveFreq * 1.2) + uWaterTime * 1.8) * uWaterWaveAmp;
          transformed.y += (w1 + w2);
        }
        `
      );
    };
    wm.needsUpdate = true;
  }

  /**
   * Setup Real-time Wind-Swaying Vertex Shader for Foliage (Leaves, Cherry Blossoms, Flowers)
   */
  setupFoliageShader() {
    if (!this.engine.world || !this.engine.world.foliageMaterial) return;
    const tm = this.engine.world.foliageMaterial;
    if (tm._hasFoliageShader) return;
    tm._hasFoliageShader = true;

    const uniforms = {
      uFoliageTime: { value: 0 },
      uFoliageSway: { value: (this.config.foliageSway && !this.config.optimizerMode) ? 1.0 : 0.0 }
    };
    this.foliageUniforms = uniforms;

    tm.customProgramCacheKey = () => 'vivefall_foliage_wind_sway_shader';

    tm.onBeforeCompile = (shader) => {
      shader.uniforms.uFoliageTime = uniforms.uFoliageTime;
      shader.uniforms.uFoliageSway = uniforms.uFoliageSway;

      shader.vertexShader = `
        uniform float uFoliageTime;
        uniform float uFoliageSway;
      ` + shader.vertexShader;

      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        if (uFoliageSway > 0.5) {
          float sX = sin(uFoliageTime * 2.2 + position.y * 1.6 + position.x * 0.9) * 0.038;
          float sZ = cos(uFoliageTime * 1.8 + position.y * 1.6 + position.z * 0.9) * 0.038;
          transformed.x += sX;
          transformed.z += sZ;
        }
        `
      );
    };
    tm.needsUpdate = true;
  }

  /**
   * Volumetric Sun Rays (Crepuscular Rays) Screen Overlay
   */
  setupGodRaysCanvas() {
    let canvas = document.getElementById('god-rays-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'god-rays-canvas';
      canvas.style.position = 'fixed';
      canvas.style.inset = '0';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.pointerEvents = 'none';
      canvas.style.zIndex = '5';
      canvas.style.mixBlendMode = 'screen';
      document.body.appendChild(canvas);
    }
    this.godRaysCanvas = canvas;
    this.godRaysCtx = canvas.getContext('2d');

    const resize = () => {
      if (!this.godRaysCanvas) return;
      this.godRaysCanvas.width = Math.floor(window.innerWidth / 2);
      this.godRaysCanvas.height = Math.floor(window.innerHeight / 2);
    };
    window.addEventListener('resize', resize);
    resize();
  }

  updateGodRays() {
    if (!this.godRaysCanvas || !this.godRaysCtx || !this.engine.camera || !this.engine.sunLight) return;
    const ctx = this.godRaysCtx;
    ctx.clearRect(0, 0, this.godRaysCanvas.width, this.godRaysCanvas.height);

    if (this.config.optimizerMode || !this.config.godRays) return;

    // Check if sun is in front of camera
    const sunPos = this.engine.sunLight.position.clone();
    const cam = this.engine.camera;
    sunPos.project(cam);

    // If sun is on screen (z between -1 and 1, x/y inside or near screen boundaries)
    if (sunPos.z < 1.0 && sunPos.x > -1.2 && sunPos.x < 1.2 && sunPos.y > -1.2 && sunPos.y < 1.2) {
      const sw = this.godRaysCanvas.width;
      const sh = this.godRaysCanvas.height;
      const sx = (sunPos.x * 0.5 + 0.5) * sw;
      const sy = (-sunPos.y * 0.5 + 0.5) * sh;

      // Draw subtle warm volumetric rays
      const grad = ctx.createRadialGradient(sx, sy, 10, sx, sy, Math.max(sw, sh) * 0.9);
      grad.addColorStop(0, 'rgba(255, 235, 180, 0.28)');
      grad.addColorStop(0.3, 'rgba(255, 210, 130, 0.12)');
      grad.addColorStop(0.7, 'rgba(255, 190, 90, 0.03)');
      grad.addColorStop(1, 'rgba(255, 180, 50, 0)');

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, sw, sh);
    }
  }

  /**
   * Field of View (FOV) adjustment
   */
  applyFOV(val) {
    val = Math.max(60, Math.min(100, parseInt(val) || 75));
    this.config.fov = val;
    if (this.engine.camera) {
      this.engine.camera.fov = val;
      this.engine.camera.updateProjectionMatrix();
    }
  }

  /**
   * Toggle Optimizer Mode (Low-End Hardware Boost)
   */
  setOptimizerMode(enabled) {
    this.config.optimizerMode = !!enabled;
    this.applyOptimizerMode(this.config.optimizerMode, true);
    this.saveConfig();
    this.syncUI();
  }

  applyOptimizerMode(enabled, isUserAction = false) {
    if (enabled) {
      // Auto-set low-end profile
      this.applyShadowQuality('off');
      this.applyWaterQuality('off');
      this.applyResolutionScale(0.85);
      this.applyVolumetricHalos(false);

      if (this.waterUniforms) this.waterUniforms.uWaterAnimation.value = 0.0;
      if (this.foliageUniforms) this.foliageUniforms.uFoliageSway.value = 0.0;

      if (this.engine.renderer) {
        this.engine.renderer.shadowMap.enabled = false;
      }
    } else if (isUserAction) {
      // Restore user standard settings
      this.applyShadowQuality(this.config.shadows || 'medium');
      this.applyWaterQuality(this.config.waterReflections || 'high');
      this.applyResolutionScale(this.config.resolutionScale || 1.0);
      this.applyVolumetricHalos(this.config.volumetricHalos !== false);

      if (this.waterUniforms) this.waterUniforms.uWaterAnimation.value = this.config.waterAnimation ? 1.0 : 0.0;
      if (this.foliageUniforms) this.foliageUniforms.uFoliageSway.value = this.config.foliageSway ? 1.0 : 0.0;
    }
  }

  /**
   * Switch Active Shader Preset (BSL Vibrant, SEUS Realistic, etc.)
   */
  applyShaderPreset(presetId) {
    const preset = this.shaderPresets[presetId] || this.shaderPresets.vibrant;
    this.config.shaderPreset = preset.id;

    if (this.engine.renderer) {
      this.engine.renderer.toneMapping = preset.toneMapping;
      this.engine.renderer.toneMappingExposure = preset.toneMappingExposure;
    }

    // Directional Sunlight & Ambient Lighting
    if (this.engine.sunLight) {
      this.engine.sunLight.color.setHex(preset.sunColor);
      this.engine.sunLight.intensity = preset.sunIntensity;
    }
    if (this.engine.ambientLight) {
      this.engine.ambientLight.color.setHex(preset.ambientColor);
      this.engine.ambientLight.intensity = preset.ambientIntensity;
    }

    // Water Material Shader Parameters
    if (this.engine.world && this.engine.world.waterMaterial) {
      const wm = this.engine.world.waterMaterial;
      wm.color.setHex(preset.waterColor);
      if (!this.config.optimizerMode && this.config.waterReflections !== 'off') {
        wm.roughness = preset.waterRoughness;
        wm.metalness = preset.waterMetalness;
        wm.opacity = preset.waterOpacity;
      }
      wm.needsUpdate = true;
    }

    // Canvas Post-Processing CSS Filter
    const canvas = this.engine.renderer ? this.engine.renderer.domElement : null;
    if (canvas) {
      canvas.style.filter = preset.filterCss;
    }

    this.saveConfig();
  }

  /**
   * Configure Dynamic Shadows
   */
  applyShadowQuality(quality) {
    if (!this.engine.renderer) return;

    if (quality === 'off' || this.config.optimizerMode) {
      this.engine.renderer.shadowMap.enabled = false;
      if (this.engine.sunLight) this.engine.sunLight.castShadow = false;
    } else {
      this.engine.renderer.shadowMap.enabled = true;
      this.engine.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      let mapSize = 1024;
      if (quality === 'low') mapSize = 512;
      else if (quality === 'high') mapSize = 2048;

      if (this.engine.sunLight) {
        this.engine.sunLight.castShadow = true;
        this.engine.sunLight.shadow.mapSize.width = mapSize;
        this.engine.sunLight.shadow.mapSize.height = mapSize;
        if (this.engine.sunLight.shadow.map) {
          this.engine.sunLight.shadow.map.dispose();
          this.engine.sunLight.shadow.map = null;
        }
      }
    }
  }

  /**
   * Configure Water Shading Quality
   */
  applyWaterQuality(quality) {
    if (!this.engine.world || !this.engine.world.waterMaterial) return;
    const wm = this.engine.world.waterMaterial;

    if (quality === 'off' || this.config.optimizerMode) {
      wm.roughness = 0.5;
      wm.metalness = 0.0;
      wm.opacity = 0.75;
    } else if (quality === 'simple') {
      wm.roughness = 0.25;
      wm.metalness = 0.1;
      wm.opacity = 0.65;
    } else {
      // High / 3D Waves
      const preset = this.shaderPresets[this.config.shaderPreset] || this.shaderPresets.vibrant;
      wm.roughness = preset.waterRoughness;
      wm.metalness = preset.waterMetalness;
      wm.opacity = preset.waterOpacity;
    }
    wm.needsUpdate = true;
  }

  /**
   * Configure Resolution Scale / Device Pixel Ratio
   */
  applyResolutionScale(scale) {
    if (!this.engine.renderer) return;
    const baseDpr = window.devicePixelRatio || 1;
    const effectiveDpr = Math.max(0.65, Math.min(baseDpr * scale, 2.0));
    this.engine.renderer.setPixelRatio(effectiveDpr);
  }

  /**
   * Toggle Volumetric Sun & Moon Halos
   */
  applyVolumetricHalos(enabled) {
    if (this.engine.sunHalo) {
      this.engine.sunHalo.visible = enabled;
    }
    if (this.engine.moonHalo) {
      this.engine.moonHalo.visible = enabled;
    }
  }

  /**
   * Update called every frame by Engine.animate()
   */
  update(delta) {
    // 1. Water waves animation
    if (this.waterUniforms) {
      if (this.config.waterAnimation && !this.config.optimizerMode && this.config.waterReflections !== 'off') {
        this.waterAnimTime += delta;
        this.waterUniforms.uWaterTime.value = this.waterAnimTime;
        this.waterUniforms.uWaterAnimation.value = 1.0;
      } else {
        this.waterUniforms.uWaterAnimation.value = 0.0;
      }
    }

    // 2. Foliage wind sway animation
    if (this.foliageUniforms) {
      if (this.config.foliageSway && !this.config.optimizerMode) {
        this.foliageAnimTime += delta;
        this.foliageUniforms.uFoliageTime.value = this.foliageAnimTime;
        this.foliageUniforms.uFoliageSway.value = 1.0;
      } else {
        this.foliageUniforms.uFoliageSway.value = 0.0;
      }
    }

    // 3. Volumetric God Rays
    this.updateGodRays();
  }

  /**
   * Check if particle generation should be skipped or throttled
   */
  shouldSpawnParticle(type) {
    if (this.config.optimizerMode) {
      if (type === 'petal') return false;
      if (type === 'spark') return Math.random() < 0.25;
      if (type === 'smoke') return Math.random() < 0.3;
      if (type === 'explosion') return false;
    }
    if (this.config.particleDensity === 'off') return false;
    if (this.config.particleDensity === 'low') return Math.random() < 0.4;
    return true;
  }

  /**
   * Synchronize UI controls with active configuration
   */
  syncUI() {
    // 1. Optimizer Mode switch & badge
    document.querySelectorAll('.toggle-optimizer-mode-input').forEach(optToggle => {
      optToggle.checked = this.config.optimizerMode;
    });

    document.querySelectorAll('.optimizer-status-badge').forEach(optBadge => {
      if (this.config.optimizerMode) {
        optBadge.textContent = 'ACTIVE • MAXIMUM PERFORMANCE';
        optBadge.className = 'optimizer-status-badge status-pill active-green';
      } else {
        optBadge.textContent = 'INACTIVE • STANDARD MODE';
        optBadge.className = 'optimizer-status-badge status-pill normal-gray';
      }
    });

    document.querySelectorAll('.optimizer-hero-card').forEach(optCard => {
      if (this.config.optimizerMode) optCard.classList.add('optimizer-active');
      else optCard.classList.remove('optimizer-active');
    });

    // 2. Texture Pack cards
    document.querySelectorAll('.texture-card').forEach(card => {
      const packId = card.getAttribute('data-pack');
      if (packId === (this.config.texturePack || 'default')) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    // 3. Shader Preset cards
    document.querySelectorAll('.shader-card').forEach(card => {
      const pid = card.getAttribute('data-shader');
      if (pid === this.config.shaderPreset) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    // 4. Segmented buttons (Shadows, Water, Resolution, Particles)
    this.updateSegmentedGroup('setting-shadows', this.config.shadows);
    this.updateSegmentedGroup('setting-water', this.config.waterReflections);
    this.updateSegmentedGroup('setting-resolution', this.config.resolutionScale.toString());
    this.updateSegmentedGroup('setting-particles', this.config.particleDensity);

    // 5. Switches (Water Animation, Foliage Sway, God Rays, Halos, View Bobbing)
    document.querySelectorAll('.toggle-water-animation-input').forEach(t => {
      t.checked = this.config.waterAnimation !== false;
    });
    document.querySelectorAll('.toggle-foliage-sway-input').forEach(t => {
      t.checked = this.config.foliageSway !== false;
    });
    document.querySelectorAll('.toggle-god-rays-input').forEach(t => {
      t.checked = this.config.godRays !== false;
    });
    document.querySelectorAll('.toggle-halos-input').forEach(t => {
      t.checked = this.config.volumetricHalos !== false;
    });
    document.querySelectorAll('.toggle-view-bobbing-input').forEach(t => {
      t.checked = this.config.viewBobbing !== false;
    });

    // 6. Sliders (FOV & Render Distance)
    document.querySelectorAll('.setting-fov-input').forEach(slider => {
      slider.value = this.config.fov || 75;
    });
    document.querySelectorAll('.val-fov-label').forEach(lbl => {
      lbl.textContent = `${this.config.fov || 75}°`;
    });

    document.querySelectorAll('.setting-render-distance-input').forEach(renderSlider => {
      renderSlider.value = this.config.renderDistance;
    });
    document.querySelectorAll('.val-render-distance-label').forEach(renderVal => {
      renderVal.textContent = `${this.config.renderDistance} Chunks`;
    });

    // 7. Optimizer Mode lock indicator
    document.querySelectorAll('.granular-graphics-section').forEach(granularWrap => {
      if (this.config.optimizerMode) {
        granularWrap.classList.add('optimizer-locked');
      } else {
        granularWrap.classList.remove('optimizer-locked');
      }
    });
  }

  updateSegmentedGroup(groupClass, activeValue) {
    document.querySelectorAll(`.${groupClass}`).forEach(btn => {
      if (btn.getAttribute('data-val') === activeValue) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  /**
   * Initialize event listeners for Main Menu and In-Game Pause Menu Settings
   */
  initUI() {
    this.syncUI();

    // Optimizer Mode Toggle
    document.querySelectorAll('.toggle-optimizer-mode-input').forEach(optToggle => {
      optToggle.addEventListener('change', (e) => {
        this.setOptimizerMode(e.target.checked);
      });
    });

    // Texture Pack Cards Click
    document.querySelectorAll('.texture-card').forEach(card => {
      card.addEventListener('click', () => {
        const packId = card.getAttribute('data-pack');
        if (packId) {
          this.applyTexturePack(packId);
          this.syncUI();
        }
      });
    });

    // Shader Preset Cards Click
    document.querySelectorAll('.shader-card').forEach(card => {
      card.addEventListener('click', () => {
        const pid = card.getAttribute('data-shader');
        if (pid) {
          this.applyShaderPreset(pid);
          this.syncUI();
        }
      });
    });

    // Shadows Segmented Buttons
    document.querySelectorAll('.setting-shadows').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.config.optimizerMode) return;
        const val = btn.getAttribute('data-val');
        this.config.shadows = val;
        this.applyShadowQuality(val);
        this.saveConfig();
        this.syncUI();
      });
    });

    // Water Quality Segmented Buttons
    document.querySelectorAll('.setting-water').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.config.optimizerMode) return;
        const val = btn.getAttribute('data-val');
        this.config.waterReflections = val;
        this.applyWaterQuality(val);
        this.saveConfig();
        this.syncUI();
      });
    });

    // Water Waves Animation Toggle
    document.querySelectorAll('.toggle-water-animation-input').forEach(t => {
      t.addEventListener('change', (e) => {
        this.config.waterAnimation = e.target.checked;
        if (this.waterUniforms) {
          this.waterUniforms.uWaterAnimation.value = e.target.checked ? 1.0 : 0.0;
        }
        this.saveConfig();
      });
    });

    // Foliage Wind Sway Toggle
    document.querySelectorAll('.toggle-foliage-sway-input').forEach(t => {
      t.addEventListener('change', (e) => {
        this.config.foliageSway = e.target.checked;
        if (this.foliageUniforms) {
          this.foliageUniforms.uFoliageSway.value = e.target.checked ? 1.0 : 0.0;
        }
        this.saveConfig();
      });
    });

    // Volumetric Sun Rays (God Rays) Toggle
    document.querySelectorAll('.toggle-god-rays-input').forEach(t => {
      t.addEventListener('change', (e) => {
        this.config.godRays = e.target.checked;
        this.saveConfig();
      });
    });

    // Volumetric Halos Toggle
    document.querySelectorAll('.toggle-halos-input').forEach(haloToggle => {
      haloToggle.addEventListener('change', (e) => {
        if (this.config.optimizerMode) return;
        this.config.volumetricHalos = e.target.checked;
        this.applyVolumetricHalos(e.target.checked);
        this.saveConfig();
      });
    });

    // Camera View Bobbing Toggle
    document.querySelectorAll('.toggle-view-bobbing-input').forEach(t => {
      t.addEventListener('change', (e) => {
        this.config.viewBobbing = e.target.checked;
        this.saveConfig();
      });
    });

    // Field of View (FOV) Slider
    document.querySelectorAll('.setting-fov-input').forEach(slider => {
      slider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        document.querySelectorAll('.val-fov-label').forEach(lbl => {
          lbl.textContent = `${val}°`;
        });
        this.applyFOV(val);
        this.saveConfig();
      });
    });

    // Resolution Scale Buttons
    document.querySelectorAll('.setting-resolution').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.config.optimizerMode) return;
        const val = parseFloat(btn.getAttribute('data-val'));
        this.config.resolutionScale = val;
        this.applyResolutionScale(val);
        this.saveConfig();
        this.syncUI();
      });
    });

    // Particles Segmented Buttons
    document.querySelectorAll('.setting-particles').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.config.optimizerMode) return;
        const val = btn.getAttribute('data-val');
        this.config.particleDensity = val;
        this.saveConfig();
        this.syncUI();
      });
    });

    // Render Distance Slider
    document.querySelectorAll('.setting-render-distance-input').forEach(renderSlider => {
      renderSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        document.querySelectorAll('.val-render-distance-label').forEach(lbl => {
          lbl.textContent = `${val} Chunks`;
        });
        this.config.renderDistance = val;
        if (this.engine.world) {
          this.engine.world.renderDistance = val;
        }
        this.saveConfig();
      });
    });
  }
}
