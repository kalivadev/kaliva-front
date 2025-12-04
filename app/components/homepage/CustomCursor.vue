<template>
  <div 
    ref="cursorRef" 
    class="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden md:block"
  ></div>
  <div 
    ref="followerRef" 
    class="fixed top-0 left-0 w-8 h-8 border border-white rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-colors duration-300 hidden md:block"
  ></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import gsap from 'gsap';

const cursorRef = ref<HTMLDivElement | null>(null);
const followerRef = ref<HTMLDivElement | null>(null);
const isHovering = ref(false);

const onMouseMove = (e: MouseEvent) => {
  if (cursorRef.value) {
    gsap.to(cursorRef.value, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1,
      ease: 'power2.out'
    });
  }
  if (followerRef.value) {
    gsap.to(followerRef.value, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.4,
      ease: 'power3.out'
    });
  }
};

const onHoverStart = () => {
  isHovering.value = true;
};

const onHoverEnd = () => {
  isHovering.value = false;
};

watch(isHovering, (newVal) => {
  if (newVal) {
    gsap.to(followerRef.value, { scale: 3, opacity: 0.5, mixBlendMode: 'difference', backgroundColor: 'white' });
    gsap.to(cursorRef.value, { opacity: 0 });
  } else {
    gsap.to(followerRef.value, { scale: 1, opacity: 1, mixBlendMode: 'normal', backgroundColor: 'transparent' });
    gsap.to(cursorRef.value, { opacity: 1 });
  }
});

onMounted(() => {
  window.addEventListener('mousemove', onMouseMove);
  
  // Add hover listeners to clickable elements
  // We might need to re-attach these if the DOM changes, or use event delegation.
  // For now, we'll attach to existing elements and set up a MutationObserver if needed, 
  // but standard practice is often just delegating or attaching to common selectors.
  // A simple approach for Vue is to use event delegation on the body or just attach to current elements.
  // Let's stick to the React implementation's logic but maybe make it more robust if possible.
  // Actually, event delegation is better.
  
  const addListeners = () => {
      const clickables = document.querySelectorAll('a, button, .cursor-pointer');
      clickables.forEach(el => {
        el.addEventListener('mouseenter', onHoverStart);
        el.addEventListener('mouseleave', onHoverEnd);
      });
  };

  addListeners();

  // Optional: Observe DOM changes to add listeners to new elements
  const observer = new MutationObserver((mutations) => {
      addListeners();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  onUnmounted(() => {
    window.removeEventListener('mousemove', onMouseMove);
    const clickables = document.querySelectorAll('a, button, .cursor-pointer');
    clickables.forEach(el => {
      el.removeEventListener('mouseenter', onHoverStart);
      el.removeEventListener('mouseleave', onHoverEnd);
    });
    observer.disconnect();
  });
});
</script>
