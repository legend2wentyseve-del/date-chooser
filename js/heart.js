(function () {
  function boot() {
    const container = document.getElementById("heart-3d");
    if (!container || typeof THREE === "undefined") return;

    try {
      initHeart(container);
    } catch (err) {
      console.error("Heart init failed:", err);
      window.__heartErr = String(err && err.message ? err.message : err);
    }
  }

  function initHeart(container) {
    if (container.dataset.heartReady) return;
    container.dataset.heartReady = "1";

    const sceneWrapper = container.closest(".heart-scene");

    const scene = new THREE.Scene();
  const size = 140;
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
  camera.position.set(0, 0, 3.8);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(size, size);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xe5dcff, 0.9));

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
  keyLight.position.set(2.5, 3, 4);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xab97ec, 0.6);
  fillLight.position.set(-3, 0.5, 2);
  scene.add(fillLight);

  const rimLight = new THREE.PointLight(0xeeeafe, 0.76);
  rimLight.position.set(0, -1.5, 3);
  scene.add(rimLight);

  const heartMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x9176e2,
    emissive: 0x45238d,
    emissiveIntensity: 0.14,
    metalness: 0.05,
    roughness: 0.32,
    clearcoat: 0.75,
    clearcoatRoughness: 0.2,
  });

  function createVolumetricHeart(material) {
    const heartShape = buildHeartShape();
    const geometry = new THREE.ExtrudeGeometry(heartShape, {
      depth: 3.2,
      steps: 6,
      curveSegments: 120,
      bevelEnabled: true,
      bevelSegments: 22,
      bevelThickness: 0.62,
      bevelSize: 0.46,
      bevelOffset: 0,
    });

    geometry.center();
    geometry.scale(0.066, 0.066, 0.14);
    geometry.computeVertexNormals();

    const mesh = new THREE.Mesh(geometry, material);
    const group = new THREE.Group();
    group.add(mesh);
    return group;
  }

  function buildHeartShape() {
    const points = [];
    const totalPoints = 220;
    for (let i = 0; i <= totalPoints; i++) {
      const t = (i / totalPoints) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);
      points.push(new THREE.Vector2(x, y));
    }
    return new THREE.Shape(points);
  }

  const heartGroup = createVolumetricHeart(heartMaterial);
  heartGroup.position.z = 0;
  scene.add(heartGroup);
  renderer.render(scene, camera);

  let rotateX = 0.04;
  let rotateY = 0.14;
  let dragging = false;
  let pointerId = null;
  let lastX = 0;
  let lastY = 0;
  let moved = false;
  let idle = true;
  let idleTimer = null;
  let popStart = 0;
  const popDuration = 550;

  function popHeart() {
    popStart = performance.now();
  }

  function getPopScale(now) {
    if (!popStart) return 1;
    const elapsed = now - popStart;
    if (elapsed >= popDuration) {
      popStart = 0;
      return 1;
    }
    const p = elapsed / popDuration;
    const keys = [
      [0, 1],
      [0.25, 1.38],
      [0.45, 0.9],
      [0.65, 1.12],
      [0.85, 0.97],
      [1, 1],
    ];
    for (let i = 0; i < keys.length - 1; i++) {
      if (p >= keys[i][0] && p <= keys[i + 1][0]) {
        const t = (p - keys[i][0]) / (keys[i + 1][0] - keys[i][0]);
        return keys[i][1] + (keys[i + 1][1] - keys[i][1]) * t;
      }
    }
    return 1;
  }

  function animate(now) {
    requestAnimationFrame(animate);
    try {
      const t = now * 0.001;

      let floatY = 0;
      let idleRot = 0;
      if (idle && !dragging) {
        floatY = Math.sin(t * 1.4) * 0.07;
        idleRot = Math.sin(t * 0.75) * 0.1;
      }

      const baseScale = 0.86;
      const scale = getPopScale(now);
      heartGroup.rotation.x = rotateX;
      heartGroup.rotation.y = rotateY + idleRot;
      heartGroup.position.y = floatY;
      heartGroup.scale.setScalar(baseScale * scale);

      renderer.render(scene, camera);
    } catch (err) {
      window.__heartAnimErr = String(err && err.message ? err.message : err);
    }
  }
  requestAnimationFrame(animate);

  function resize() {
    const w = container.clientWidth || size;
    const h = container.clientHeight || size;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  resize();
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(resize).observe(container);
  } else {
    window.addEventListener("resize", resize);
  }

  container.addEventListener("pointerdown", onPointerDown);
  container.addEventListener("pointermove", onPointerMove);
  container.addEventListener("pointerup", onPointerUp);
  container.addEventListener("pointercancel", onPointerUp);
  container.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      popHeart();
    }
  });

  function onPointerDown(e) {
    dragging = true;
    moved = false;
    idle = false;
    pointerId = e.pointerId;
    lastX = e.clientX;
    lastY = e.clientY;
    container.setPointerCapture(e.pointerId);
    container.classList.add("heart-3d--dragging");
    stopIdle();
  }

  function onPointerMove(e) {
    if (!dragging || e.pointerId !== pointerId) return;

    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;

    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;

    rotateY += dx * 0.012;
    rotateX -= dy * 0.012;
    rotateX = Math.max(-1.05, Math.min(1.05, rotateX));

    lastX = e.clientX;
    lastY = e.clientY;
  }

  function onPointerUp(e) {
    if (!dragging || e.pointerId !== pointerId) return;

    dragging = false;
    pointerId = null;
    container.classList.remove("heart-3d--dragging");

    try {
      container.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }

    if (!moved) popHeart();
    scheduleIdle();
  }

  function scheduleIdle() {
    stopIdle();
    idleTimer = setTimeout(() => {
      idle = true;
      sceneWrapper?.classList.add("heart-scene--idle");
    }, 2500);
  }

  function stopIdle() {
    idle = false;
    clearTimeout(idleTimer);
    sceneWrapper?.classList.remove("heart-scene--idle");
  }

  scheduleIdle();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
