<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { ArrowRight } from 'lucide-vue-next';
import GsapButton from '~/components/common/GsapButton.vue';
import CyberBlade from '~/components/buttons/CyberBlade.vue';

if (process.client) gsap.registerPlugin(ScrollTrigger);

// --- CONSTANTS & CONFIG ---
const BACKGROUND_COLOR = 0xffffff; // White background
const FOG_DENSITY = 0.02;

// The KALIVA Icon SVG - Updated fills to dark for white bg
const KALIVA_SVG = `
<svg width="325" height="325" viewBox="0 0 325 325" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M276.624 0H48.0486C21.5121 0 0 21.5121 0 48.0486V276.624C0 303.16 21.5121 324.672 48.0486 324.672H276.624C303.16 324.672 324.672 303.16 324.672 276.624V48.0486C324.672 21.5121 303.16 0 276.624 0Z" fill="url(#paint0_linear_5643_1611)"/>
<path d="M145.287 231.052L82.6388 158.704L144.032 92.3652H115.932L60.1162 153.098V92.3652H38.207V232.305H60.1162V165.759L116.978 231.052H145.287Z" fill="#1a1a1a"/>
<path d="M286.462 231.629L231.938 93.3496H211.002L155.691 231.629H180.182L222.295 123.99L261.969 231.629H286.462Z" fill="#1a1a1a"/>
<defs>
<linearGradient id="paint0_linear_5643_1611" x1="162.336" y1="324.672" x2="162.336" y2="0" gradientUnits="userSpaceOnUse">
<stop stop-color="#e5e5e5"/>
<stop offset="1" stop-color="#ffffff"/>
</linearGradient>
</defs>
</svg>
`;

// --- REFS ---
const containerRef = ref<HTMLElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);

// Text Refs
const heroRef = ref<HTMLElement | null>(null);
const section1Ref = ref<HTMLElement | null>(null);
const section2Ref = ref<HTMLElement | null>(null);
const section3Ref = ref<HTMLElement | null>(null);
const ctaRef = ref<HTMLElement | null>(null);

// State
const mouse = ref({ x: 0, y: 0 });
const targetMouse = ref({ x: 0, y: 0 });

let renderer: THREE.WebGLRenderer | null = null;
let animationFrameId: number;
let ctx: gsap.Context;
let isVisible = false;
let intersectionObs: IntersectionObserver | null = null;

// Handle Mouse Move
const onMouseMove = (event: MouseEvent) => {
  mouse.value = {
    x: (event.clientX / window.innerWidth) * 2 - 1,
    y: -(event.clientY / window.innerHeight) * 2 + 1
  };
};

const resizeHandler = ref<(() => void) | null>(null);

onMounted(() => {
  window.addEventListener('mousemove', onMouseMove);

  if (!canvasRef.value || !containerRef.value) return;

  // --- 1. THREE.JS SETUP ---
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(BACKGROUND_COLOR, FOG_DENSITY);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 300);
  camera.position.z = 20;

  renderer = new THREE.WebGLRenderer({
    canvas: canvasRef.value,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // --- 2. LIGHTING ---
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.8); // Slightly brighter for white bg
  scene.add(ambientLight);

  const headLight = new THREE.PointLight(0xffffff, 1.0, 45);
  headLight.position.set(0, 0, 0);
  camera.add(headLight);
  scene.add(camera);

  // --- 3. MATERIALS & TEXTURES ---
  const svgUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(KALIVA_SVG)}`;
  const iconTexture = new THREE.TextureLoader().load(svgUrl);
  iconTexture.colorSpace = THREE.SRGBColorSpace;
  iconTexture.minFilter = THREE.LinearFilter;
  iconTexture.magFilter = THREE.LinearFilter;

  const iconGeometry = new THREE.PlaneGeometry(2.2, 2.2);
  const iconMaterial = new THREE.MeshStandardMaterial({
    map: iconTexture,
    transparent: true,
    side: THREE.DoubleSide,
    roughness: 0.2,
    metalness: 0.5,
    emissive: 0x000000,
    emissiveIntensity: 0,
    alphaTest: 0.05
  });

  // Star/Dust Material - Darker for white bg
  const starGeometry = new THREE.BufferGeometry();
  const starCount = 1000;
  const starPos = new Float32Array(starCount * 3);
  for(let i=0; i<starCount * 3; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 100;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 100;
    starPos[i * 3 + 2] = -120 + Math.random() * 160;
  }
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  
  const starMaterial = new THREE.PointsMaterial({
    color: 0x333333, // Dark gray stars
    size: 0.08,
    transparent: true,
    opacity: 0.5,
    sizeAttenuation: true
  });
  const starSystem = new THREE.Points(starGeometry, starMaterial);
  scene.add(starSystem);

  // --- 4. OBJECTS (ICONS) ---
  const particlesGroup = new THREE.Group();
  const particles: { mesh: THREE.Mesh; speed: number; rotSpeed: { x: number; y: number } }[] = [];
  const particleCount = 120;

  for (let i = 0; i < particleCount; i++) {
    const mesh = new THREE.Mesh(iconGeometry, iconMaterial);
    
    const angle = Math.random() * Math.PI * 2;
    const radius = 8 + Math.random() * 25;
    const z = -120 + Math.random() * 160; 

    mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, z);
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);

    const scale = Math.random() * 0.8 + 0.5;
    mesh.scale.set(scale, scale, scale);

    particlesGroup.add(mesh);

    particles.push({
      mesh,
      speed: Math.random() * 0.05 + 0.02,
      rotSpeed: {
        x: (Math.random() - 0.5) * 0.005,
        y: (Math.random() - 0.5) * 0.005
      }
    });
  }
  scene.add(particlesGroup);

  // --- 5. THE HERO POLYGON ---
  const coreGeo = new THREE.IcosahedronGeometry(10, 0);
  const coreMat = new THREE.MeshStandardMaterial({ 
    color: 0x111111, // Dark wireframe
    wireframe: true, 
    transparent: true, 
    opacity: 0.1,
    roughness: 0,
    metalness: 1
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.position.z = -50; 
  scene.add(coreMesh);

  // --- 6. ANIMATION LOOP ---
  const clock = new THREE.Clock();
  const flightSpeed = 0.08;

  const animate = () => {
    // Skip rendering when section is not visible
    if (!isVisible) {
      animationFrameId = requestAnimationFrame(animate);
      return;
    }

    const time = clock.getElapsedTime();

    // Mouse Parallax Logic
    targetMouse.value.x += (mouse.value.x - targetMouse.value.x) * 0.05;
    targetMouse.value.y += (mouse.value.y - targetMouse.value.y) * 0.05;

    camera.position.x = targetMouse.value.x * 3; 
    camera.position.y = targetMouse.value.y * 3;
    
    camera.rotation.x = -targetMouse.value.y * 0.08;
    camera.rotation.y = -targetMouse.value.x * 0.08;

    // Global Rotation
    particlesGroup.rotation.z = time * 0.03;
    starSystem.rotation.z = time * 0.01;
    
    // Core Mesh follows camera Z with offset
    coreMesh.position.z = camera.position.z - 70;
    coreMesh.rotation.y = time * 0.05;
    coreMesh.rotation.z = time * 0.02;

    // Dynamic Recycling Bounds
    const spawnZ = camera.position.z - 140;
    const disappearZ = camera.position.z + 5;

    // Treadmill Logic for Particles
    particles.forEach(p => {
      p.mesh.rotation.x += p.rotSpeed.x;
      p.mesh.rotation.y += p.rotSpeed.y;
      
      // Move particle forward
      p.mesh.position.z += flightSpeed;
      
      // Recycle
      if (p.mesh.position.z > disappearZ) {
        p.mesh.position.z = spawnZ; 
      }
    });

    // Treadmill Logic for Stars
    const positions = starGeometry.attributes.position.array as Float32Array;
    for(let i = 0; i < starCount; i++) {
        positions[i*3 + 2] += flightSpeed * 0.5;
        if(positions[i*3 + 2] > disappearZ) {
            positions[i*3 + 2] = spawnZ;
        }
    }
    starGeometry.attributes.position.needsUpdate = true;

    if (renderer) renderer.render(scene, camera);
    animationFrameId = requestAnimationFrame(animate);
  };
  animate();

  // --- RESIZE ---
  resizeHandler.value = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    if (renderer) renderer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener('resize', resizeHandler.value);

  // IntersectionObserver: pause Three.js render when section is not visible
  intersectionObs = new IntersectionObserver(
    (entries) => { isVisible = entries[0].isIntersecting; },
    { threshold: 0 }
  );
  if (containerRef.value) intersectionObs.observe(containerRef.value);

  // --- 7. GSAP SCROLL LOGIC ---
  ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.value,
        start: "top top",
        end: "+=600%",
        scrub: 1.5,
        pin: true,
      }
    });

    // Move camera forward significantly during scroll
    tl.to(camera.position, {
      z: -60, // From 20 to -60
      ease: "none"
    }, 0);

    // Helper for directional text animations
    const animateDirectional = (
      elem: HTMLElement, 
      direction: 'top' | 'bottom' | 'left' | 'right',
      startTime: number,
      endTime?: number
    ) => {
      const dist = 100; 
      const initialVars: gsap.TweenVars = { 
        autoAlpha: 0, 
        filter: "blur(20px)", 
        scale: 0.95 
      };

      if (direction === 'top') initialVars.y = -dist;
      if (direction === 'bottom') initialVars.y = dist;
      if (direction === 'left') initialVars.x = -dist;
      if (direction === 'right') initialVars.x = dist;

      gsap.set(elem, initialVars);

      // Animation In
      tl.to(elem, {
          x: 0, y: 0, autoAlpha: 1, scale: 1, filter: "blur(0px)",
          duration: 0.15, ease: "power3.out"
      }, startTime);

      // Animation Out
      if (endTime) {
          tl.to(elem, {
              autoAlpha: 0, filter: "blur(20px)", scale: 0.95,
              duration: 0.1, ease: "power2.in"
          }, endTime);
      }
    };

    // Hero Out
    if(heroRef.value) {
      tl.to(heroRef.value, {
          autoAlpha: 0, y: -50, filter: "blur(20px)",
          duration: 0.1, ease: "power2.in"
      }, 0);
    }

    if (section1Ref.value) animateDirectional(section1Ref.value, 'top', 0.15, 0.35);
    if (section2Ref.value) animateDirectional(section2Ref.value, 'bottom', 0.45, 0.65);
    if (section3Ref.value) animateDirectional(section3Ref.value, 'left', 0.75, 0.90);

    // CTA
    if (ctaRef.value) {
       gsap.set(ctaRef.value, { autoAlpha: 0, x: 100, filter: "blur(20px)" });
       tl.to(ctaRef.value, {
           autoAlpha: 1, x: 0, filter: "blur(0px)",
           duration: 0.15, ease: "power3.out"
       }, 1.0);
    }
  });
});

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove);
  if (resizeHandler.value) window.removeEventListener('resize', resizeHandler.value);
  
  cancelAnimationFrame(animationFrameId);
  
  if (renderer) renderer.dispose();
  if (ctx) ctx.revert();
  if (intersectionObs) intersectionObs.disconnect();
});
</script>

<template>
  <div ref="containerRef" class="relative w-full h-screen overflow-hidden bg-[#e5e5e5]">
      
      <!-- LOCAL BACKGROUNDS -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#e5e5e5_100%)] z-0 pointer-events-none opacity-40"></div>
      <div class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] pointer-events-none z-0 mix-blend-multiply"></div>

      <!-- CANVAS -->
      <canvas ref="canvasRef" class="absolute top-0 left-0 w-full h-full z-10 block"></canvas>

      <!-- HERO -->
      <div ref="heroRef" class="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none text-center">
         <div class="relative">
            <h5 class="font-display font-bold text-6xl md:text-7xl text-black tracking-tighter mb-4 mix-blend-multiply opacity-90">
              pourquoi rejoindre <span class="font-dancuq">KALIVA</span> ?
            </h5>
         </div>
      </div>

      <!-- SECTION 1 -->
      <div ref="section1Ref" class="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none invisible text-center px-4">
          <h2 class="font-display text-5xl md:text-8xl text-black font-bold mb-6 tracking-tight leading-none">
            des biens<br/><span class="text-black/40">hors marché</span>
          </h2>
          <div class="w-16 h-[1px] bg-black/20 mb-8"></div>
          <p class="font-body text-black text-lg md:text-[32px] font-light leading-relaxed max-w-3xl">
            découvrez en avant-première des biens exclusifs qui ne sont pas publiés sur les plateformes usuelles. profitez d'un accès privilégié à un marché caché.
          </p>
      </div>

      <!-- SECTION 2 -->
      <div ref="section2Ref" class="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none invisible text-center px-4">
          <h2 class="font-display text-5xl md:text-8xl text-black font-bold mb-6 tracking-tight leading-none">
            zéro<br/><span class="text-black/40">intermédiaire</span>
          </h2>
          <div class="w-16 h-[1px] bg-black/20 mb-8"></div>
          <p class="font-body text-black text-lg md:text-[32px] font-light leading-relaxed max-w-3xl">
            aucune commission ni frais d'agence. un simple abonnement annuel de CHF 2’500 TTC vous donne un accès libre et direct à tous les propriétaires.
          </p>
      </div>

      <!-- SECTION 3 -->
      <div ref="section3Ref" class="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none invisible text-center px-4">
          <div class="inline-block border border-black/10 rounded-full px-4 py-1 mb-8 backdrop-blur-md">
              <span class="text-[15px] tracking-widest text-black">vérification certifiée</span>
          </div>
          <h2 class="font-display text-5xl md:text-8xl text-black font-bold mb-8 tracking-tight leading-none">
            gain de temps<br/><span class="text-black/40">et efficacité</span>
          </h2>
          <p class="font-body text-black text-lg md:text-[32px] font-light max-w-3xl mx-auto">
            chaque dossier est audité et complet. ne perdez plus de temps sur des biens déjà vendus ou mal renseignés : nous ne proposons que du concret.
          </p>
      </div>

      <!-- CTA -->
      <div ref="ctaRef" class="absolute inset-0 flex items-center justify-center z-40 pointer-events-auto invisible">
         <div class="group cursor-pointer relative">
            <div class="absolute -inset-4 bg-black/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <!-- <NuxtLink to="/signup">
              <GsapButton
                variant="outlined"
                class="!rounded-full md:h-16 px-10 md:!text-3xl !border border-black bg-black text-white hover:bg-transparent hover:text-black transition-colors duration-300"
                type="submit"
              >
                rejoindre <span class="font-dancuq">KALIVA</span>
              </GsapButton>
            </NuxtLink> -->

            <!-- <CyberBlade class="mt-6" /> -->
            
            <!-- <div class="mt-8 text-center">
               <p class="text-[15px] font-mono tracking-[0.3em] text-black">
                 <span class="font-dancuq font-bold">KALIVA</span> l'immobilier autrement.
               </p>
            </div> -->
         </div>
      </div>

  </div>
</template>

<style scoped>
/* Les polices doivent être importées dans le projet (Google Fonts ou local) */
/* Exemple: .font-display { font-family: 'Syne', sans-serif; } */
/* Exemple: .font-serif { font-family: 'Playfair Display', serif; } */
/* Exemple: .font-body { font-family: 'Manrope', sans-serif; } */
</style>