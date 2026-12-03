/**
 * TAMIL TRADERS — 3D Hero Scene (Three.js Floating Rice Grains + Interactive 3D Stage)
 * Gracefully degrades to CSS 3D stage if WebGL/Three.js is unavailable or reduced motion is preferred.
 */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

  function initHero3DStage() {
    const heroSection = document.querySelector(".hero");
    const frame = document.getElementById("hero-3d-frame");
    if (!heroSection || !frame || prefersReducedMotion || isTouchDevice) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    function updateFrame() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      frame.style.transform =
        `rotateX(${currentY.toFixed(2)}deg) rotateY(${currentX.toFixed(2)}deg)`;

      if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01) {
        rafId = requestAnimationFrame(updateFrame);
      } else {
        rafId = null;
      }
    }

    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = normX * 11;
      targetY = -normY * 9;
      if (!rafId) rafId = requestAnimationFrame(updateFrame);
    });

    heroSection.addEventListener("mouseleave", () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(updateFrame);
    });
  }

  function initThreeRiceGrains() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas || typeof window.THREE === "undefined") return;

    const THREE = window.THREE;
    const hero = canvas.closest(".hero");
    if (!hero) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch (err) {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      hero.clientWidth / Math.max(hero.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 14);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(hero.clientWidth, hero.clientHeight, false);

    // Lighting: warm champagne gold key light + emerald ambient fill
    const ambient = new THREE.AmbientLight(0xfaf7ef, 0.55);
    scene.add(ambient);

    const goldKeyLight = new THREE.DirectionalLight(0xd6b46a, 1.8);
    goldKeyLight.position.set(8, 10, 8);
    scene.add(goldKeyLight);

    const rimLight = new THREE.PointLight(0xffe6b3, 1.35, 30);
    rimLight.position.set(4, -3, 7);
    scene.add(rimLight);

    const forestFill = new THREE.DirectionalLight(0x1d6042, 0.7);
    forestFill.position.set(-8, -5, 4);
    scene.add(forestFill);

    // Authentic tapered rice grain geometry (delicate slender ovoid)
    const grainGeo = new THREE.SphereGeometry(0.085, 16, 12);
    grainGeo.scale(0.54, 2.25, 0.5);

    const grainMatIvory = new THREE.MeshStandardMaterial({
      color: 0xf7f2e4,
      roughness: 0.36,
      metalness: 0.08,
      transparent: true,
      opacity: 0.68
    });

    const grainMatGold = new THREE.MeshStandardMaterial({
      color: 0xd6b46a,
      roughness: 0.3,
      metalness: 0.24,
      transparent: true,
      opacity: 0.78
    });

    const isMobile = window.innerWidth < 768;
    const grainCount = isMobile ? 22 : 52;
    const grainsGroup = new THREE.Group();
    const grainMeta = [];

    for (let i = 0; i < grainCount; i++) {
      const mat = i % 4 === 0 ? grainMatGold : grainMatIvory;
      const mesh = new THREE.Mesh(grainGeo, mat);

      // Frame the right-hand 3D rice bowl stage cleanly without crossing left typography
      const x = isMobile
        ? (Math.random() - 0.5) * 9
        : 0.6 + Math.random() * 8.2;
      const y = (Math.random() - 0.5) * 9.2;
      const z = (Math.random() - 0.5) * 6.5 - 2.0;

      const scale = 0.5 + Math.random() * 0.65;
      mesh.scale.setScalar(scale);
      mesh.position.set(x, y, z);
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      grainsGroup.add(mesh);
      grainMeta.push({
        mesh,
        baseY: y,
        baseX: x,
        speed: 0.35 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        rotX: (Math.random() - 0.5) * 0.008,
        rotY: (Math.random() - 0.5) * 0.01
      });
    }

    scene.add(grainsGroup);

    let mouseX = 0;
    let mouseY = 0;

    if (!isTouchDevice && !prefersReducedMotion) {
      hero.addEventListener("mousemove", (e) => {
        const rect = hero.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.4;
        mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.9;
      });
    }

    const clock = new THREE.Clock();
    let animationFrameId = null;
    let isVisible = true;

    function animate() {
      if (!isVisible) return;
      const t = clock.getElapsedTime();

      for (let i = 0; i < grainMeta.length; i++) {
        const g = grainMeta[i];
        g.mesh.position.y = g.baseY + Math.sin(t * g.speed + g.phase) * 0.32;
        g.mesh.position.x = g.baseX + Math.cos(t * g.speed * 0.7 + g.phase) * 0.16;
        g.mesh.rotation.x += g.rotX;
        g.mesh.rotation.y += g.rotY;
      }

      grainsGroup.rotation.y += (mouseX * 0.18 - grainsGroup.rotation.y) * 0.04;
      grainsGroup.rotation.x += (-mouseY * 0.14 - grainsGroup.rotation.x) * 0.04;

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(animate);
      }
    }

    // Pause WebGL loop when hero leaves viewport to preserve battery & Core Web Vitals
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible && !prefersReducedMotion) {
              cancelAnimationFrame(animationFrameId);
              animate();
            }
          });
        },
        { threshold: 0.05 }
      );
      obs.observe(hero);
    }

    function handleResize() {
      const w = hero.clientWidth;
      const h = Math.max(hero.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (prefersReducedMotion) renderer.render(scene, camera);
    }

    window.addEventListener("resize", handleResize);
    animate();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHero3DStage();
    initThreeRiceGrains();
  });
})();
