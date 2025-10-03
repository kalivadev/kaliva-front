<template>
  <div
      ref="cursorRef"
      class="fixed w-3 h-3 bg-white rounded-full pointer-events-none z-50 flex mix-blend-difference"
      :class="{ 'opacity-0': !isVisible }"
      style="transform-origin: center; top:0; left:0;"
  ></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

const cursorRef = ref(null)
const isClient = ref(false)
const isVisible = ref(false)

const onMouseMove = (e) => {
  if (cursorRef.value) {
    // Show cursor on first mouse movement
    if (!isVisible.value) {
      isVisible.value = true
      // Set initial position without animation
      gsap.set(cursorRef.value, {
        x: e.clientX - 6,
        y: e.clientY - 6,
      })
    } else {
      gsap.to(cursorRef.value, {
        x: e.clientX - 6,
        y: e.clientY - 6,
        duration: 0.2,
        ease: 'power2.out',
      })
    }
  }
}

const onMouseEnter = (e) => {
  if (e.target.dataset.cursor == 'true') {
    gsap.to(cursorRef.value, {scale: 4, duration: 0.3, ease: 'power2.out'})
  }
}

const onMouseLeave = (e) => {
  if (e.target.dataset.cursor == 'true') {
    gsap.to(cursorRef.value, {scale: 1, duration: 0.3, ease: 'power2.out'})
  }
}

onMounted(() => {
  isClient.value = true
  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseover', onMouseEnter, true)
  document.addEventListener('mouseout', onMouseLeave, true)
})

onUnmounted(() => {
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseover', onMouseEnter, true)
  document.removeEventListener('mouseout', onMouseLeave, true)
})
</script>
