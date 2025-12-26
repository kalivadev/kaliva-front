<template>
  <div ref="containerRef" class="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-white">
    <!-- Dynamic Light Beam -->
    <div
      ref="lightRef"
      class="absolute -inset-[50%] opacity-20"
      :style="{
        background: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.03) 0%, transparent 60%)',
        filter: 'blur(100px)'
      }"
    ></div>

    <!-- Architectural Lines -->
    <div class="absolute inset-0 z-0 opacity-[0.07]">
      <div class="decor-line-v absolute left-1/4 top-0 w-[1px] h-full bg-black scale-y-0 origin-top" />
      <div class="decor-line-v absolute right-1/4 top-0 w-[1px] h-full bg-black scale-y-0 origin-top" />
      <div class="decor-line-h absolute left-0 top-1/3 w-full h-[1px] bg-black scale-x-0 origin-left" />
      <div class="decor-line-h absolute left-0 top-2/3 w-full h-[1px] bg-black scale-x-0 origin-left" />
    </div>

    <!-- Floating Crosshairs -->
    <div class="absolute inset-0 z-0">
      <div v-for="(pos, i) in crosshairPositions" :key="i" class="parallax-decor absolute opacity-0 will-change-transform" :style="pos">
        <div class="parallax-decor-inner relative w-6 h-6">
          <div class="absolute top-1/2 left-0 w-full h-[1px] bg-black/40" />
          <div class="absolute left-1/2 top-0 w-[1px] h-full bg-black/40" />
          <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-black/60" />
        </div>
      </div>
    </div>

    <!-- Main Pattern -->
    <div
      ref="patternRef"
      class="absolute inset-[-10%] z-0"
      :style="{
        backgroundImage: `url(&quot;data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Quicksand' font-weight='700' font-size='4' fill='%23000' opacity='0.08'%3EKA%3C/text%3E%3C/svg%3E&quot;)`,
        backgroundSize: '120px 120px',
        maskImage: 'radial-gradient(circle at center, transparent 10%, black 90%)',
        WebkitMaskImage: 'radial-gradient(circle at center, transparent 10%, black 90%)',
      }"
    ></div>

    <!-- Subtle Grid Overlay -->
    <div
      class="absolute inset-0 opacity-[0.02]"
      :style="{
        backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
        backgroundSize: '100px 100px'
      }"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';

const containerRef = ref<HTMLElement | null>(null);
const patternRef = ref<HTMLElement | null>(null);
const lightRef = ref<HTMLElement | null>(null);

const crosshairPositions = [
  { top: '12%', left: '18%' },
  { top: '22%', right: '12%' },
  { bottom: '25%', left: '14%' },
  { bottom: '18%', right: '22%' },
  { top: '45%', left: '5%' },
  { bottom: '45%', right: '5%' }
];

let handleMouseMove: (e: MouseEvent) => void;

onMounted(() => {
  // Use context for easier cleanup
  const ctx = gsap.context(() => {
    // Reveal Container
    gsap.fromTo(containerRef.value,
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: "expo.out" }
    );

    // Reveal Architectural Lines
    gsap.to(".decor-line-v", { scaleY: 1, duration: 1.5, ease: "expo.out", stagger: 0.15, delay: 0.2 });
    gsap.to(".decor-line-h", { scaleX: 1, duration: 1.5, ease: "expo.out", delay: 0.4 });
    
    // Reveal Crosshairs
    gsap.to(".parallax-decor", { opacity: 0.4, duration: 1.5, stagger: 0.1, delay: 0.5 });
  }, containerRef.value);

  handleMouseMove = (e: MouseEvent) => {
    const { clientX, clientY } = e;
    const xPos = (clientX / window.innerWidth - 0.5) * 20;
    const yPos = (clientY / window.innerHeight - 0.5) * 20;

    if (patternRef.value) {
      gsap.to(patternRef.value, {
        x: xPos,
        y: yPos,
        duration: 3,
        ease: "power2.out"
      });
    }

    if (lightRef.value) {
      gsap.to(lightRef.value, {
        x: xPos * 2,
        y: yPos * 2,
        duration: 5,
        ease: "power3.out"
      });
    }

    // Parallax logic for Crosshairs (stronger effect)
    gsap.to(".parallax-decor-inner", {
      x: xPos * 1.5, // slightly different multiplier
      y: yPos * 1.5,
      duration: 2,
      ease: "power2.out",
      stagger: 0.05
    });
  };

  window.addEventListener('mousemove', handleMouseMove);
});

onUnmounted(() => {
  // Simple listener cleanup, GSAP context cleanup would be automatic if we stored it, 
  // but for simple fire-and-forget entrance it's okay. 
  // Ideally store ctx if we wanted robust cleanup on unmount before animation finishes.
  if (handleMouseMove) {
    window.removeEventListener('mousemove', handleMouseMove);
  }
});
</script>
