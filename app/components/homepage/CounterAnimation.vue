<!-- CounterAnimation.vue -->
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import CustomCursor from './counter/CustomCursor.vue';
import HeroData from './counter/HeroData.vue';
import Marquee from './counter/Marquee.vue';
import ScrollVelocity from "~/components/ScrollVelocity/ScrollVelocity.vue";
import ScrollVelocity2 from "~/components/ScrollVelocity/ScrollVelocity2.vue";
import FullLogo from "~/components/icons/FullLogo.vue";
import CapsuleTokenButtonJoin from "~/components/buttons/CapsuleTokenButtonJoin.vue";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import StatsSection from './counter/StatsSection.vue';
import BackgroundPattern from '~/components/homepage/BackgroundPattern.vue';


if (process.client) gsap.registerPlugin(ScrollTrigger);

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
    class="relative w-full h-screen bg-white text-[#111] overflow-hidden flex flex-col justify-between selection:bg-black selection:text-white"
    :class="{ 'opacity-0': !isLoaded, 'opacity-100 transition-opacity duration-1000': isLoaded }"
  >
    <!-- Background Pattern -->
    <BackgroundPattern />
    
    <!-- <CustomCursor class="hidden md:block" /> -->

    <!-- 1. Header (Logo Marquee) -->
    <header class="flex-none pt-8 pb-4 z-20 w-full flex justify-center items-center pointer-events-auto hover:opacity-80 transition-opacity">
      <FullLogo class="h-16 md:h-44 w-auto" />
    </header>

    <!-- 2. Main Content (Centered) -->
    <main class="flex-1 relative w-full min-h-0 z-10">
      <HeroData />
      <!-- <StatsSection /> -->
    </main>

    <!-- 3. Footer (CTA Marquee) -->
    <footer class="flex-none py-10 md:py-14 bg-transparent text-[#111] overflow-hidden w-full z-20 pointer-events-auto flex justify-center items-center" data-hover-trigger>
       <div class="absolute top-0 w-full h-px bg-black/10 left-0" />
       <CapsuleTokenButtonJoin />
    </footer>

  </div>
</template>

<style>
/* Hide default cursor only on non-touch devices if custom cursor is active */
@media (hover: hover) and (pointer: fine) {
  body {
    cursor: none; 
  }
}
</style>