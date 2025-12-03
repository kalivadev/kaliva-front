<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { ArrowRight, ChevronDown } from 'lucide-vue-next';

gsap.registerPlugin(ScrollTrigger);

const containerRef = ref<HTMLElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);
const scrollContainerRef = ref<HTMLElement | null>(null);

// Text Refs
const titleRef = ref<HTMLElement | null>(null);
const section1Ref = ref<HTMLElement | null>(null);
const section2Ref = ref<HTMLElement | null>(null);
const section3Ref = ref<HTMLElement | null>(null);
const ctaRef = ref<HTMLElement | null>(null);

const mouse = ref({ x: 0, y: 0 });

let renderer: THREE.WebGLRenderer | null = null;
let animationFrameId: number;
let ctx: gsap.Context;

const handleMouseMove = (event: MouseEvent) => {
  mouse.value = {
    x: (event.clientX / window.innerWidth) * 2 - 1,
    y: -(event.clientY / window.innerHeight) * 2 + 1
  };
};

// Store handleResize in a ref to easily remove it later
const resizeHandler = ref<(() => void) | null>(null);

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove);

  if (!canvasRef.value || !scrollContainerRef.value) return;

  // --- THREE JS SETUP ---
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x000000, 0.035); // Dense fog for depth

  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 5;

  renderer = new THREE.WebGLRenderer({
    canvas: canvasRef.value,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // --- LIGHTS ---
  const ambientLight = new THREE.AmbientLight(0x404040, 2);
  scene.add(ambientLight);

  const pointLight = new THREE.PointLight(0x4b8bff, 2, 50);
  pointLight.position.set(0, 0, 5);
  scene.add(pointLight);

  // --- GEOMETRY: THE VOID TUNNEL ---
  // We create random geometric shards floating in space
  const geometry = new THREE.IcosahedronGeometry(0.5, 0);
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x333333, // Updated to #333333
    roughness: 0.2,
    metalness: 0.8,
    wireframe: true,
    emissive: 0xffffff,
    emissiveIntensity: 0.1,
  });

  const particlesCount = 400;
  const meshGroup = new THREE.Group();

  for (let i = 0; i < particlesCount; i++) {
    const mesh = new THREE.Mesh(geometry, material);
    
    // Random placement in a tunnel shape
    const angle = Math.random() * Math.PI * 2;
    const radius = 3 + Math.random() * 10; // Keep center empty for camera
    const z = -50 + Math.random() * 100; // Long tunnel

    mesh.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      z
    );

    // Random rotation
    mesh.rotation.x = Math.random() * Math.PI;
    mesh.rotation.y = Math.random() * Math.PI;

    // Random scale
    const scale = Math.random() * 0.5 + 0.1;
    mesh.scale.set(scale, scale, scale);

    meshGroup.add(mesh);
  }
  scene.add(meshGroup);

  // --- MAIN STAR/CORE ---
  // A central abstract object at the end
  const coreGeo = new THREE.OctahedronGeometry(1, 0);
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.position.z = -60;
  coreMesh.scale.set(10, 10, 10);
  scene.add(coreMesh);


  // --- ANIMATION LOOP ---
  const clock = new THREE.Clock();

  const animate = () => {
    const time = clock.getElapsedTime();
    
    // Gentle rotation of the entire tunnel
    meshGroup.rotation.z = time * 0.05;
    coreMesh.rotation.y = time * 0.2;
    coreMesh.rotation.x = time * 0.1;

    // Mouse Parallax
    const targetX = mouse.value.x * 0.5;
    const targetY = mouse.value.y * 0.5;
    
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    
    // Look slightly ahead
    camera.lookAt(0, 0, camera.position.z - 10);

    if (renderer) {
      renderer.render(scene, camera);
    }
    animationFrameId = requestAnimationFrame(animate);
  };
  animate();

  // --- RESIZE HANDLER ---
  resizeHandler.value = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    if (renderer) {
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
  };
  window.addEventListener('resize', resizeHandler.value);


  // --- GSAP SCROLL LOGIC ---
  ctx = gsap.context(() => {
    // Create a timeline linked to the scroll of the entire container
    // We want the scroll length to determine the Z travel
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scrollContainerRef.value,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5, // Smooth scrubbing
        // markers: true, // Remove in prod
      }
    });

    // 1. Move Camera through the tunnel
    tl.to(camera.position, {
      z: -50,
      ease: "none",
    }, 0);

    // 2. Rotate mesh group faster as we go
    tl.to(meshGroup.rotation, {
      z: Math.PI,
      ease: "power2.inOut"
    }, 0);


    // --- TEXT ANIMATIONS (Linked to same timeline or separate ScrollTriggers) ---
    
    // Setup initial states
    const sections = [section1Ref.value, section2Ref.value, section3Ref.value, ctaRef.value];
    sections.forEach(s => {
      if(s) gsap.set(s, { opacity: 0, autoAlpha: 0 }); // autoAlpha handles visibility
    });

    // Intro Title Fade Out
    if (titleRef.value) {
      gsap.to(titleRef.value, {
        scrollTrigger: {
          trigger: scrollContainerRef.value,
          start: "top top",
          end: "+=500",
          scrub: true,
        },
        opacity: 0,
        scale: 1.5,
        filter: "blur(20px)",
        y: -100
      });
    }

    // Section 1: HORS MARCHÉ (Appears at 15% scroll)
    if (section1Ref.value) {
      tl.fromTo(section1Ref.value, 
        { autoAlpha: 0, z: 100, scale: 0.5, rotationY: 20 },
        { autoAlpha: 1, z: 0, scale: 1, rotationY: 0, duration: 0.1, ease: "power2.out" },
        0.15
      ).to(section1Ref.value, 
        { autoAlpha: 0, z: -100, scale: 1.5, filter: "blur(10px)", duration: 0.1 },
        0.35
      );
    }

    // Section 2: DIRECT / NO INTERMEDIARY (Appears at 45% scroll)
    if (section2Ref.value) {
      tl.fromTo(section2Ref.value,
        { autoAlpha: 0, x: -100, rotationZ: -10 },
        { autoAlpha: 1, x: 0, rotationZ: 0, duration: 0.1, ease: "back.out(1.7)" },
        0.45
      ).to(section2Ref.value,
        { autoAlpha: 0, x: 100, filter: "blur(10px)", duration: 0.1 },
        0.65
      );
    }

    // Section 3: EFFICACITÉ (Appears at 75% scroll)
    if (section3Ref.value) {
      tl.fromTo(section3Ref.value,
        { autoAlpha: 0, y: 100, scale: 0.8 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.1, ease: "power2.out" },
        0.75
      ).to(section3Ref.value,
        { autoAlpha: 0, scale: 0.5, filter: "blur(20px)", duration: 0.1 },
        0.90
      );
    }

    // CTA: Final (Appears at 90% scroll)
    if (ctaRef.value) {
      tl.fromTo(ctaRef.value,
        { autoAlpha: 0, scale: 0.5 },
        { autoAlpha: 1, scale: 1, duration: 0.1, ease: "elastic.out(1, 0.5)" },
        0.92
      );
    }
  });
});

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove);
  if (resizeHandler.value) {
    window.removeEventListener('resize', resizeHandler.value);
  }
  
  cancelAnimationFrame(animationFrameId);
  
  if (renderer) {
    renderer.dispose();
  }
  
  if (ctx) ctx.revert(); // Kill all ScrollTriggers and GSAP animations created in context
});
</script>

<template>
  <div ref="containerRef" class="bg-black relative">
    
    <!-- SCROLL CONTAINER (The Height determines animation duration) -->
    <div ref="scrollContainerRef" class="relative w-full h-[600vh]">
      
      <!-- STICKY VIEWPORT (Limits effects to this section) -->
      <div class="sticky top-0 left-0 w-full h-screen overflow-hidden">
        
        <!-- 1. CANVAS BACKGROUND (Absolute within sticky container) -->
        <canvas 
          ref="canvasRef" 
          class="absolute top-0 left-0 w-full h-full z-0 pointer-events-none"
        ></canvas>

        <!-- 2. UI ELEMENTS (Logo, Navigation) -->
        <!-- <nav class="absolute top-0 left-0 w-full p-8 flex justify-between items-center z-50 mix-blend-difference">
          <div class="font-display font-bold text-2xl tracking-widest text-white">KΛLIVΛ</div>
          <div class="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-white/70">
            <span>Manifesto</span>
            <span>Accès Membre</span>
          </div>
        </nav> -->

        <!-- SCENE 0: INTRO -->
        <div class="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center pointer-events-none perspective-text">
          <div ref="titleRef" class="text-center relative">
             <!-- <h2 class="text-blue-400 font-mono text-xs md:text-sm tracking-[0.5em] mb-4 uppercase animate-pulse">
                L'immobilier réinventé
             </h2> -->
             <h1 class="font-display font-bold text-7xl md:text-9xl text-white tracking-tighter mix-blend-overlay">
                pourquoi rejoindre <span class="font-dancuq">KALIVA</span> ?
             </h1>
             <div class="mt-12 flex flex-col items-center gap-2 opacity-50">
               <span class="text-[10px] uppercase tracking-widest">Initialiser l'expérience</span>
               <ChevronDown class="animate-bounce w-4 h-4 text-white" />
             </div>
          </div>
        </div>

        <!-- 4. CONTENT LAYERS (Absolute within sticky container, controlled by GSAP) -->
        
        <!-- SECTION 1: OFF MARKET -->
        <div ref="section1Ref" class="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none z-20 invisible">
          <div class="max-w-4xl text-center md:text-left md:flex items-center gap-12 px-6">
             <div class="hidden md:block w-32 h-[1px] bg-white/30"></div>
             <div>
               <h2 class="font-display text-3xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 mb-2">
                 des biens<br/>hors marché
               </h2>
               <p class="font-manrope md:text-[32px] text-white max-w-md leading-relaxed backdrop-blur-sm p-4 border-l border-black/20">
                 Découvrez en avant-première des biens exclusifs qui ne sont pas publiés sur les plateformes usuelles. Profitez d'un accès privilégié à un marché caché.
               </p>
             </div>
          </div>
        </div>

        <!-- SECTION 2: NO INTERMEDIARY -->
        <div ref="section2Ref" class="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none z-20 invisible">
          <div class="max-w-4xl text-right flex flex-col items-end px-6">
               <h2 class="font-display text-5xl md:text-8xl font-bold text-white mb-6 relative">
                 <span class="absolute -top-8 right-0 text-sm font-mono text-gray tracking-widest">0% COMMISSION</span>
                 aucun intermédiaire
               </h2>
               <p class="font-manrope md:text-[32px] text-gray-300 max-w-lg leading-relaxed">
                 aucune commission ni frais d'agence. un simple abonnement annuel de CHF 2’500 TTC vous donne un accès libre et direct à tous les propriétaires.
 <!-- <span class='font-dancuq'>KALIVA</span>. <br/> -->
                 <!-- <span class="text-white font-bold">Liberté absolue.</span> -->
               </p>
          </div>
        </div>

        <!-- SECTION 3: EFFICIENCY -->
        <div ref="section3Ref" class="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none z-20 invisible">
           <div class="text-center px-6">
              <div class="inline-block border border-blue-500/30 rounded-full px-6 py-2 mb-8 bg-blue-900/10 backdrop-blur-md">
                <span class="text-blue-400 font-mono text-xs uppercase tracking-widest">algorithme de vérification</span>
              </div>
              <h2 class="font-display text-6xl md:text-9xl font-bold text-white mb-2 tracking-tight">
                gain de temps et efficacité
              </h2>
              <p class="text-white/50 md:text-[32px] tracking-wide font-light">
                chaque dossier est audité et complet. ne perdez plus de temps sur des biens déjà vendus ou mal renseignés : nous ne proposons que du concret.
              </p>
           </div>
        </div>

        <!-- CTA SECTION -->
        <div ref="ctaRef" class="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center pointer-events-auto z-30 invisible">
           <div class="relative group cursor-pointer">
              <div class="absolute inset-0 bg-blue-600 rounded-full blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <button class="relative bg-white text-black font-display font-bold text-xl md:text-2xl px-12 py-6 rounded-none hover:scale-105 transition-transform duration-300 flex items-center gap-4">
                REJOINDRE LE CERCLE
                <ArrowRight class="w-6 h-6" />
              </button>
           </div>
           <p class="mt-8 text-white/30 text-xs font-mono tracking-widest">
             membership only • switzerland
           </p>
        </div>
        
        <!-- Noise Overlay (Absolute within sticky container) -->
        <div class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none z-40 mix-blend-overlay"></div>

      </div>
    </div>
  </div>
</template>

<style scoped>
/* Add any specific styles if needed, though Tailwind handles most */
.perspective-text {
  perspective: 1000px;
}
</style>