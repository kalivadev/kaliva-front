<template>
  <div
    class="absolute top-1/2 left-1/2 pointer-events-auto flex items-center justify-center"
    :style="{
      width: `${size}px`,
      height: `${size}px`,
      marginLeft: `-${size / 2}px`,
      marginTop: `-${size / 2}px`,
      transform: `rotate(${angle + visualOffset}deg) translate(${radius}px) rotate(${-(angle + visualOffset)}deg)`
    }"
    @click="$emit('click')"
  >
    <!-- Icon Bubble -->
    <div
      class="relative flex items-center justify-center rounded-full transition-all duration-500 border border-neutral-100 cursor-pointer"
      :class="[
        isActive 
          ? 'bg-black text-white shadow-2xl scale-110 md:scale-125 z-10' 
          : 'bg-gradient-to-br from-neutral-50 to-neutral-200 border border-neutral-300 text-neutral-500 shadow-[2px_2px_4px_rgba(0,0,0,0.1),inset_1px_1px_1px_rgba(255,255,255,1)] rounded-full hover:border-neutral-400'
      ]"
      :style="{ rotate: `${textRotation}deg` }"
      @mouseenter="hover = true"
      @mouseleave="hover = false"
    >
      <!-- Pulse Effect for Active -->
      <div
        v-if="isActive"
        class="absolute inset-0 rounded-full border border-black opacity-30 animate-pulse-ring"
      ></div>

      <div :style="{ width: `${size}px`, height: `${size}px` }" class="flex items-center justify-center p-[25%] transition-transform duration-300" :class="{ 'scale-110': hover && !isActive, 'scale-95': activeClick }">
        <component 
            :is="step.icon" 
            class="w-full h-full transition-colors duration-300" 
            :class="isActive ? 'text-white' : 'text-neutral-400'" 
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

const props = defineProps<{
  step: any;
  angle: number;
  radius: number;
  size: number;
  isActive: boolean;
  layout: 'mobile' | 'desktop';
  globalRotation: number;
}>();

defineEmits(['click']);

const hover = ref(false);
const activeClick = ref(false);

const visualOffset = computed(() => {
  // Desktop: Center is Left (x=0). We want Active (index 0) at 0 deg (3 o'clock).
  // Mobile: Center is Bottom (y=100%). We want Active at -90 deg (12 o'clock).
  return props.layout === 'mobile' ? -90 : 0;
});

// Inverse rotation for the icon itself to keep it upright
const textRotation = computed(() => {
  return (props.globalRotation + props.angle + visualOffset.value) * -1;
});
</script>

<style scoped>
@keyframes pulse-ring {
  0% { transform: scale(1); opacity: 0.3; }
  100% { transform: scale(1.5); opacity: 0; }
}
.animate-pulse-ring {
  animation: pulse-ring 1.5s infinite;
}
</style>
