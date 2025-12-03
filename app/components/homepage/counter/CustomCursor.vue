<!-- components/CustomCursor.vue -->
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const x = ref(0);
const y = ref(0);
const isHovering = ref(false);

const updateMouse = (e: MouseEvent) => {
  x.value = e.clientX;
  y.value = e.clientY;
  
  // Détection simple si on survole un élément interactif
  const target = e.target as HTMLElement;
  isHovering.value = !!target.closest('a, button, [data-hover-trigger], .group');
};

onMounted(() => window.addEventListener('mousemove', updateMouse));
onUnmounted(() => window.removeEventListener('mousemove', updateMouse));
</script>

<template>
  <div 
    class="fixed top-0 left-0 w-8 h-8 rounded-full border border-black pointer-events-none z-[9999] mix-blend-difference transition-transform duration-200 ease-out flex items-center justify-center translate-x-[-50%] translate-y-[-50%]"
    :style="{ transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})` }"
  >
    <div 
      class="w-1 h-1 bg-black rounded-full transition-all duration-200"
      :class="{ 'opacity-0': isHovering }" 
    />
  </div>
</template>