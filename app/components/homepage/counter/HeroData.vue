<!-- components/HeroData.vue -->
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import StatBlock from './StatBlock.vue';

// Logique de souris "Lissée" (Smooth Lerp)
const mouseX = ref(0);
const mouseY = ref(0);
const targetX = ref(0);
const targetY = ref(0);
let animationFrameId: number;

const lerp = (start: number, end: number, factor: number) => {
  return start + (end - start) * factor;
};

const handleMouseMove = (e: MouseEvent) => {
  // Normaliser entre -0.5 et 0.5
  targetX.value = (e.clientX / window.innerWidth) - 0.5;
  targetY.value = (e.clientY / window.innerHeight) - 0.5;
};

const animate = () => {
  // Facteur 0.1 pour un lissage très doux
  mouseX.value = lerp(mouseX.value, targetX.value, 0.1);
  mouseY.value = lerp(mouseY.value, targetY.value, 0.1);
  animationFrameId = requestAnimationFrame(animate);
};

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove);
  animate();
});

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove);
  cancelAnimationFrame(animationFrameId);
});
</script>

<template>
  <section class="relative w-full h-full flex items-center justify-center z-10 pointer-events-none">
    <div class="relative w-full max-w-[1600px] h-[60vh] md:h-[70vh] flex flex-row justify-between items-center px-4 md:px-16">
      
      <!-- Lignes décoratives d'arrière-plan -->
      <div class="absolute top-0 bottom-0 left-[20%] w-[1px] bg-black/5 z-0" />
      <div class="absolute top-0 bottom-0 right-[30%] w-[1px] bg-black/5 z-0" />

      <!-- Les éléments doivent avoir pointer-events-auto pour l'interaction -->
      <div class="pointer-events-auto">
        <StatBlock 
          :value="98" 
          suffix="%" 
          label="performance" 
          subLabel="taux de validation des transactions."
          align="left"
          :delay="0.2"
          :parallaxX="mouseX"
          :parallaxY="mouseY"
          :intensity="-30"
        />
      </div>

      <div class="pointer-events-auto font-syne font-bold">
         <StatBlock 
          :value="24" 
          suffix="h" 
          label="rapidité" 
          subLabel="délai moyen de traitement global."
          align="center"
          :delay="0.4"
          :parallaxX="mouseX"
          :parallaxY="mouseY"
          :intensity="40"
          variant="outline"
        />
      </div>

      <div class="pointer-events-auto">
        <StatBlock 
          :value="100" 
          suffix="%" 
          label="fiabilité" 
          subLabel="transactions entièrement sécurisées."
          align="right"
          :delay="0.6"
          :parallaxX="mouseX"
          :parallaxY="mouseY"
          :intensity="-60"
        />
      </div>

    </div>
  </section>
</template>