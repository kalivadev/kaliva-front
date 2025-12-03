<!-- components/StatBlock.vue -->
<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import Counter from './Counter.vue';

const props = defineProps<{
  value: number;
  suffix: string;
  label: string;
  subLabel: string;
  align: 'left' | 'right' | 'center';
  delay: number;
  variant?: 'filled' | 'outline';
  parallaxX: number; // Valeur de -0.5 à 0.5 reçue du parent
  parallaxY: number;
  intensity?: number;
}>();

// Facteur d'intensité (par défaut 20)
const intensity = props.intensity || 20;

// Calcul de la position avec un "Lerp" simulé via CSS transition ou computed direct
// Ici on utilise un style réactif direct pour la fluidité, le lissage est fait dans le parent
const transformStyle = computed(() => {
  const x = props.parallaxX * intensity;
  const y = props.parallaxY * intensity;
  return {
    transform: `translate3d(${x}px, ${y}px, 0)`,
  };
});

// Gestion de l'apparition
const isVisible = ref(false);
onMounted(() => {
  setTimeout(() => isVisible.value = true, 100);
});
</script>

<template>
  <div 
    class="stat-block transition-transform duration-100 ease-out will-change-transform z-10"
    :style="transformStyle"
  >
    <div 
      class="flex flex-col relative opacity-0 transition-opacity duration-1000"
      :class="[
        align === 'right' ? 'items-end text-right' : 
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        { 'opacity-100': isVisible }
      ]"
      :style="{ transitionDelay: `${delay}s` }"
    >
      <div class="group cursor-default relative">
        
        <!-- Animated Line -->
        <div 
          class="h-[1px] bg-black mb-2 opacity-30 origin-left transform scale-x-0 transition-transform duration-1000 ease-out"
          :class="{ 'scale-x-100': isVisible }"
          :style="{ transitionDelay: `${delay + 0.2}s`, transformOrigin: align === 'right' ? 'right' : 'left' }"
          style="width: 100%;"
        />

        <!-- Label -->
        <h4 class="font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] mb-1 text-gray-500 font-bold">
          {{ label }}
        </h4>

        <!-- Huge Number -->
        <div 
          class="display-font text-[12vw] md:text-[8vw] leading-[0.85] font-bold tracking-tighter select-none transition-all duration-300"
          :class="[
            variant === 'outline' 
              ? 'text-transparent stroke-text group-hover:text-black' 
              : 'text-black group-hover:opacity-70'
          ]"
        >
          <div class="flex items-baseline">
            <Counter :to="value" :duration="2000" :delay="delay + 0.5" />
            <span class="text-[0.4em] ml-1">{{ suffix }}</span>
          </div>
        </div>

        <!-- Description -->
        <p 
          class="font-sans text-xs md:text-sm max-w-[200px] mt-2 font-medium text-gray-800 opacity-0 translate-y-2 transition-all duration-700"
          :class="{ '!opacity-100 !translate-y-0': isVisible }"
          :style="{ transitionDelay: `${delay + 0.8}s` }"
        >
          {{ subLabel }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stroke-text {
  -webkit-text-stroke: 1px black;
}
@media (min-width: 768px) {
  .stroke-text {
    -webkit-text-stroke: 2px black;
  }
}
</style>