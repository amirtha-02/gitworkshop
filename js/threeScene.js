/* ==========================================================================
   NeoVerse UI Lab - Interactive Three.js 3D Showcase
   ========================================================================== */

let scene, camera, renderer, currentMesh, controls;

function initThreeScene() {
  const container = document.getElementById('three-canvas-container');
  if (!container) return;

  // Scene & Camera
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 4.5;

  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Orbit Controls
  if (typeof THREE.OrbitControls !== 'undefined') {
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 2.0;
  }

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0x00f0ff, 2.5, 100);
  pointLight1.position.set(5, 5, 5);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0x7000ff, 2.5, 100);
  pointLight2.position.set(-5, -5, -5);
  scene.add(pointLight2);

  // Initial Mesh: Torus Knot
  load3DShape('torus');

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);

    if (currentMesh) {
      currentMesh.rotation.x += 0.003;
      currentMesh.rotation.y += 0.006;
    }

    if (controls) controls.update();

    renderer.render(scene, camera);
  }

  animate();

  // Responsive Resize
  window.addEventListener('resize', () => {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
}

// Function to switch 3D Geometry dynamically
function load3DShape(shapeType) {
  if (!scene) return;
  if (currentMesh) scene.remove(currentMesh);

  let geometry, material;

  const wireframeMat = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    wireframe: true,
    roughness: 0.2,
    metalness: 0.8
  });

  const shinyMat = new THREE.MeshStandardMaterial({
    color: 0x7000ff,
    roughness: 0.1,
    metalness: 0.9
  });

  switch (shapeType) {
    case 'cube':
      geometry = new THREE.BoxGeometry(1.8, 1.8, 1.8);
      material = wireframeMat;
      break;

    case 'planet':
      const sphereGeo = new THREE.SphereGeometry(1.2, 32, 32);
      const ringGeo = new THREE.RingGeometry(1.6, 2.3, 32);
      
      const group = new THREE.Group();
      const sphereMesh = new THREE.Mesh(sphereGeo, shinyMat);
      const ringMesh = new THREE.Mesh(ringGeo, wireframeMat);
      ringMesh.rotation.x = Math.PI / 2.5;

      group.add(sphereMesh);
      group.add(ringMesh);
      currentMesh = group;
      scene.add(currentMesh);
      return;

    case 'crystal':
      geometry = new THREE.IcosahedronGeometry(1.5, 0);
      material = shinyMat;
      break;

    case 'globe':
      geometry = new THREE.SphereGeometry(1.6, 24, 24);
      material = wireframeMat;
      break;

    case 'torus':
    default:
      geometry = new THREE.TorusKnotGeometry(1.1, 0.35, 100, 16);
      material = wireframeMat;
      break;
  }

  currentMesh = new THREE.Mesh(geometry, material);
  scene.add(currentMesh);
}
