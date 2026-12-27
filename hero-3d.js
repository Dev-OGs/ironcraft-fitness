/**
 * IronCraft Fitness — Procedural 3D Olympic Dumbbell / Barbell
 * Follows low-key dark studio lighting, custom reflection panels,
 * knurled steel bump/roughness maps, bevelled bumper plates,
 * and scroll-linked signature exit transition.
 */
export async function startHero3D(THREE, RoomEnvironment, heroEl, canvasEl) {
  const isMobile = () => window.innerWidth <= 860;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (isMobile() || reducedMotion.matches || !heroEl || !canvasEl) {
    throw new Error('3D skipped on narrow viewport or reduced motion');
  }

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    canvas: canvasEl,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  // Scene & Camera
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.1, 40);
  camera.position.set(0, 0.35, 8.6);

  // Custom Low-Key Dark Studio Environment Panels (keeps obsidian mood rich)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x07090c);

  const makePanel = (color, intensity, w, h, pos, rot) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.rotation.set(rot[0], rot[1], rot[2]);
    envScene.add(mesh);
  };

  // Overhead warm tungsten strip (echoing the real gym ceiling lights)
  makePanel(0xfff4df, 3.8, 12, 1.4, [0, 6.2, 1.2], [Math.PI / 2, 0, -0.25]);
  // Cool architectural window fill from left-front
  makePanel(0xc8d8f0, 1.6, 5, 7, [-7, 1.2, 4.5], [0, Math.PI / 3, 0]);
  // Crisp back-right rim highlight
  makePanel(0xeef3ff, 2.4, 8, 2.2, [5.5, 2.5, -5.5], [0, -Math.PI / 1.35, 0]);
  // Subtle brand micro-rim (electric lime accent kiss on bevelled iron edges)
  makePanel(0xc8f528, 1.85, 6, 0.55, [4.8, -3.4, 3.2], [-Math.PI / 3.2, -0.5, 0]);

  const envRT = pmrem.fromScene(envScene, 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.58;
  pmrem.dispose();

  // Direct studio lighting (key + rim + subtle ground bounce)
  const keyLight = new THREE.DirectionalLight(0xfff3de, 2.5);
  keyLight.position.set(4.5, 6.0, 5.2);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xc8f528, 0.9);
  rimLight.position.set(5.5, -2.5, -3.2);
  scene.add(rimLight);

  const coolFill = new THREE.DirectionalLight(0x9fb8e8, 0.85);
  coolFill.position.set(-5.0, 2.5, 3.5);
  scene.add(coolFill);

  // Procedural Knurled Steel Canvas Texture
  function createKnurlTextures() {
    const size = 256;
    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const ctx = bumpCanvas.getContext('2d');

    ctx.fillStyle = '#404040';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = '#e8e8e8';
    ctx.lineWidth = 2.4;
    const step = 10;
    for (let i = -size; i < size * 2; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(i, size);
      ctx.lineTo(i + size, 0);
      ctx.stroke();
    }

    const bumpTex = new THREE.CanvasTexture(bumpCanvas);
    bumpTex.wrapS = THREE.RepeatWrapping;
    bumpTex.wrapT = THREE.RepeatWrapping;
    bumpTex.repeat.set(3, 5);
    return bumpTex;
  }

  // Procedural subtle brushed rubber micro-grain for cast-iron plates
  function createRubberRoughnessTexture() {
    const size = 128;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#b8b8b8';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 4000; i++) {
      const v = 145 + Math.floor(Math.random() * 85);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  const knurlBump = createKnurlTextures();
  const rubberRough = createRubberRoughnessTexture();

  // Materials with realistic roughness variation
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xbcc4d0,
    metalness: 0.94,
    roughness: 0.24,
  });

  const knurlMat = new THREE.MeshStandardMaterial({
    color: 0x9aa3b2,
    metalness: 0.92,
    roughness: 0.42,
    bumpMap: knurlBump,
    bumpScale: 0.04,
  });

  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x1a1e24,
    metalness: 0.45,
    roughness: 0.68,
    roughnessMap: rubberRough,
  });

  const ironRimMat = new THREE.MeshStandardMaterial({
    color: 0x262c36,
    metalness: 0.72,
    roughness: 0.34,
  });

  const collarMat = new THREE.MeshStandardMaterial({
    color: 0x3a4250,
    metalness: 0.9,
    roughness: 0.26,
  });

  const limeBandMat = new THREE.MeshStandardMaterial({
    color: 0xc8f528,
    metalness: 0.15,
    roughness: 0.35,
    emissive: 0xc8f528,
    emissiveIntensity: 0.22,
  });

  // Helper: Bevelled Bumper Plate using LatheGeometry (every edge catches light!)
  function createBevelledPlate(outerR, innerR, width, bevel, mat) {
    const hw = width / 2;
    const pts = [
      new THREE.Vector2(innerR, -hw),
      new THREE.Vector2(outerR - bevel, -hw),
      new THREE.Vector2(outerR, -hw + bevel),
      new THREE.Vector2(outerR, hw - bevel),
      new THREE.Vector2(outerR - bevel, hw),
      new THREE.Vector2(innerR, hw),
      new THREE.Vector2(innerR, -hw),
    ];
    const geo = new THREE.LatheGeometry(pts, 64);
    geo.rotateZ(Math.PI / 2); // Align axis along X
    return new THREE.Mesh(geo, mat);
  }

  // Assemble Hero Heavy Olympic Dumbbell / Mini-Barbell
  const barbellRoot = new THREE.Group();
  const barbellSpin = new THREE.Group();
  barbellRoot.add(barbellSpin);

  // Center knurled shaft (axis along X)
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 2.35, 36), knurlMat);
  shaft.rotation.z = Math.PI / 2;
  barbellSpin.add(shaft);

  // Smooth machined grip transition sleeves
  [-1, 1].forEach((dir) => {
    const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 36), chromeMat);
    shoulder.rotation.z = Math.PI / 2;
    shoulder.position.x = dir * 1.18;
    barbellSpin.add(shoulder);

    // Outer loading sleeve
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 1.38, 36), chromeMat);
    sleeve.rotation.z = Math.PI / 2;
    sleeve.position.x = dir * 1.92;
    barbellSpin.add(sleeve);

    // Inner massive 20kg calibrated bumper plate
    const plate1 = createBevelledPlate(1.32, 0.2, 0.34, 0.055, ironMat);
    plate1.position.x = dir * 1.46;
    barbellSpin.add(plate1);

    // Recessed brushed metal hub ring
    const hub1 = createBevelledPlate(0.62, 0.19, 0.365, 0.025, ironRimMat);
    hub1.position.x = dir * 1.46;
    barbellSpin.add(hub1);

    // Signature thin #C8F528 calibration band on outer edge of inner plate
    const band = createBevelledPlate(1.328, 1.24, 0.05, 0.008, limeBandMat);
    band.position.x = dir * 1.46;
    barbellSpin.add(band);

    // Second heavy 15kg plate
    const plate2 = createBevelledPlate(1.12, 0.2, 0.28, 0.05, ironMat);
    plate2.position.x = dir * 1.84;
    barbellSpin.add(plate2);

    const hub2 = createBevelledPlate(0.5, 0.19, 0.305, 0.022, ironRimMat);
    hub2.position.x = dir * 1.84;
    barbellSpin.add(hub2);

    // Outer 10kg change plate
    const plate3 = createBevelledPlate(0.86, 0.2, 0.22, 0.04, ironRimMat);
    plate3.position.x = dir * 2.15;
    barbellSpin.add(plate3);

    // Precision machined locking collar + hex cap
    const collar = createBevelledPlate(0.32, 0.18, 0.19, 0.025, collarMat);
    collar.position.x = dir * 2.4;
    barbellSpin.add(collar);

    const endCap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.08, 6), chromeMat);
    endCap.rotation.z = Math.PI / 2;
    endCap.position.x = dir * 2.58;
    barbellSpin.add(endCap);
  });

  // Base resting composition: sculpted diagonal on the RIGHT side leaving left text wide open
  barbellRoot.position.set(1.75, 0.08, 0.0);
  barbellRoot.rotation.set(0.34, -0.58, -0.44);
  scene.add(barbellRoot);

  // Subtle floating dust-mote weight atmosphere (just 32 tiny faint dots for depth)
  const moteGeo = new THREE.BufferGeometry();
  const moteCount = 28;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = 0.3 + Math.random() * 4.5;
    motePos[i * 3 + 1] = (Math.random() - 0.5) * 4.2;
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
  }
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    color: 0xe6edf7,
    size: 0.028,
    transparent: true,
    opacity: 0.25,
    depthWrite: false,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  // Sizing
  function resize() {
    const rect = heroEl.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    camera.aspect = w / h;
    // Shift base X gently on narrower laptops so subject stays right of headline
    const desktopRatio = Math.min(1, Math.max(0, (w - 900) / 540));
    barbellRoot.userData.baseX = 1.15 + desktopRatio * 0.8;
    barbellRoot.userData.baseScale = 0.78 + desktopRatio * 0.2;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();

  // Pointer parallax + scroll-linked signature exit transition
  let pointerX = 0;
  let pointerY = 0;
  let smoothPX = 0;
  let smoothPY = 0;
  let scrollProgress = 0;
  let smoothScroll = 0;
  let visible = true;
  let rafId = null;
  let lastTime = performance.now();

  const onPointerMove = (e) => {
    const rect = heroEl.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('resize', resize, { passive: true });

  function updateTargetScroll() {
    const rect = heroEl.getBoundingClientRect();
    scrollProgress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height * 0.92)));
  }
  window.addEventListener('scroll', updateTargetScroll, { passive: true });
  updateTargetScroll();

  // Mark hero as 3D enhanced once first frame renders
  heroEl.classList.add('has-3d');

  function animate(now) {
    if (!visible) {
      rafId = null;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    const ease = 1 - Math.exp(-7 * dt);
    smoothPX += (pointerX - smoothPX) * ease;
    smoothPY += (pointerY - smoothPY) * ease;
    smoothScroll += (scrollProgress - smoothScroll) * ease;

    // Gentle living float (subtle, heavy metallic feel)
    const t = now * 0.00065;
    const floatY = Math.sin(t) * 0.09;

    // Signature Scroll Move: scale down, rotate dramatically, recede backward into obsidian
    const s = smoothScroll;
    const baseScale = barbellRoot.userData.baseScale || 0.95;
    const scaleVal = baseScale * (1 - s * 0.58);
    barbellRoot.scale.setScalar(Math.max(0.25, scaleVal));

    barbellRoot.position.x = (barbellRoot.userData.baseX || 1.75) + smoothPX * 0.16 + s * 0.45;
    barbellRoot.position.y = 0.08 + floatY - smoothPY * 0.1 - s * 0.72;
    barbellRoot.position.z = -s * 2.85;

    barbellRoot.rotation.x = 0.34 + smoothPY * 0.12 + s * 1.15;
    barbellRoot.rotation.y = -0.58 + smoothPX * 0.18 + s * 0.95;
    barbellRoot.rotation.z = -0.44 + Math.sin(t * 0.55) * 0.03 - s * 0.85;

    // Subtle slow axial spin of the plates on the sleeve
    barbellSpin.rotation.x = t * 0.25 + s * 2.4;

    motes.rotation.y = t * 0.08 + s * 0.3;
    moteMat.opacity = Math.max(0, 0.25 * (1 - s * 1.25));

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  }

  // Stop rendering completely when Hero scrolls off-screen
  const watcher = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting && !isMobile();
      if (visible && rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    },
    { threshold: 0 }
  );
  watcher.observe(heroEl);

  // Clean up on page exit
  window.addEventListener(
    'pagehide',
    () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      watcher.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', updateTargetScroll);
      knurlBump.dispose();
      rubberRough.dispose();
      envRT.dispose();
      renderer.dispose();
    },
    { once: true }
  );

  // Kick off immediately
  lastTime = performance.now();
  rafId = requestAnimationFrame(animate);
}
