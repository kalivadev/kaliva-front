<template>
  <button
    ref="buttonRef"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
    :class="[
      'relative px-10 h-16 rounded-full text-xl font-medium tracking-wider transition-colors duration-300 overflow-hidden group',
      variant === 'solid' ? 'bg-white text-black hover:bg-gray-200' : 'border border-black text-black hover:bg-black hover:text-white',
      $attrs.class
    ]"
  >
    <span ref="textRef" class="relative z-10 inline-block">
      <slot></slot>
    </span>
    <!-- Hover fill effect for outlined variant -->
    <div
      v-if="variant === 'outlined'"
      class="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out -z-0"
    />
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import gsap from 'gsap';

interface Props {
  variant?: 'solid' | 'outlined';
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'solid'
});

const buttonRef = ref<HTMLButtonElement | null>(null);
const textRef = ref<HTMLSpanElement | null>(null);

const handleMouseMove = (e: MouseEvent) => {
  if (!buttonRef.value || !textRef.value) return;

  const { clientX, clientY } = e;
  const { left, top, width, height } = buttonRef.value.getBoundingClientRect();
  
  const x = (clientX - (left + width / 2)) * 0.35; // Strength of magnet
  const y = (clientY - (top + height / 2)) * 0.35;

  gsap.to(buttonRef.value, {
    x: x,
    y: y,
    duration: 1,
    ease: "power3.out"
  });

  gsap.to(textRef.value, {
    x: x * 0.5,
    y: y * 0.5,
    duration: 1,
    ease: "power3.out"
  });
};

const handleMouseLeave = () => {
  if (!buttonRef.value || !textRef.value) return;

  gsap.to([buttonRef.value, textRef.value], {
    x: 0,
    y: 0,
    duration: 1,
    ease: "elastic.out(1, 0.3)"
  });
};
</script>
