<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';

const props = defineProps({
  to: { type: Number, required: true },
  duration: { type: Number, default: 2000 },
  delay: { type: Number, default: 0 },
});

const displayValue = ref(0);

// Fonction d'animation simple (Ease Out Cubic)
const animateValue = (start: number, end: number, duration: number) => {
  let startTimestamp: number | null = null;
  const step = (timestamp: number) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    
    // Ease Out Cubic: 1 - pow(1 - x, 3)
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    
    const current = start + (end - start) * easeProgress;
    displayValue.value = Number.isInteger(end) ? Math.round(current) : Number(current.toFixed(1));

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      displayValue.value = end;
    }
  };
  window.requestAnimationFrame(step);
};

onMounted(() => {
  setTimeout(() => {
    animateValue(0, props.to, props.duration);
  }, props.delay * 1000);
});
</script>

<template>
  <span>{{ displayValue }}</span>
</template>