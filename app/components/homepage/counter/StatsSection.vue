<script setup lang="ts">
import { ref, onMounted, onUnmounted, reactive } from 'vue';
import gsap from 'gsap';
import StatBlock from './StatBlock2.vue';

const mousePos = reactive({ x: 0, y: 0 });
const mouseRef = { x: 0, y: 0 };
const currentRef = { x: 0, y: 0 };

const sceneRef = ref<HTMLElement | null>(null);
const bgRef = ref<HTMLElement | null>(null);
const contentRef = ref<HTMLElement | null>(null);
const sectionRoot = ref<HTMLElement | null>(null);

let animId: number;
let isVisible = false;
let intersectionObs: IntersectionObserver | null = null;

const handleMouseMove = (e: MouseEvent) => {
  mouseRef.x = (e.clientX / window.innerWidth) - 0.5;
  mouseRef.y = (e.clientY / window.innerHeight) - 0.5;
};

const update = () => {
  // Skip computation when not visible
  if (!isVisible) {
    animId = requestAnimationFrame(update);
    return;
  }

  // Smooth LERP for fluid camera movement
  const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;
  currentRef.x = lerp(currentRef.x, mouseRef.x, 0.05);
  currentRef.y = lerp(currentRef.y, mouseRef.y, 0.05);
  
  const { x, y } = currentRef;
  mousePos.x = x;
  mousePos.y = y;

  // 1. Scene Rotation (Camera Tilt)
  if (sceneRef.value) {
    gsap.set(sceneRef.value, {
        rotateY: x * 6,   // Horizontal tilt
        rotateX: -y * 6,  // Vertical tilt
        transformPerspective: 1200
    });
  }

  // 2. Background Parallax (Deep Field)
  // if (bgRef.value) {
  //    gsap.set(bgRef.value, {
  //        x: -x * 80,
  //        y: -y * 80,
  //    });
  // }
  
  // 3. Foreground Pan (Camera Dolly)
  if (contentRef.value) {
      gsap.set(contentRef.value, {
         x: -x * 60,
         y: -y * 60
      });
  }

  animId = requestAnimationFrame(update);
};

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove);
  animId = requestAnimationFrame(update);

  // IntersectionObserver: pause parallax when section is not visible
  intersectionObs = new IntersectionObserver(
    (entries) => { isVisible = entries[0].isIntersecting; },
    { threshold: 0 }
  );
  if (sectionRoot.value) intersectionObs.observe(sectionRoot.value);
});

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove);
  cancelAnimationFrame(animId);
  if (intersectionObs) intersectionObs.disconnect();
});
</script>

<template>
  <section ref="sectionRoot" class="relative w-full h-full flex items-center justify-center z-10 pointer-events-none">
    <div class="relative w-full max-w-[1600px] h-[60vh] md:h-[70vh] flex flex-row justify-between items-center px-4 md:px-16">
      
      <!-- Lignes décoratives d'arrière-plan -->
      <div class="absolute top-0 bottom-0 left-[20%] w-[1px] bg-black/5 z-0" />
      <div class="absolute top-0 bottom-0 right-[30%] w-[1px] bg-black/5 z-0" />
    
    <!-- 
      3D Scene Container 
    -->
    <div 
      ref="sceneRef"
      class="relative w-full h-full flex items-center justify-center will-change-transform"
      style="transform-style: preserve-3d;"
    >
        
        

        <!-- Content Layer -->
        <div 
          ref="contentRef"
          class="relative z-10 w-full max-w-[1400px] h-[60vh] flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16"
          style="transform-style: preserve-3d;"
        >
          <!-- Connecting Data Line -->
          <div class="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#444444] to-transparent -z-10" 
               style="transform: translateZ(-50px);"
          />

          <!-- Stat Blocks -->
          <StatBlock 
              :value="98" 
              suffix="%" 
              label="EFFICIENCY" 
              subLabel="System optimizing throughput via neural architecture."
              :delay="0.2"
              :parallaxX="mousePos.x"
              :parallaxY="mousePos.y"
              :intensity="-40"
          />

          <!-- Middle Block Staggered -->
          <div class="md:-mt-24" style="transform-style: preserve-3d;"> 
             <StatBlock 
              :value="24" 
              suffix="HR" 
              label="LATENCY" 
              subLabel="Global synchronization achieved within target cycle."
              :delay="0.4"
              :parallaxX="mousePos.x"
              :parallaxY="mousePos.y"
              :intensity="40"
            />
          </div>

          <StatBlock 
              :value="100" 
              suffix="%" 
              label="SECURITY" 
              subLabel="Military-grade encryption protocols active."
              :delay="0.6"
              :parallaxX="mousePos.x"
              :parallaxY="mousePos.y"
              :intensity="-60"
          />

        </div>

    </div>
    
    <!-- Foreground Vignette -->
    <!-- <div class="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)] z-50" /> -->

    </div>

  </section>
</template>
