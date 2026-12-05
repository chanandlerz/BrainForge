// ==========================================================
// BIT-BOT 3D • Interactive Three.js Cyber Pet Hero
// ==========================================================

class CyberPet3D {
  constructor() {
    this.container = null;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.petGroup = null;
    this.headGroup = null;
    this.leftEye = null;
    this.rightEye = null;
    this.coreMesh = null;
    this.orbitRing = null;
    this.holoRing = null;
    this.leftEar = null;
    this.rightEar = null;
    this.leftWing = null;
    this.rightWing = null;
    this.pointLight = null;

    this.state = "idle"; // idle | happy | overdrive | sad | victory
    this.stateTimer = 0;
    this.streak = 0;
    this.baseColor = 0x00f5d4;
    this.armorMat = null;
    this.trimMat = null;
    this.pointerX = 0;
    this.pointerY = 0;
    this.clickSpin = 0;
    this.clock = new THREE.Clock();

    this.init();
  }

  init() {
    if (typeof THREE === "undefined") return;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    this.camera.position.set(0, 0.55, 4.3);
    this.camera.lookAt(0, 0.25, 0);

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputEncoding = THREE.sRGBEncoding;

    // Lighting
    const ambient = new THREE.AmbientLight(0xb8d4ff, 0.85);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.3);
    keyLight.position.set(3, 5, 4);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x00f5d4, 1.1);
    rimLight.position.set(-4, 2, -3);
    this.scene.add(rimLight);

    this.pointLight = new THREE.PointLight(0x00f5d4, 1.5, 6);
    this.pointLight.position.set(0, 0.4, 1.4);
    this.scene.add(this.pointLight);

    this.buildPet();

    // Pointer tracking
    window.addEventListener("pointermove", (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      this.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      this.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
    });

    this.renderer.domElement.addEventListener("click", () => {
      this.clickSpin = Math.PI * 2;
      if (typeof sfxPowerup === "function") sfxPowerup();
    });

    window.addEventListener("resize", () => this.resize());
    this.animate();
  }

  buildPet() {
    this.petGroup = new THREE.Group();
    this.scene.add(this.petGroup);

    this.armorMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.65,
      roughness: 0.28
    });
    const armorMat = this.armorMat;

    this.trimMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.75,
      roughness: 0.22
    });
    const trimMat = this.trimMat;

    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x050811,
      metalness: 0.9,
      roughness: 0.1
    });

    this.glowMat = new THREE.MeshBasicMaterial({ color: 0x00f5d4 });
    this.coreMat = new THREE.MeshStandardMaterial({
      color: 0x00f5d4,
      emissive: 0x00f5d4,
      emissiveIntensity: 0.85,
      metalness: 0.2,
      roughness: 0.2
    });

    // Torso (sleek octogonal-ish mech body)
    const torsoGeo = new THREE.CylinderGeometry(0.46, 0.34, 0.78, 8);
    const torso = new THREE.Mesh(torsoGeo, armorMat);
    torso.position.y = -0.15;
    this.petGroup.add(torso);

    // Chest Energy Core
    const coreGeo = new THREE.OctahedronGeometry(0.18, 0);
    this.coreMesh = new THREE.Mesh(coreGeo, this.coreMat);
    this.coreMesh.position.set(0, -0.1, 0.42);
    this.petGroup.add(this.coreMesh);

    // Shoulder / Hover Wings
    const wingGeo = new THREE.BoxGeometry(0.16, 0.48, 0.32);
    this.leftWing = new THREE.Mesh(wingGeo, trimMat);
    this.leftWing.position.set(-0.62, -0.1, 0);
    this.leftWing.rotation.z = 0.22;
    this.petGroup.add(this.leftWing);

    this.rightWing = new THREE.Mesh(wingGeo, trimMat);
    this.rightWing.position.set(0.62, -0.1, 0);
    this.rightWing.rotation.z = -0.22;
    this.petGroup.add(this.rightWing);

    // Head Group
    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 0.58, 0);
    this.petGroup.add(this.headGroup);

    const headGeo = new THREE.BoxGeometry(0.92, 0.68, 0.78);
    const head = new THREE.Mesh(headGeo, armorMat);
    this.headGroup.add(head);

    // Visor Plate
    const visorGeo = new THREE.BoxGeometry(0.78, 0.36, 0.08);
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 0.02, 0.38);
    this.headGroup.add(visor);

    // Glowing Eyes
    const eyeGeo = new THREE.BoxGeometry(0.18, 0.12, 0.04);
    this.leftEye = new THREE.Mesh(eyeGeo, this.glowMat);
    this.leftEye.position.set(-0.18, 0.03, 0.42);
    this.headGroup.add(this.leftEye);

    this.rightEye = new THREE.Mesh(eyeGeo, this.glowMat);
    this.rightEye.position.set(0.18, 0.03, 0.42);
    this.headGroup.add(this.rightEye);

    // Cyber Ears / Antennas
    const earGeo = new THREE.ConeGeometry(0.13, 0.38, 4);
    this.leftEar = new THREE.Mesh(earGeo, trimMat);
    this.leftEar.position.set(-0.34, 0.48, 0);
    this.leftEar.rotation.z = 0.28;
    this.headGroup.add(this.leftEar);

    this.rightEar = new THREE.Mesh(earGeo, trimMat);
    this.rightEar.position.set(0.34, 0.48, 0);
    this.rightEar.rotation.z = -0.28;
    this.headGroup.add(this.rightEar);

    // Orbiting Data Ring (visible & faster on streaks)
    const orbitGeo = new THREE.TorusGeometry(0.98, 0.028, 8, 48);
    this.orbitRing = new THREE.Mesh(orbitGeo, this.glowMat);
    this.orbitRing.rotation.x = Math.PI / 2.3;
    this.orbitRing.position.y = 0.05;
    this.petGroup.add(this.orbitRing);

    // Ground Holo Ring
    const holoGeo = new THREE.RingGeometry(0.65, 0.74, 32);
    const holoMat = new THREE.MeshBasicMaterial({
      color: 0x00f5d4,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45
    });
    this.holoRing = new THREE.Mesh(holoGeo, holoMat);
    this.holoRing.rotation.x = -Math.PI / 2;
    this.holoRing.position.y = -0.95;
    this.scene.add(this.holoRing);
  }

  mount(containerEl) {
    if (!containerEl || !this.renderer) return;
    this.container = containerEl;
    this.container.innerHTML = "";
    this.container.appendChild(this.renderer.domElement);
    this.resize();
  }

  resize() {
    if (!this.container || !this.renderer) return;
    const w = this.container.clientWidth || 220;
    const h = this.container.clientHeight || 220;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  setPetProfile(profile) {
    if (!profile) return;
    this.baseColor = profile.hexColor || 0x00f5d4;
    if (this.armorMat && profile.armorHex) {
      this.armorMat.color.setHex(profile.armorHex);
    }
    if (this.trimMat && profile.trimHex) {
      this.trimMat.color.setHex(profile.trimHex);
    }
    if (this.leftEar && this.rightEar) {
      const earY = profile.earScaleY || 1;
      const earX = profile.earScaleX || 1;
      this.leftEar.scale.set(earX, earY, earX);
      this.rightEar.scale.set(earX, earY, earX);
    }
    if (this.leftWing && this.rightWing) {
      const wingS = profile.wingScale || 1;
      this.leftWing.scale.set(wingS, wingS, wingS);
      this.rightWing.scale.set(wingS, wingS, wingS);
    }
    if (this.state === "idle") {
      this.setColorTheme(this.baseColor);
    }
  }

  setColorTheme(hexColor) {
    if (!this.glowMat || !this.coreMat) return;
    this.glowMat.color.setHex(hexColor);
    this.coreMat.color.setHex(hexColor);
    this.coreMat.emissive.setHex(hexColor);
    this.holoRing.material.color.setHex(hexColor);
    this.pointLight.color.setHex(hexColor);
  }

  triggerState(newState, streak = 0) {
    this.state = newState;
    this.streak = streak;
    this.stateTimer = newState === "victory" ? 999 : 1.4;

    if (newState === "sad") {
      this.setColorTheme(0xff3366);
    } else if (streak >= 3 || newState === "overdrive") {
      this.setColorTheme(0xffb703);
    } else if (newState === "happy" || newState === "victory") {
      this.setColorTheme(0x22c55e);
    } else {
      this.setColorTheme(this.baseColor || 0x00f5d4);
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    if (!this.renderer || !this.petGroup) return;

    const dt = this.clock.getDelta();
    const t = this.clock.elapsedTime;

    if (this.stateTimer > 0 && this.state !== "victory") {
      this.stateTimer -= dt;
      if (this.stateTimer <= 0) {
        this.state = this.streak >= 3 ? "overdrive" : "idle";
        this.setColorTheme(this.streak >= 3 ? 0xffb703 : (this.baseColor || 0x00f5d4));
      }
    }

    // Hover & Breathing
    const hoverSpeed = this.streak >= 3 ? 4.2 : 2.2;
    const hoverAmp = this.streak >= 3 ? 0.14 : 0.08;
    let yPos = Math.sin(t * hoverSpeed) * hoverAmp;

    // State-specific animations
    if (this.state === "happy") {
      yPos += Math.abs(Math.sin(t * 9)) * 0.28;
      this.petGroup.rotation.y += dt * 7;
    } else if (this.state === "victory") {
      yPos += Math.abs(Math.sin(t * 6)) * 0.25;
      this.petGroup.rotation.y += dt * 3.5;
    } else if (this.state === "sad") {
      this.petGroup.rotation.z = Math.sin(t * 28) * 0.12;
      this.petGroup.rotation.y = THREE.MathUtils.lerp(this.petGroup.rotation.y, 0, dt * 6);
    } else {
      this.petGroup.rotation.z = THREE.MathUtils.lerp(this.petGroup.rotation.z, 0, dt * 6);
      if (this.clickSpin > 0.01) {
        const step = Math.min(this.clickSpin, dt * 12);
        this.petGroup.rotation.y += step;
        this.clickSpin -= step;
      } else {
        const targetRotY = this.pointerX * 0.45;
        this.petGroup.rotation.y = THREE.MathUtils.lerp(this.petGroup.rotation.y, targetRotY, dt * 5);
      }
    }

    this.petGroup.position.y = yPos;

    // Head look toward pointer
    if (this.headGroup) {
      this.headGroup.rotation.x = THREE.MathUtils.lerp(
        this.headGroup.rotation.x,
        this.pointerY * 0.22,
        dt * 6
      );
      this.headGroup.rotation.y = THREE.MathUtils.lerp(
        this.headGroup.rotation.y,
        this.pointerX * 0.3,
        dt * 6
      );
    }

    // Core & Orbit Ring
    if (this.coreMesh) {
      const coreSpeed = this.streak >= 3 ? 5 : 1.8;
      this.coreMesh.rotation.y += dt * coreSpeed;
      this.coreMesh.rotation.x += dt * (coreSpeed * 0.6);
    }

    if (this.orbitRing) {
      const ringSpeed = this.streak >= 3 ? 4.5 : 1.2;
      this.orbitRing.rotation.z += dt * ringSpeed;
      this.orbitRing.visible = this.streak >= 1 || this.state === "happy" || this.state === "victory" || this.state === "idle";
      const targetScale = this.streak >= 3 ? 1.15 : 0.95;
      this.orbitRing.scale.setScalar(THREE.MathUtils.lerp(this.orbitRing.scale.x, targetScale, dt * 4));
    }

    // Wing flap
    if (this.leftWing && this.rightWing) {
      const flap = Math.sin(t * 4) * 0.08;
      this.leftWing.rotation.z = 0.22 + flap;
      this.rightWing.rotation.z = -0.22 - flap;
    }

    // Holo ring pulse
    if (this.holoRing) {
      const s = 1 + Math.sin(t * 3) * 0.06;
      this.holoRing.scale.set(s, s, 1);
    }

    this.renderer.render(this.scene, this.camera);
  }
}
