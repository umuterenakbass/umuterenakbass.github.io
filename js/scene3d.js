/* Three.js background: particle field + wireframe shapes.
   Reacts to the cursor (parallax + shape attraction) and to scroll
   (rotation/drift) — "3D scrolling". On by default; disable with ?motion=off. */
import * as THREE from 'three';

const reduced = new URLSearchParams(location.search).get('motion') === 'off';
const canvas = document.getElementById('bg3d');

if (canvas && !reduced) {
  canvas.style.display = 'block';
  try { init(); } catch (e) { canvas.style.display = 'none'; }
}

function cssColor(name) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new THREE.Color(v || '#7aa2ff');
}

function init() {
  const isMobile = window.matchMedia('(max-width: 700px)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 60);
  camera.position.z = 8;

  // Particle field
  const COUNT = isMobile ? 350 : 900;
  const positions = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const r = 6 + Math.random() * 10;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi) - 4;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.05, transparent: true, opacity: 0.8,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Hero wireframe: torus knot (right side, where the terminal card sits)
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.15, 0.36, 130, 18),
    new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.35 })
  );
  const knotHome = { x: isMobile ? 0 : 3.2, y: 0.4 };
  knot.position.set(knotHome.x, knotHome.y, -1);
  scene.add(knot);

  // Secondary shape: icosahedron drifting on the left
  const ico = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.8, 1),
    new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.28 })
  );
  const icoHome = { x: isMobile ? -1.6 : -3.6, y: -1.6 };
  ico.position.set(icoHome.x, icoHome.y, -2);
  scene.add(ico);

  function applyTheme() {
    const light = document.documentElement.classList.contains('light');
    pMat.color = cssColor('--accent');
    pMat.opacity = light ? 0.5 : 0.8;
    knot.material.color = cssColor('--accent-2');
    knot.material.opacity = light ? 0.22 : 0.35;
    ico.material.color = cssColor('--accent-3');
    ico.material.opacity = light ? 0.18 : 0.28;
  }
  applyTheme();
  window.addEventListener('app:themechange', applyTheme);

  // Mouse: parallax + shape attraction + spin boost on fast movement
  let mouseX = 0, mouseY = 0, spinBoost = 0;
  addEventListener('pointermove', (e) => {
    const nx = (e.clientX / innerWidth) * 2 - 1;
    const ny = (e.clientY / innerHeight) * 2 - 1;
    spinBoost = Math.min(2.5, spinBoost + Math.abs(nx - mouseX) * 6 + Math.abs(ny - mouseY) * 6);
    mouseX = nx; mouseY = ny;
  }, { passive: true });

  // Scroll progress drives rotation + drift
  let scrollP = 0;
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    scrollP = max > 0 ? scrollY / max : 0;
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });

  let raf = null;
  const clock = new THREE.Clock();
  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    spinBoost *= 0.94; // decay

    particles.rotation.y = t * 0.03 + scrollP * 1.4 + mouseX * 0.25;
    particles.rotation.x = scrollP * 0.5 + mouseY * 0.18;

    knot.rotation.x = t * (0.18 + spinBoost * 0.25) + scrollP * Math.PI * 2;
    knot.rotation.y = t * (0.12 + spinBoost * 0.2) + scrollP * Math.PI;
    // Knot leans toward the cursor
    knot.position.x += (knotHome.x + mouseX * 0.9 - knot.position.x) * 0.05;
    knot.position.y += (knotHome.y - scrollP * 5 - mouseY * 0.6 - knot.position.y) * 0.05;

    ico.rotation.x = t * 0.22;
    ico.rotation.y = t * 0.3 - scrollP * Math.PI;
    ico.position.x += (icoHome.x - mouseX * 0.7 - ico.position.x) * 0.04;
    ico.position.y += (icoHome.y + scrollP * 6 + mouseY * 0.5 - ico.position.y) * 0.04;

    camera.position.x += (mouseX * 0.7 - camera.position.x) * 0.04;
    camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, -1);

    renderer.render(scene, camera);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(raf); raf = null; }
    else if (!raf) { clock.getDelta(); animate(); }
  });
  animate();
}
