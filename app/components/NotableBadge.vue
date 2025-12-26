<template>
  <!-- Premium Badge Header System -->
  <div class="relative flex flex-col items-center justify-center py-10 w-full">
    
    <!-- Structural Horizontal Line - Multi-layered gradient -->
    <div 
      ref="lineRef"
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-[#000000] to-transparent flex items-center justify-center pointer-events-none"
    >
      <!-- Inner focus line -->
      <div class="w-1/3 h-[2px] bg-gradient-to-r from-transparent via-[#333333] to-transparent"></div>
    </div>

    <!-- The Notable Badge -->
    <div 
      ref="pillRef"
      class="about-pill animate-float shimmer-effect group relative z-10 
             px-10 py-4 rounded-full bg-white 
             border border-slate-200/60
             shadow-[0_20px_40px_rgba(0,0,0,0.08),0_5px_15px_rgba(0,0,0,0.03)]
             hover:shadow-[0_25px_50px_rgba(0,0,0,0.12)]
             transition-shadow duration-500 cursor-default"
    >
      <!-- Inner delicate border for extra crispness -->
      <div class="absolute inset-[2px] rounded-full border border-slate-100/50 pointer-events-none"></div>
      
      <div class="relative flex items-center gap-4">
        <span class="flex h-2 w-2 relative">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-40"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
        </span>
        
        <slot>
          <span class="text-xs font-bold tracking-[0.25em] text-slate-400 uppercase">
            notre <span class="text-slate-900">adn</span>
          </span>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const pillRef = ref<HTMLElement | null>(null);
const lineRef = ref<HTMLElement | null>(null);
const wrapperRef = ref<HTMLElement | null>(null);

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);

  // Line animation - subtle growth
  if (lineRef.value) {
    gsap.fromTo(lineRef.value,
      { scaleX: 0, opacity: 0 },
      {
        scaleX: 1,
        opacity: 1,
        duration: 1.5,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: lineRef.value, // Using lineRef as trigger, or could use wrapper if passed reference
          start: 'top 85%',
        }
      }
    );
  }

  // Pill entrance - elegant drop
  if (pillRef.value) {
    gsap.fromTo(pillRef.value,
      { y: -40, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        delay: 0.3,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: pillRef.value,
          start: 'top 85%',
        }
      }
    );
  }
});
</script>
