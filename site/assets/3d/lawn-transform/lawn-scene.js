/**
 * H&H Cut Grass — Lawn Transformation 3D Scene
 *
 * Embeddable Three.js grass animation that transitions from
 * overgrown/messy to perfectly cut and clean.
 *
 * Usage:
 *   import { LawnScene } from './lawn-scene.js';
 *   const lawn = new LawnScene(document.getElementById('lawn-container'));
 *   lawn.setProgress(0.5); // 0 = overgrown, 1 = cut
 *   lawn.dispose(); // cleanup
 *
 * GSAP ScrollTrigger integration:
 *   ScrollTrigger.create({
 *     trigger: '#hero',
 *     start: 'top top',
 *     end: 'bottom top',
 *     scrub: 1,
 *     onUpdate: (self) => lawn.setProgress(self.progress)
 *   });
 */

import * as THREE from 'three';

export class LawnScene {
  constructor(container, options = {}) {
    this.container = container;
    this.isRunning = false;
    this.progress = 0;
    this.targetProgress = 0;
    this.clock = new THREE.Clock();

    // Merge options
    this.config = {
      bladeCount: options.bladeCount || 60000,
      bladeWidth: 0.04,
      bladeMaxHeight: options.maxHeight || 2.8,
      bladeMinHeight: options.minHeight || 0.25,
      fieldSize: options.fieldSize || 16,
      smoothing: options.smoothing || 0.05,
      showWeeds: options.showWeeds !== false,
      showClippings: options.showClippings !== false,
      cameraHeight: options.cameraHeight || 3.5,
      cameraDistance: options.cameraDistance || 8,
      // Brand colors
      overgrown: {
        base: new THREE.Color(options.overgrownBase || 0x1a3318),
        mid: new THREE.Color(options.overgrownMid || 0x2d5a27),
        tip: new THREE.Color(options.overgrownTip || 0x6b8f3a),
        dead: new THREE.Color(options.overgrownDead || 0x8b7355),
      },
      cut: {
        base: new THREE.Color(options.cutBase || 0x1e5c1e),
        mid: new THREE.Color(options.cutMid || 0x2d8c2d),
        tip: new THREE.Color(options.cutTip || 0x4aba4a),
        stripe: new THREE.Color(options.cutStripe || 0x3da03d),
      }
    };

    this._init();
  }

  _init() {
    const rect = this.container.getBoundingClientRect();

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(rect.width, rect.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    this.renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;';
    this.container.appendChild(this.renderer.domElement);

    // Scene
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x88aa88, 0.015);

    // Camera
    this.camera = new THREE.PerspectiveCamera(45, rect.width / rect.height, 0.1, 100);
    this.camera.position.set(0, this.config.cameraHeight, this.config.cameraDistance);
    this.camera.lookAt(0, 0.5, 0);

    this._createLighting();
    this._createSky();
    this._createGround();
    this._createGrass();
    if (this.config.showClippings) this._createClippings();
    if (this.config.showWeeds) this._createWeeds();

    // Resize observer
    this._resizeObserver = new ResizeObserver(() => this._onResize());
    this._resizeObserver.observe(this.container);

    // Start
    this.resume();
  }

  _createLighting() {
    this.scene.add(new THREE.AmbientLight(0x88aaff, 0.4));

    this.sunLight = new THREE.DirectionalLight(0xfff4e0, 1.8);
    this.sunLight.position.set(8, 12, 5);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 0.5;
    this.sunLight.shadow.camera.far = 30;
    const s = 12;
    this.sunLight.shadow.camera.left = -s;
    this.sunLight.shadow.camera.right = s;
    this.sunLight.shadow.camera.top = s;
    this.sunLight.shadow.camera.bottom = -s;
    this.scene.add(this.sunLight);

    this.scene.add(new THREE.DirectionalLight(0xaaccff, 0.3).translateX(-5).translateY(4));
    this.scene.add(new THREE.DirectionalLight(0xffe8cc, 0.5).translateZ(-8).translateY(2));
  }

  _createSky() {
    const geo = new THREE.SphereGeometry(50, 16, 16);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {
        uProgress: { value: 0 },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uProgress;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          float t = smoothstep(-0.1, 0.5, h);
          vec3 top = mix(vec3(0.27,0.53,0.8), vec3(0.35,0.6,0.9), uProgress * 0.3);
          vec3 bottom = mix(vec3(0.8,0.87,0.67), vec3(0.7,0.85,0.6), uProgress * 0.3);
          gl_FragColor = vec4(mix(bottom, top, t), 1.0);
        }
      `
    });
    this.scene.add(new THREE.Mesh(geo, this.skyMat));
  }

  _createGround() {
    const geo = new THREE.PlaneGeometry(40, 40);
    this.groundMat = new THREE.MeshStandardMaterial({ color: 0x1a2e10, roughness: 0.95 });
    const ground = new THREE.Mesh(geo, this.groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    ground.receiveShadow = true;
    this.scene.add(ground);
  }

  _createGrass() {
    const c = this.config;
    const count = c.bladeCount;
    const w = c.bladeWidth;

    const bladeGeo = new THREE.BufferGeometry();
    bladeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([
      -w/2, 0, 0,  w/2, 0, 0,  -w/4, 0.5, 0,  w/4, 0.5, 0,  0, 1.0, 0
    ]), 3));
    bladeGeo.setIndex([0,1,2, 1,3,2, 2,3,4]);

    const offsets = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const heights = new Float32Array(count);
    const leans = new Float32Array(count);
    const half = c.fieldSize / 2;

    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * half;
      offsets[i*3] = Math.cos(a) * r;
      offsets[i*3+1] = Math.sin(a) * r;
      offsets[i*3+2] = Math.random();
      phases[i] = Math.random() * Math.PI * 2;
      heights[i] = 0.5 + Math.random() * 0.5;
      leans[i] = Math.random() * 0.8 + 0.2;
    }

    const instGeo = new THREE.InstancedBufferGeometry();
    instGeo.index = bladeGeo.index;
    instGeo.attributes.position = bladeGeo.attributes.position;
    instGeo.setAttribute('offset', new THREE.InstancedBufferAttribute(offsets, 3));
    instGeo.setAttribute('bladePhase', new THREE.InstancedBufferAttribute(phases, 1));
    instGeo.setAttribute('bladeHeight', new THREE.InstancedBufferAttribute(heights, 1));
    instGeo.setAttribute('bladeLean', new THREE.InstancedBufferAttribute(leans, 1));

    this.grassMat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uWindStrength: { value: 0.15 },
        uMaxHeight: { value: c.bladeMaxHeight },
        uMinHeight: { value: c.bladeMinHeight },
        uOvergrownBase: { value: c.overgrown.base },
        uOvergrownMid: { value: c.overgrown.mid },
        uOvergrownTip: { value: c.overgrown.tip },
        uOvergrownDead: { value: c.overgrown.dead },
        uCutBase: { value: c.cut.base },
        uCutMid: { value: c.cut.mid },
        uCutTip: { value: c.cut.tip },
        uCutStripe: { value: c.cut.stripe },
      },
      vertexShader: `
        precision highp float;
        attribute vec3 offset;
        attribute float bladePhase;
        attribute float bladeHeight;
        attribute float bladeLean;
        uniform float uTime, uProgress, uWindStrength, uMaxHeight, uMinHeight;
        varying float vHeight, vProgress, vStripePos, vRandom;
        void main() {
          vProgress = uProgress;
          vRandom = offset.z;
          float heightMult = bladeHeight;
          float currentMaxH = mix(uMaxHeight * heightMult, uMinHeight * (0.8 + heightMult * 0.4), uProgress);
          vHeight = position.y;
          float worldY = position.y * currentMaxH;
          float currentLean = mix(bladeLean * 0.6, 0.02, uProgress);
          float windStr = mix(uWindStrength * (0.5 + bladeLean), uWindStrength * 0.15, uProgress);
          float wind = sin(uTime * 1.5 + offset.x * 0.5 + bladePhase) * windStr * vHeight;
          float windZ = cos(uTime * 1.2 + offset.y * 0.3 + bladePhase * 0.7) * windStr * 0.5 * vHeight;
          float curl = (1.0 - uProgress) * sin(vHeight * 3.14) * bladeLean * 0.4;
          vec3 pos = position;
          pos.y = worldY;
          pos.x += offset.x + (currentLean + wind + curl) * vHeight * vHeight;
          pos.z += offset.y + windZ * vHeight * vHeight;
          vStripePos = sin(offset.y * 2.5) * 0.5 + 0.5;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        uniform float uProgress;
        uniform vec3 uOvergrownBase, uOvergrownMid, uOvergrownTip, uOvergrownDead;
        uniform vec3 uCutBase, uCutMid, uCutTip, uCutStripe;
        varying float vHeight, vProgress, vStripePos, vRandom;
        void main() {
          float deadMix = smoothstep(0.3, 0.7, vRandom) * 0.3;
          vec3 overgrownColor = mix(
            mix(uOvergrownBase, uOvergrownMid, smoothstep(0.0, 0.5, vHeight)),
            uOvergrownTip, smoothstep(0.5, 1.0, vHeight)
          );
          overgrownColor = mix(overgrownColor, uOvergrownDead, deadMix * (1.0 - vProgress));
          vec3 cutColor = mix(
            mix(uCutBase, uCutMid, smoothstep(0.0, 0.5, vHeight)),
            uCutTip, smoothstep(0.5, 1.0, vHeight)
          );
          float stripe = smoothstep(0.45, 0.55, vStripePos);
          cutColor = mix(cutColor, uCutStripe, stripe * 0.2 * vProgress);
          vec3 finalColor = mix(overgrownColor, cutColor, uProgress);
          float ao = smoothstep(0.0, 0.15, vHeight);
          finalColor *= mix(0.5, 1.0, ao);
          finalColor += smoothstep(0.7, 1.0, vHeight) * 0.15 * vec3(0.3, 0.5, 0.1);
          gl_FragColor = vec4(finalColor, 1.0);
        }
      `
    });

    const mesh = new THREE.Mesh(instGeo, this.grassMat);
    mesh.frustumCulled = false;
    this.scene.add(mesh);
  }

  _createClippings() {
    const count = 400;
    const geo = new THREE.BufferGeometry();
    this._clipPositions = new Float32Array(count * 3);
    this._clipVelocities = new Float32Array(count * 3);
    this._clipLifetimes = new Float32Array(count);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      this._resetClip(i);
      sizes[i] = Math.random() * 0.04 + 0.02;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(this._clipPositions, 3));
    this._clipGeo = geo;

    this._clipMat = new THREE.PointsMaterial({
      color: 0x4a7a2a, size: 0.06, transparent: true, opacity: 0, depthWrite: false, sizeAttenuation: true
    });
    this.scene.add(new THREE.Points(geo, this._clipMat));
    this._clipCount = count;
  }

  _resetClip(i) {
    const h = this.config.fieldSize / 2;
    const p = this._clipPositions, v = this._clipVelocities, l = this._clipLifetimes;
    p[i*3] = (Math.random()-0.5)*h*2; p[i*3+1] = Math.random()*0.5+0.2; p[i*3+2] = (Math.random()-0.5)*h*2;
    v[i*3] = (Math.random()-0.5)*0.02; v[i*3+1] = Math.random()*0.01+0.005; v[i*3+2] = (Math.random()-0.5)*0.02;
    l[i] = Math.random();
  }

  _createWeeds() {
    this.weedGroup = new THREE.Group();
    for (let i = 0; i < 30; i++) {
      const h = this.config.fieldSize / 2;
      const x = (Math.random()-0.5)*h*1.5, z = (Math.random()-0.5)*h*1.5;
      const height = 1.5 + Math.random()*2;
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.008, 0.015, height, 3, 4),
        new THREE.MeshStandardMaterial({ color: 0x3a5520 })
      );
      stem.position.set(x, height/2, z);
      stem.rotation.x = (Math.random()-0.5)*0.3;
      stem.rotation.z = (Math.random()-0.5)*0.3;
      const puff = new THREE.Mesh(
        new THREE.SphereGeometry(0.08+Math.random()*0.06, 6, 6),
        new THREE.MeshStandardMaterial({ color: Math.random()>0.5 ? 0xf5f0d0 : 0xffdd44 })
      );
      puff.position.set(x, height, z);
      this.weedGroup.add(stem, puff);
    }
    this.scene.add(this.weedGroup);
  }

  _onResize() {
    const rect = this.container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    this.camera.aspect = rect.width / rect.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(rect.width, rect.height);
  }

  /** Set the mowing progress. 0 = overgrown, 1 = perfectly cut. */
  setProgress(value) {
    this.targetProgress = Math.max(0, Math.min(1, value));
  }

  /** Get current smoothed progress */
  getProgress() {
    return this.progress;
  }

  resume() {
    if (this.isRunning) return;
    this.isRunning = true;
    this._animate();
  }

  pause() {
    this.isRunning = false;
  }

  _animate() {
    if (!this.isRunning) return;
    requestAnimationFrame(() => this._animate());

    const elapsed = this.clock.getElapsedTime();

    // Smooth progress
    this.progress += (this.targetProgress - this.progress) * this.config.smoothing;

    // Grass
    this.grassMat.uniforms.uTime.value = elapsed;
    this.grassMat.uniforms.uProgress.value = this.progress;
    this.grassMat.uniforms.uWindStrength.value = THREE.MathUtils.lerp(0.15, 0.03, this.progress);

    // Sky
    this.skyMat.uniforms.uProgress.value = this.progress;

    // Ground
    this.groundMat.color.lerpColors(new THREE.Color(0x1a2e10), new THREE.Color(0x1e3a15), this.progress);

    // Fog
    this.scene.fog.density = THREE.MathUtils.lerp(0.018, 0.008, this.progress);

    // Sun
    this.sunLight.intensity = THREE.MathUtils.lerp(1.5, 2.5, this.progress);

    // Weeds
    if (this.weedGroup) {
      const s = Math.max(0, 1 - this.progress * 2.5);
      this.weedGroup.children.forEach(c => c.scale.setScalar(s));
    }

    // Clippings
    if (this._clipMat) {
      const activity = Math.sin(this.progress * Math.PI);
      this._clipMat.opacity = activity * 0.6;
      if (activity > 0.05) {
        const p = this._clipPositions, v = this._clipVelocities, l = this._clipLifetimes;
        for (let i = 0; i < this._clipCount; i++) {
          l[i] -= 0.005;
          if (l[i] <= 0) this._resetClip(i);
          p[i*3] += v[i*3]; p[i*3+1] += v[i*3+1] - 0.001; p[i*3+2] += v[i*3+2];
          p[i*3] += Math.sin(elapsed + i) * 0.001;
        }
        this._clipGeo.attributes.position.needsUpdate = true;
      }
    }

    // Camera drift
    this.camera.position.x = Math.sin(elapsed * 0.1) * 0.3;
    this.camera.position.y = THREE.MathUtils.lerp(this.config.cameraHeight, this.config.cameraHeight - 1.2, this.progress);
    this.camera.lookAt(0, THREE.MathUtils.lerp(1.0, 0.2, this.progress), 0);

    this.renderer.render(this.scene, this.camera);
  }

  /** Cleanup all Three.js resources */
  dispose() {
    this.pause();
    if (this._resizeObserver) this._resizeObserver.disconnect();
    this.renderer.dispose();
    this.scene.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
        else obj.material.dispose();
      }
    });
    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  }
}
