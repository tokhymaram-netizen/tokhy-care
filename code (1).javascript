// Initialize Three.js scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / 400, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, 400);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('3d-container').appendChild(renderer.domElement);

// Add ambient and directional lighting for a "fresh" glow
const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 5, 5);
directionalLight.castShadow = true;
scene.add(directionalLight);

// Create a 3D cylinder (representing a skincare bottle)
const geometry = new THREE.CylinderGeometry(0.5, 0.5, 2, 32);
const textureLoader = new THREE.TextureLoader();
// Placeholder texture (replace with your own 'tokhy-care-label.png' for branding)
const labelTexture = textureLoader.load('https://via.placeholder.com/512x256/00acc1/ffffff?text=Tokhy+Care+Serum'); // Sample label
const material = new THREE.MeshLambertMaterial({ 
    map: labelTexture, 
    transparent: true, 
    opacity: 0.9 
});
const bottle = new THREE.Mesh(geometry, material);
bottle.castShadow = true;
scene.add(bottle);

// Add a cap on top
const capGeometry = new THREE.CylinderGeometry(0.6, 0.6, 0.3, 32);
const capMaterial = new THREE.MeshLambertMaterial({ color: 0x333333 });
const cap = new THREE.Mesh(capGeometry, capMaterial);
cap.position.y = 1.15;
cap.castShadow = true;
bottle.add(cap);

// Add particle system for "hydration glow"
const particleGeometry = new THREE.BufferGeometry();
const particleCount = 100;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 4;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
}
particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particleMaterial = new THREE.PointsMaterial({ color: 0x00ff88, size: 0.05 });
const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

// Position camera
camera.position.z = 5;

// Mouse controls
let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    bottle.rotation.y += (mouseX * 0.01 - bottle.rotation.y) * 0.1;
    bottle.rotation.x += (mouseY * 0.01 - bottle.rotation.x) * 0.1;
    particles.rotation.y += 0.005;
    renderer.render(scene, camera);
}
animate();

// Handle resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / 400;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, 400);
});
