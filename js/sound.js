export class SoundManager {
  constructor() {
    this.ctx = null;
    this.audioDisabled = false;
  }

  initContext() {
    if (this.audioDisabled) return;

    if (!this.ctx || this.ctx.state === 'closed') {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          this.ctx = new AudioContextClass();
          this.ctx.onerror = (e) => {
            // Silently handle audio device warnings
            if (e && typeof e.preventDefault === 'function') e.preventDefault();
          };
        }
      } catch (e) {
        this.ctx = null;
        return;
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      } catch (e) {}
    }
  }

  // Play footstep matching voxel material type
  playStep(materialType) {
    this.initContext();
    if (!this.ctx || this.ctx.state === 'closed') return;

    try {
      const time = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);

      if (materialType === 'grass' || materialType === 'sand') {
        const bufferSize = Math.floor(this.ctx.sampleRate * 0.08);
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = materialType === 'grass' ? 350 : 850;
        filter.Q.value = 1.2;
        
        const noiseGain = this.ctx.createGain();
        noiseGain.gain.setValueAtTime(0.04, time);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.08);
        
        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(this.ctx.destination);
        noise.start(time);
        noise.stop(time + 0.08);
      } else if (materialType === 'stone') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(160, time);
        osc.frequency.exponentialRampToValueAtTime(100, time + 0.05);
        
        gain.gain.setValueAtTime(0.08, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
        
        osc.start(time);
        osc.stop(time + 0.05);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(110, time);
        osc.frequency.exponentialRampToValueAtTime(60, time + 0.07);
        
        gain.gain.setValueAtTime(0.08, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.07);
        
        osc.start(time);
        osc.stop(time + 0.07);
      }
    } catch (e) {
      // Audio device error suppressed
    }
  }

  playPlace() {
    this.playStep('wood');
  }

  playBreak() {
    this.initContext();
    if (!this.ctx || this.ctx.state === 'closed') return;

    try {
      const time = this.ctx.currentTime;

      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(200, time);
      osc1.frequency.exponentialRampToValueAtTime(40, time + 0.15);
      
      gain1.gain.setValueAtTime(0.12, time);
      gain1.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
      
      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      
      osc1.start(time);
      osc1.stop(time + 0.15);

      const bufferSize = Math.floor(this.ctx.sampleRate * 0.06);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      
      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.08, time);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);
      
      noise.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noise.start(time);
      noise.stop(time + 0.06);
    } catch (e) {
      // Audio device error suppressed
    }
  }

  playHit() {
    this.initContext();
    if (!this.ctx || this.ctx.state === 'closed') return;

    try {
      const time = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, time);
      osc.frequency.exponentialRampToValueAtTime(50, time + 0.1);
      
      gain.gain.setValueAtTime(0.12, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(time);
      osc.stop(time + 0.1);
    } catch (e) {
      // Audio device error suppressed
    }
  }

  playEat() {
    this.initContext();
    if (!this.ctx || this.ctx.state === 'closed') return;

    try {
      const time = this.ctx.currentTime;

      for (let i = 0; i < 3; i++) {
        const crunchTime = time + i * 0.15;
        
        const bufferSize = Math.floor(this.ctx.sampleRate * 0.05);
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let j = 0; j < bufferSize; j++) {
          data[j] = Math.random() * 2 - 1;
        }
        
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 400 + Math.random() * 200;
        
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.06, crunchTime);
        gain.gain.exponentialRampToValueAtTime(0.001, crunchTime + 0.05);
        
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        
        noise.start(crunchTime);
        noise.stop(crunchTime + 0.05);
      }
    } catch (e) {
      // Audio device error suppressed
    }
  }

  playShoot() {
    this.initContext();
    if (!this.ctx || this.ctx.state === 'closed') return;

    try {
      const time = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, time);
      osc.frequency.exponentialRampToValueAtTime(200, time + 0.2);
      
      gain.gain.setValueAtTime(0.06, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.2);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(time);
      osc.stop(time + 0.2);
    } catch (e) {
      // Audio device error suppressed
    }
  }

  playClick() {
    this.initContext();
    if (!this.ctx || this.ctx.state === 'closed') return;

    try {
      const time = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1200, time);
      osc.frequency.exponentialRampToValueAtTime(600, time + 0.04);
      gain.gain.setValueAtTime(0.1, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(time);
      osc.stop(time + 0.04);
    } catch (e) {
      // Audio device error suppressed
    }
  }

  playBounce() {
    this.initContext();
    if (!this.ctx || this.ctx.state === 'closed') return;

    try {
      const time = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, time);
      osc.frequency.exponentialRampToValueAtTime(560, time + 0.12);
      osc.frequency.exponentialRampToValueAtTime(340, time + 0.30);

      gain.gain.setValueAtTime(0.18, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.32);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(time);
      osc.stop(time + 0.32);
    } catch (e) {
      // Audio device error suppressed
    }
  }

  playJump() {
    this.playBounce();
  }

  playCollect() {
    this.initContext();
    if (!this.ctx || this.ctx.state === 'closed') return;

    try {
      const time = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, time);
      osc.frequency.exponentialRampToValueAtTime(920, time + 0.08);

      gain.gain.setValueAtTime(0.08, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(time);
      osc.stop(time + 0.09);
    } catch (e) {}
  }

  playChime() {
    this.initContext();
    if (!this.ctx || this.ctx.state === 'closed') return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, now); // B5
      osc.frequency.exponentialRampToValueAtTime(1318.51, now + 0.08); // E6

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.34);
    } catch (e) {}
  }

  cleanup() {
    this.stopRainSound();
    if (this.rainSource) {
      try { this.rainSource.stop(); } catch (e) {}
      this.rainSource = null;
      this.rainGain = null;
    }
  }

  playFuse() {
    this.initContext();
    if (!this.ctx || this.ctx.state === 'closed') return;

    try {
      const time = this.ctx.currentTime;

      const bufferSize = Math.floor(this.ctx.sampleRate * 0.3);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 3000;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.08, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(time);
      noise.stop(time + 0.3);
    } catch (e) {
      // Audio device error suppressed
    }
  }

  playExplosion() {
    this.initContext();
    if (!this.ctx || this.ctx.state === 'closed') return;

    try {
      const time = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(80, time);
      osc.frequency.exponentialRampToValueAtTime(20, time + 0.4);
      gain.gain.setValueAtTime(0.3, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.4);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(time);
      osc.stop(time + 0.4);

      const bufferSize = Math.floor(this.ctx.sampleRate * 0.35);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.2, time);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.35);

      noise.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noise.start(time);
      noise.stop(time + 0.35);
    } catch (e) {
      // Audio device error suppressed
    }
  }

  startRainSound() {
    this.initContext();
    if (!this.ctx || this.ctx.state === 'closed' || this.rainSource) return;

    try {
      const bufferSize = Math.floor(this.ctx.sampleRate * 2);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      this.rainSource = this.ctx.createBufferSource();
      this.rainSource.buffer = buffer;
      this.rainSource.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1100;

      this.rainGain = this.ctx.createGain();
      this.rainGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.rainGain.gain.linearRampToValueAtTime(0.045, this.ctx.currentTime + 1.5);

      this.rainSource.connect(filter);
      filter.connect(this.rainGain);
      this.rainGain.connect(this.ctx.destination);

      this.rainSource.start();
    } catch (e) {
      // Audio device error suppressed
    }
  }

  stopRainSound() {
    if (this.rainGain && this.ctx && this.ctx.state !== 'closed') {
      try {
        this.rainGain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 1.0);
        setTimeout(() => {
          if (this.rainSource) {
            try { this.rainSource.stop(); } catch (e) {}
            this.rainSource = null;
            this.rainGain = null;
          }
        }, 1100);
      } catch (e) {}
    }
  }
}
