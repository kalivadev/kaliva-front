<template>
  <div ref="containerRef" class="relative w-full bg-stone-900">
    <div class="h-screen w-full flex items-center justify-center overflow-hidden relative">
      
      <!-- Layer 1: The Final Image (Revealed underneath) -->
      <div 
        ref="finalImageRef"
        class="absolute inset-0 z-0"
      >
        <img 
           src="/properties/7.png" 
           alt="Final Reveal" 
           class="w-full h-full object-cover"
        />
      </div>

      <!-- Layer 2: The Curtain (Gray Background ONLY) -->
      <!-- Moves UP to reveal Layer 1 -->
      <div 
        ref="curtainRef"
        class="absolute inset-0 z-10 flex flex-col items-center justify-center bg-stone-900"
      >
        <!-- Inner Background of Curtain (Blur) -->
        <div class="absolute inset-0 z-0">
          <img 
            src="/properties/7.png" 
            alt="Blur Base" 
            class="w-full h-full object-cover blur-2xl opacity-40 grayscale"
          />
          <div class="absolute inset-0 bg-black/50" />
        </div>
      </div>

      <!-- Layer 3: The Text (Fixed on top, disappears at end) -->
      <div 
        ref="textRef"
        class="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none"
      >
        <h1 
          class="font-black text-[18vw] leading-none tracking-tighter text-transparent bg-clip-text bg-center bg-cover select-none font-dancuq"
          :style="{ 
            backgroundImage: `url('/properties/7.png')`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }"
        >
          KALIVA
        </h1>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (process.client) gsap.registerPlugin(ScrollTrigger);

const containerRef = ref<HTMLElement | null>(null);
const curtainRef = ref<HTMLElement | null>(null);
const finalImageRef = ref<HTMLElement | null>(null);
const textRef = ref<HTMLElement | null>(null);

let ctx: gsap.Context;

onMounted(() => {
  ctx = gsap.context(() => {
    if (!containerRef.value || !curtainRef.value || !finalImageRef.value || !textRef.value) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.value,
        start: "top top",
        end: "+=200%",
        scrub: true,
        pin: true,
      }
    });

    // Curtain Lift Animation
    // The curtain (gray bg) moves UP to reveal the image behind
    tl.to(curtainRef.value, {
      yPercent: -100,
      ease: "none", // Linear movement linked to scroll
      duration: 1
    }, 0); // Start at 0

    // Text Fade Out
    // Text fades out early so it's gone by the time the image is largely revealed
    tl.to(textRef.value, {
      opacity: 0,
      duration: 0.3, 
      ease: "power1.out"
    }, 0.1); // Start at 10% of scroll, gone by 40%

  }, containerRef.value || undefined);
});

onUnmounted(() => {
  ctx?.revert();
});
</script>

<style scoped>
/* Ensure the text stroke/clip works if needed, standard properties used inline */
</style>