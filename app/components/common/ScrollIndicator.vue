<template>
  <div 
    ref="container"
    class="fixed bottom-8 right-2 md:bottom-12 md:right-8 z-50 flex flex-col items-center justify-end w-12 h-24 md:w-24 md:h-40 mix-blend-difference pointer-events-none scale-75 md:scale-100"
  >
    <!-- SCROLL INDICATOR -->
    <div ref="scrollContainer" class="absolute bottom-0 flex flex-col items-center gap-3 w-full">
       <span 
         ref="scrollText"
         class="text-[10px] tracking-[0.3em] text-white font-medium uppercase [writing-mode:vertical-rl]"
       >
         scroll
       </span>
       <div ref="scrollLine" class="h-16 w-[1px] bg-white/30 overflow-hidden relative">
          <div ref="lineInner" class="absolute top-0 left-0 w-full h-full bg-white"></div>
       </div>
    </div>

    <!-- BACK TO TOP BUTTON (Magnetic Area) -->
    <div 
        ref="buttonContainer"
        @mousemove="handleMouseMove"
        @mouseleave="handleMouseLeave"
        @click="scrollToTop"
        class="absolute bottom-0 w-24 h-24 flex items-center justify-center pointer-events-none cursor-pointer" 
    >
      <!-- Button -->
      <button
        ref="button"
        class="w-14 h-14 bg-white rounded-full flex items-center justify-center scale-0"
        aria-label="Back to top"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="text-black">
          <path d="M12 19V5M12 5L5 12M12 5L19 12" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, onBeforeUnmount } from 'vue';
import gsap from 'gsap';

const props = defineProps<{
  isBottom: boolean;
}>();

const emit = defineEmits<{
  (e: 'scrollToTop'): void;
}>();

const container = ref<HTMLElement | null>(null);
const scrollContainer = ref<HTMLElement | null>(null);
const scrollText = ref<HTMLElement | null>(null);
const scrollLine = ref<HTMLElement | null>(null);
const lineInner = ref<HTMLElement | null>(null);
const buttonContainer = ref<HTMLElement | null>(null);
const button = ref<HTMLElement | null>(null);

const scrollToTop = () => {
  emit('scrollToTop');
};

const handleMouseMove = (e: MouseEvent) => {
  if (!props.isBottom || !button.value) return;
  const target = e.currentTarget as HTMLElement;
  const { left, top, width, height } = target.getBoundingClientRect();
  const x = (e.clientX - left - width / 2) * 0.5;
  const y = (e.clientY - top - height / 2) * 0.5;

  gsap.to(button.value, { x, y, duration: 0.3 });
};

const handleMouseLeave = () => {
  if (!button.value) return;
  gsap.to(button.value, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
};

const updateState = (isBottom: boolean) => {
    // Kill existing tweens to avoid conflicts
    const elementsToKill = [
        scrollText.value, 
        scrollLine.value, 
        lineInner.value, 
        buttonContainer.value,
        button.value
    ].filter(el => el !== null);

    gsap.killTweensOf(elementsToKill);

    const tl = gsap.timeline();

    if (isBottom) {
      // --------------------------------------------------------
      // MODE: BACK TO TOP BUTTON
      // --------------------------------------------------------
      
      // 1. Hide Scroll Indicator
      tl.to(scrollText.value, { opacity: 0, y: 20, duration: 0.3, ease: "power2.in" }, 0)
        .to(scrollLine.value, { height: 0, opacity: 0, duration: 0.3, ease: "power2.in" }, 0)
        .set(scrollContainer.value, { pointerEvents: "none" }); // Disable interactions

      // 2. Show Button Container
      tl.set(buttonContainer.value, { pointerEvents: "auto" }, 0.1)
        .fromTo(button.value, 
            { scale: 0, rotation: -90 }, 
            { scale: 1, rotation: 0, opacity: 1, duration: 0.8, ease: "elastic.out(1, 0.5)" }, 
            0.2
        );

    } else {
      // --------------------------------------------------------
      // MODE: SCROLL INDICATOR
      // --------------------------------------------------------
      
      // 1. Hide Button
      tl.to(button.value, { scale: 0, opacity: 0, duration: 0.3, ease: "power2.in" }, 0)
        .set(buttonContainer.value, { pointerEvents: "none" });

      // 2. Show Scroll Indicator
      tl.set(scrollContainer.value, { pointerEvents: "none" }, 0.1) // Keep it non-interactive
        .to(scrollLine.value, { height: "4rem", opacity: 1, duration: 0.5, ease: "power3.out" }, 0.2)
        .to(scrollText.value, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0.3);

      // 3. Start Stream Animation (Loop)
      if (lineInner.value) {
          gsap.fromTo(lineInner.value,
            { y: "-100%" },
            { y: "100%", duration: 1.5, repeat: -1, ease: "power2.inOut" }
          );
      }
    }
};

onMounted(() => {
  // 1. Initial Idle Float for Container
  if (container.value) {
    gsap.to(container.value, {
      y: 15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }
  
  // Set initial state
  updateState(props.isBottom);
});

watch(() => props.isBottom, (newVal) => {
  updateState(newVal);
});

onBeforeUnmount(() => {
  const elements = [
      container.value,
      scrollText.value, 
      scrollLine.value, 
      lineInner.value, 
      buttonContainer.value,
      button.value
  ];
  gsap.killTweensOf(elements);
});
</script>

<style scoped>
</style>
