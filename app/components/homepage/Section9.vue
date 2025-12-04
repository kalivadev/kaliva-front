<template>
  <section ref="sectionRef" class="w-full hidden md:block h-screen rounded-[32px] flex items-center justify-center overflow-hidden bg-[#333333] relative z-10">
    <!-- Mask Container -->
    <div ref="maskRef" class="relative w-full h-full flex items-center justify-center overflow-hidden clip-init">
      
      <!-- The Image -->
      <img 
        ref="imageRef"
        src="/properties/7.png" 
        class="w-full h-full object-cover origin-center will-change-transform" 
        alt="property"
      >

      <!-- Light Sweep Effect -->
      <div 
        ref="shineRef"
        class="absolute top-0 left-0 w-[200%] h-full bg-gradient-to-r from-transparent via-[#333333]/20 to-transparent -skew-x-12 pointer-events-none z-20"
        style="transform: translateX(-100%)"
      ></div>

      <!-- Vignette Overlay for Depth -->
      <div class="absolute inset-0 bg-radial-gradient from-transparent to-[#333333]/30 pointer-events-none z-10"></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref<HTMLElement | null>(null);
const imageRef = ref<HTMLElement | null>(null);
const maskRef = ref<HTMLElement | null>(null);
const shineRef = ref<HTMLElement | null>(null);

onMounted(() => {
  if (!sectionRef.value || !imageRef.value || !maskRef.value || !shineRef.value) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.value,
      start: "top 80%", // Start a bit earlier
      end: "bottom top",
      toggleActions: "play none none reverse"
    }
  });

  // Initial State
  gsap.set(maskRef.value, { 
    clipPath: 'inset(45% 10% 45% 10% round 10px)', // Small strip in center
    autoAlpha: 1
  });
  gsap.set(imageRef.value, { 
    scale: 1.6,
    filter: 'blur(20px) brightness(0.5) grayscale(100%)'
  });
  gsap.set(shineRef.value, { x: '-100%' });

  // The "Legendary" Reveal Sequence
  tl
    // 1. The "Explosion" / Open Up
    .to(maskRef.value, {
      clipPath: 'inset(0% 0% 0% 0% round 32px)',
      duration: 1.8,
      ease: "expo.inOut",
    })
    // 2. The Image Focus (starts slightly before mask finishes)
    .to(imageRef.value, {
      scale: 1,
      filter: 'blur(0px) brightness(1) grayscale(0%)',
      duration: 2,
      ease: "power3.out",
    }, "-=1.4")
    // 3. The Light Sweep (The "Sheen")
    .to(shineRef.value, {
      x: '50%', // Move across
      duration: 1.5,
      ease: "power2.inOut",
      opacity: 0
    }, "-=1.5");

  // Parallax Effect (Separate Trigger)
  gsap.to(imageRef.value, {
    y: '10%', // Subtle movement
    ease: "none",
    scrollTrigger: {
      trigger: sectionRef.value,
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  });
});
</script>

<style scoped>
.bg-radial-gradient {
  background: radial-gradient(circle, transparent 40%, rgba(51,51,51,0.6) 100%);
}
</style>