<template>
  <div ref="containerRef" class="relative h-[300vh] w-full bg-stone-900">
    <div class="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
      
      <!-- Layer 0: Blur Background (Context for the Text phase) -->
      <div class="absolute inset-0 z-0">
        <img 
          src="/properties/7.png" 
          alt="Blur Base" 
          class="w-full h-full object-cover blur-2xl opacity-40 grayscale"
        />
        <div class="absolute inset-0 bg-black/50" />
      </div>

      <!-- Layer 1: The Final Image (Revealed in Phase 2) -->
      <div 
        ref="finalImageRef"
        class="absolute inset-0 z-10 opacity-0"
        style="transform: scale(1.5)"
      >
        <img 
           src="/properties/7.png" 
           alt="Final Reveal" 
           class="w-full h-full object-cover"
        />
      </div>

      <!-- Layer 2: The Text Mask (Phase 1) -->
      <div 
        ref="textMaskRef"
        class="relative z-20 flex flex-col items-center justify-center pointer-events-none"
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
        
        <!-- Subtitle inside the mask to share scale animation -->
        <!-- <div class="font-black text-[2.8vw] leading-none tracking-tighter text-transparent bg-clip-text bg-center bg-cover select-none font-syne uppercase"
          :style="{ 
            backgroundImage: `url('/properties/7.png')`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }">
          L'immobilier, approché différemment.
        </div> -->
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const containerRef = ref<HTMLElement | null>(null);
const textMaskRef = ref<HTMLElement | null>(null);
const finalImageRef = ref<HTMLElement | null>(null);

let ctx: gsap.Context;

onMounted(() => {
  ctx = gsap.context(() => {
    if (!containerRef.value || !textMaskRef.value || !finalImageRef.value) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.value,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      }
    });

    // Phase 1: Text Zoom In
    // Scale goes from 1 to 80 (massive)
    // Range: [0, 0.6]
    tl.to(textMaskRef.value, {
      scale: 80,
      duration: 0.6,
      ease: "none"
    }, 0);

    // Text Opacity
    // Range: [0.5, 0.6] -> 1 to 0
    tl.to(textMaskRef.value, {
      opacity: 0,
      duration: 0.1, // 0.6 - 0.5
      ease: "none"
    }, 0.5);

    // Phase 2: Image Opacity (The "Landing")
    // Range: [0.55, 0.6] -> 0 to 1
    tl.fromTo(finalImageRef.value, 
      { opacity: 0 },
      { opacity: 1, duration: 0.05, ease: "none" }, 
      0.55
    );

    // Image Scale
    // Range: [0.6, 1] -> 1.5 to 1
    tl.fromTo(finalImageRef.value,
      { scale: 1.5 },
      { scale: 1, duration: 0.4, ease: "none" },
      0.6
    );

  }, containerRef.value);
});

onUnmounted(() => {
  ctx?.revert();
});
</script>

<style scoped>
/* Ensure the text stroke/clip works if needed, standard properties used inline */
</style>