<template>
  <section ref="containerRef" class="relative w-full h-screen overflow-hidden font-medium bg-black opacity-0">
    
    <!-- LightRays en Background (Preserved) -->
    <div class="hidden md:block absolute inset-0 z-0 pointer-events-none">
      <LightRays
        rays-origin="top-center"
        rays-color="#ffffff"
        :rays-speed="1.6"
        :light-spread="2"
        :ray-length="2"
        :follow-mouse="true"
        :mouse-influence="0"
        :noise-amount="0"
        :distortion="0"
        :saturation="2"
        class-name="custom-rays w-full h-full"
      />
    </div>

    <!-- --- SECTION 1: THE HOOK (Dark) --- -->
    <div 
      ref="introSectionRef"
      class="absolute inset-0 z-10 flex flex-col items-center justify-center text-white overflow-hidden"
      style="background: radial-gradient(circle at 50% 40%, rgba(95,95,95,0.65) 0%, rgba(10,10,10,0.9) 70%);"
    >
      <!-- Text Parallax Wrapper to prevent GSAP conflicts -->
      <div ref="parallaxWrapperRef" class="relative z-10 px-6 md:px-20 text-center max-w-7xl mx-auto">
        <!-- Content Wrapper (Target for Exit Animation) -->
        <div 
          ref="textWrapperRef"
          class="will-change-transform"
        >
          <!-- Line 1 -->
        <div ref="titleLine1Ref" class="flex flex-wrap justify-center text-[2.6rem] sm:text-4xl md:text-7xl tracking-tight leading-none mb-4 md:mb-6 text-white/90 lowercase font-light">
          <span v-for="(word, wi) in 'les meilleures opportunités'.split(' ')" :key="wi" class="inline-flex whitespace-nowrap mx-[0.15em] py-3">
            <span v-for="(char, i) in word.split('')" :key="i" class="inline-block overflow-hidden">
              <span class="char-reveal block transform-gpu will-change-transform min-w-[0.2em]">{{ char }}</span>
            </span>
          </span>
        </div>
        
        <!-- Line 2 -->
        <div ref="titleLine2Ref" class="relative">
           <h2 class="text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white/80 to-transparent opacity-90 lowercase">
             sont invisibles.
           </h2>
           <!-- Glow reflection -->
           <div class="hidden md:block absolute inset-0 blur-3xl bg-white/5 -z-10 rounded-full scale-y-50 opacity-30" />
        </div>
        </div>
      </div>
    </div>

    <!-- --- SECTION 2: THE REVEAL (White Card) --- -->
    <div 
      ref="cardSectionRef"
      class="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white overflow-hidden shadow-[0_-15px_30px_rgba(0,0,0,0.6)] md:shadow-[0_-50px_100px_rgba(0,0,0,0.8)] origin-bottom will-change-transform"
    >
      <!-- Card Internals Container -->
      <div ref="cardRef" class="relative w-full h-full overflow-hidden">
        <BackgroundPattern class="hidden md:block" />
        
        <!-- Noise Texture -->
        <div 
          class="hidden md:block absolute inset-0 z-50 pointer-events-none opacity-[0.12] mix-blend-overlay"
          :style="{ backgroundImage: `url('${noiseSvg}')` }" 
        />



        <!-- Grid Decor -->
        <!-- <div class="absolute inset-0 flex justify-between px-[15%] pointer-events-none opacity-[0.5] z-0">
           <div class="w-[1px] h-full bg-black" />
           <div class="w-[1px] h-full bg-black" />
        </div> -->

        <!-- Content Wrapper -->
        <div class="relative z-20 h-full flex flex-col items-center justify-center text-center px-6 md:px-12">
          
          <!-- Top Label -->
          <div ref="labelRef" class="mb-10 flex flex-col items-center gap-4 opacity-0 will-change-transform">
            <span class="text-xs tracking-[0.3em] font-semibold text-neutral-500 lowercase">
              réseau exclusif
            </span>
            
          </div>

          <div class="w-[2px] h-24 bg-gradient-to-b from-black/20 to-black/0 rounded-full mb-10"></div>

          <!-- The Explanation - Char by Char Splitting Logic -->
          <div ref="brandTextContainerRef" class="max-w-5xl mx-auto mb-20 flex flex-wrap justify-center leading-[1.1]">
            
            <!-- "kaliva" branded word block -->
            <div class="relative inline-block whitespace-nowrap mr-[0.25em]">
              <!-- Text -->
              <span v-for="(word, i) in 'KALIVA'.split(' ')" :key="i" class="inline-block whitespace-nowrap mr-[0.25em] py-2 font-dancuq">
                <span v-for="(char, j) in word.split('')" :key="j" class="inline-block overflow-hidden align-bottom">
                   <span class="char-reveal-2 block transform-gpu will-change-transform font-bold text-3xl md:text-6xl text-black">
                     {{ char }}
                   </span>
                </span>
              </span>
            </div>

            <!-- Rest of the sentence -->
             <span v-for="(word, i) in 'est le réseau exclusif qui vous donne accès au marché immobilier caché.'.split(' ')" :key="i" class="inline-block whitespace-nowrap mr-[0.5em] py-2">
                <span v-for="(char, j) in word.split('')" :key="j" class="inline-block overflow-hidden align-bottom">
                   <span class="char-reveal-2 block transform-gpu will-change-transform text-2xl md:text-5xl text-neutral-800">
                     {{ char }}
                   </span>
                </span>
              </span>
          </div>

          <!-- CTA -->
          <div ref="ctaRef" class="relative z-30 opacity-0 will-change-transform">
             <CapsuleTokenButton 
               class="md:scale-110"
               subtext="accès privé"
             >
               <template #text>
                 rejoindre <span class="font-dancuq">KALIVA</span>
               </template>
             </CapsuleTokenButton>
          </div>

        </div>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CapsuleTokenButton from '../buttons/CapsuleTokenButton.vue';
import LightRays from '../LightRays/LightRays.vue';
import BackgroundPattern from './BackgroundPattern.vue';

if (process.client) gsap.registerPlugin(ScrollTrigger);

const containerRef = ref<HTMLElement | null>(null);
const introSectionRef = ref<HTMLElement | null>(null);
const cardSectionRef = ref<HTMLElement | null>(null);
const cardRef = ref<HTMLElement | null>(null);
const parallaxWrapperRef = ref<HTMLElement | null>(null);
const textWrapperRef = ref<HTMLElement | null>(null);
const titleLine1Ref = ref<HTMLElement | null>(null);
const titleLine2Ref = ref<HTMLElement | null>(null);

const labelRef = ref<HTMLElement | null>(null);
const brandTextContainerRef = ref<HTMLElement | null>(null);
const ctaRef = ref<HTMLElement | null>(null);

const mouse = ref({ x: 0, y: 0 });
const delayedMouse = ref({ x: 0, y: 0 });
const rafId = ref<number | null>(null);
let isVisible = false;
let intersectionObs: IntersectionObserver | null = null;

const noiseSvg = `data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E`;

const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

const handleMouseMove = (e: MouseEvent) => {
  mouse.value = { x: e.clientX, y: e.clientY };
};

const animateLoop = () => {
  // Skip computation when not visible
  if (!isVisible) {
    rafId.value = requestAnimationFrame(animateLoop);
    return;
  }

  delayedMouse.value = {
    x: lerp(delayedMouse.value.x, mouse.value.x, 0.075),
    y: lerp(delayedMouse.value.y, mouse.value.y, 0.075)
  };

  // 2. Parallax for Intro Text (Use parallaxWrapperRef to avoid ScrollTrigger conflict)
  if (parallaxWrapperRef.value && window.innerWidth > 768) {
    const xOffset = (window.innerWidth / 2 - delayedMouse.value.x) / 60;
    const yOffset = (window.innerHeight / 2 - delayedMouse.value.y) / 60;
    
    gsap.set(parallaxWrapperRef.value, {
      x: xOffset,
      y: yOffset
    });
  }

  rafId.value = requestAnimationFrame(animateLoop);
};

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove);
  animateLoop();

  // IntersectionObserver: pause parallax when section is not visible
  intersectionObs = new IntersectionObserver(
    (entries) => { isVisible = entries[0].isIntersecting; },
    { threshold: 0 }
  );
  if (containerRef.value) intersectionObs.observe(containerRef.value);

  const ctx = gsap.context(() => {
    const isMobile = window.innerWidth <= 768;
      
    // 0. Initial Setup
    gsap.set(textWrapperRef.value, { opacity: 1, y: 0, filter: 'blur(0px)' });
    
    // 1. INTRO LOAD ANIMATION (Triggered when section enters view)
    const loadTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.value,
        start: "top 60%", // Starts when the top of the section is 60% down the viewport
        end: "bottom center",
        toggleActions: "play none none reverse"
      }
    });
    
    // Split text logic for Line 1
    const chars = titleLine1Ref.value?.querySelectorAll('.char-reveal');
    
    if (containerRef.value) {
        loadTl.to(containerRef.value, { opacity: 1, duration: 1 });
    }

    if (chars) {
        loadTl.fromTo(chars, 
            { y: 80, opacity: 0, rotate: 2, filter: 'blur(10px)' },
            { y: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', duration: 1.4, stagger: 0.03, ease: "power4.out" },
            "<" // start with container fade
        );
    }
    
    if (titleLine2Ref.value) {
        loadTl.fromTo(titleLine2Ref.value,
            { opacity: 0, scale: 0.95, filter: 'blur(20px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 2.5, ease: "power2.out" },
            "-=1.2"
        );
    }

    // 2. REVEAL ANIMATION (Content inside Card)
    const revealTl = gsap.timeline({ paused: true });
    const charElements2 = brandTextContainerRef.value?.querySelectorAll('.char-reveal-2');
    
    if (labelRef.value) {
        revealTl.fromTo(labelRef.value,
          { y: 20, opacity: 0, letterSpacing: '0.5em' },
          { y: 0, opacity: 1, letterSpacing: '0.3em', duration: 0.8, ease: "power3.out" }
        );
    }

    if (charElements2) {
        revealTl.fromTo(charElements2,
          { y: 80, opacity: 0, rotate: 2, filter: 'blur(10px)' },
          { y: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', stagger: 0.02, duration: 1.2, ease: "power4.out" },
          "-=0.6"
        );
    }

    if (ctaRef.value) {
        revealTl.fromTo(ctaRef.value,
          { scale: 0.8, opacity: 0, y: 20 },
          { scale: 1, opacity: 1, y: 0, duration: 1, ease: "elastic.out(1, 0.75)" },
          "-=0.8"
        );
    }

    // 3. SCROLL TRANSITION (Section 1 -> Section 2)
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.value,
        start: "top top",
        end: "+=100%", 
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (self.progress > 0.55) {
            revealTl.play();
          } else {
            revealTl.reverse();
          }
        }
      }
    });

    // Step A: Intro WRAPPER fades out and moves up
    if (textWrapperRef.value) {
        scrollTl.to(textWrapperRef.value, {
            y: -200,
            opacity: 0,
            filter: isMobile ? 'blur(0px)' : 'blur(20px)',
            scale: isMobile ? 1 : 0.95,
            duration: 0.8,
            ease: "power2.in",
            immediateRender: false 
        }, 0);
    }

    // Step B: Card Rises
    if (cardSectionRef.value) {
        scrollTl.fromTo(cardSectionRef.value, 
            { y: '100%', scale: isMobile ? 0.9 : 0.7, borderRadius: isMobile ? '30px' : '60px' },
            { y: '0%', scale: 1, borderRadius: '0px', duration: 1.2, ease: "power2.inOut" },
            0 
        );
    }

  }, containerRef.value); // Scope to container

  onUnmounted(() => {
    ctx.revert();
    window.removeEventListener('mousemove', handleMouseMove);
    if (rafId.value) cancelAnimationFrame(rafId.value);
    if (intersectionObs) intersectionObs.disconnect();
  });
});
</script>
