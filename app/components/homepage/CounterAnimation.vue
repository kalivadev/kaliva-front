<!-- CounterAnimation.vue -->
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import CustomCursor from './counter/CustomCursor.vue';
import HeroData from './counter/HeroData.vue';
import Marquee from './counter/Marquee.vue';
import ScrollVelocity from "~/components/ScrollVelocity/ScrollVelocity.vue";
import ScrollVelocity2 from "~/components/ScrollVelocity/ScrollVelocity2.vue";
import FullLogo from "~/components/icons/FullLogo.vue";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import StatsSection from './counter/StatsSection.vue';


gsap.registerPlugin(ScrollTrigger);

const isLoaded = ref(false);
const container = ref<HTMLElement | null>(null);
let ctx: gsap.Context;

onMounted(() => {
  // Simulation de chargement initial
  setTimeout(() => isLoaded.value = true, 500);

  ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: container.value,
      start: "top top",
      end: "+=100%", // Bloque le scroll pendant une hauteur d'écran supplémentaire
      pin: true,
      pinSpacing: true,
      scrub: true,
    });
  }, container.value);
});

onUnmounted(() => {
  ctx?.revert();
});
</script>

<template>
  <div 
    ref="container"
    class="relative w-full h-screen bg-[#Eaeaea] text-[#111] overflow-hidden flex flex-col justify-between selection:bg-black selection:text-white"
    :class="{ 'opacity-0': !isLoaded, 'opacity-100 transition-opacity duration-1000': isLoaded }"
  >
    <!-- Background Noise & Gradient (Remplacement 3D plus léger) -->
    <div class="fixed inset-0 z-0 pointer-events-none opacity-40 bg-gradient-radial from-white via-[#Eaeaea] to-[#d4d4d4]" />
    <div class="grain-overlay" />
    
    <!-- <CustomCursor class="hidden md:block" /> -->

    <!-- 1. Header (Logo Marquee) -->
    <header class="flex-none pt-8 pb-4 z-20 w-full overflow-hidden pointer-events-auto hover:opacity-80 transition-opacity">
    
    <ScrollVelocity
        :texts="['']"
        :velocity="20"
        :damping="50"
        :stiffness="400"
        :velocity-mapping="{ input: [0, 1000], output: [0, 5] }"
        parallax-class-name="custom-parallax"
        scroller-class-name="custom-scroller"
      >
        <template #icon>
          <FullLogo class="h-16 md:h-44 w-auto mx-8" />
        </template>
      </ScrollVelocity>
    </header>

    <!-- 2. Main Content (Centered) -->
    <main class="flex-1 relative w-full min-h-0 z-10">
      <HeroData />
      <!-- <StatsSection /> -->
    </main>

    <!-- 3. Footer (CTA Marquee) -->
    <footer class="flex-none py-10 md:py-14 bg-[#111] text-[#eaeaea] overflow-hidden w-full z-20 pointer-events-auto" data-hover-trigger>
       <div class="absolute top-0 w-full h-px bg-white/10 left-0" />
       <!-- <Marquee :reverse="true" duration="25s">
          <span class="text-[6vh] md:text-[8vh] font-medium tracking-tight flex items-center mx-8">
            Rejoignez l'équipe <span class="mx-8 opacity-50 font-light">|</span>
          </span>
       </Marquee> -->
       <ScrollVelocity2
        class-name="mt-10"
        :texts="['rejoignez-nous          |']"
        :velocity="20"
        :damping="50"
        :stiffness="400"
        :velocity-mapping="{ input: [0, 1000], output: [0, 5] }"
        parallax-class-name="custom-parallax"
        scroller-class-name="custom-scroller"
      />
    </footer>

  </div>
</template>

<style>

/* Effet de grain */
.grain-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
  opacity: 0.05;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

/* .bg-gradient-radial {
  background-image: radial-gradient(circle at center, var(--tw-gradient-from) 0%, var(--tw-gradient-via) 50%, var(--tw-gradient-to) 100%);
} */

/* Hide default cursor only on non-touch devices if custom cursor is active */
@media (hover: hover) and (pointer: fine) {
  body {
    cursor: none; 
  }
}
</style>