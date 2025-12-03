<template>
  <button
    ref="btnRef"
    class="group relative flex items-center justify-center px-12 py-6 rounded-full border border-white/20 bg-transparent overflow-hidden hover:border-white/60 transition-colors duration-500"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <div
      class="absolute inset-0 bg-[#D4AF37] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
    ></div>
    <span
      ref="textRef"
      class="relative z-10 font-sans text-xs tracking-[0.3em] font-semibold text-white group-hover:text-black transition-colors duration-300 uppercase"
    >
      <slot></slot>
    </span>
  </button>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';

const btnRef = ref<HTMLButtonElement | null>(null);
const textRef = ref<HTMLSpanElement | null>(null);

let xTo: gsap.QuickToFunc;
let yTo: gsap.QuickToFunc;
let textXTo: gsap.QuickToFunc;
let textYTo: gsap.QuickToFunc;

onMounted(() => {
  if (!btnRef.current || !textRef.current) return;

  xTo = gsap.quickTo(btnRef.current, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
  yTo = gsap.quickTo(btnRef.current, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });
  textXTo = gsap.quickTo(textRef.current, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
  textYTo = gsap.quickTo(textRef.current, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });
});

const handleMouseMove = (e: MouseEvent) => {
  if (!btnRef.current) return;
  
  const { clientX, clientY } = e;
  const { left, top, width, height } = btnRef.current.getBoundingClientRect();
  const x = clientX - (left + width / 2);
  const y = clientY - (top + height / 2);

  // Magnetic pull strength
  if (xTo) xTo(x * 0.3);
  if (yTo) yTo(y * 0.3);
  // Text moves slightly more for parallax depth
  if (textXTo) textXTo(x * 0.1);
  if (textYTo) textYTo(y * 0.1);
};

const handleMouseLeave = () => {
  if (xTo) xTo(0);
  if (yTo) yTo(0);
  if (textXTo) textXTo(0);
  if (textYTo) textYTo(0);
};
</script>
