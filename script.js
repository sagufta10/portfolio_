
// Theme toggle
const toggle = document.getElementById('themeToggle');
function setTheme(theme){
  document.body.classList.remove('light','dark');
  document.body.classList.add(theme);
  localStorage.setItem('theme', theme);
}
toggle.addEventListener('click', ()=>{
  const current = document.body.classList.contains('dark') ? 'dark' : 'light';
  setTheme(current === 'dark' ? 'light' : 'dark');
});
window.addEventListener('DOMContentLoaded', ()=>{
  const saved = localStorage.getItem('theme');
  if(saved) setTheme(saved); else {
    // auto based on time: dark after 18:00 or before 6:00
    const h = new Date().getHours();
    setTheme((h >= 18 || h < 6) ? 'dark' : 'light');
  }
});

// contact send
document.addEventListener('click', function(e){
  if(e.target && e.target.id === 'sendBtn'){
    const msg = document.getElementById('message').value || 'Hi Sagufta, I would like to connect.';
    window.location.href = `mailto:saguftaafrin2002@gmail.com?subject=${encodeURIComponent('Opportunity from Portfolio')}&body=${encodeURIComponent(msg)}`;
  }
});

// GSAP simple entrance if available
if(window.gsap){
  window.addEventListener('load', ()=> {
    gsap.from('.card', {duration: 0.9, opacity: 0, y: 18, stagger: 0.06, ease: 'power3.out'});
  });
}

// Three.js minimal animated icosahedron + particles
(function(){
  const canvas = document.getElementById('bg');
  if(!canvas) return;
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth/window.innerHeight, 0.1, 2000);
  camera.position.set(0,0,80);

  const light = new THREE.PointLight(0x66f0ff, 1.2, 300);
  light.position.set(40,40,40);
  scene.add(light);
  const hemi = new THREE.HemisphereLight(0x99dfff, 0x001122, 0.6);
  scene.add(hemi);

  const geom = new THREE.IcosahedronGeometry(12, 2);
  const mat = new THREE.MeshStandardMaterial({color:0x093343, emissive:0x003f4a, metalness:0.6, roughness:0.25, clearcoat:0.2});
  const mesh = new THREE.Mesh(geom, mat);
  mesh.rotation.x = 0.4;
  scene.add(mesh);

  // particles
  const particles = new THREE.BufferGeometry();
  const count = 600;
  const positions = new Float32Array(count*3);
  for(let i=0;i<count;i++){
    positions[i*3] = (Math.random()-0.5)*800;
    positions[i*3+1] = (Math.random()-0.5)*400;
    positions[i*3+2] = (Math.random()-0.5)*800;
  }
  particles.setAttribute('position', new THREE.BufferAttribute(positions,3));
  const pMat = new THREE.PointsMaterial({color:0x66f0ff, size:0.6, transparent:true, opacity:0.12});
  const points = new THREE.Points(particles, pMat);
  scene.add(points);

  // bloom composer
  const composer = new THREE.EffectComposer(renderer);
  const renderPass = new THREE.RenderPass(scene, camera);
  composer.addPass(renderPass);
  const bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.7, 0.6, 0.6);
  bloomPass.threshold = 0.1; bloomPass.strength = 0.8; bloomPass.radius = 0.4;
  composer.addPass(bloomPass);

  function onResize(){ 
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', onResize);

  let t = 0;
  function animate(){
    t += 0.004;
    mesh.rotation.y += 0.003 + Math.sin(t)*0.0025;
    mesh.rotation.x += 0.002;
    points.rotation.y += 0.0006;
    composer.render();
    requestAnimationFrame(animate);
  }
  animate();

})();
