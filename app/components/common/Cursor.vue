<template>
  <div
      ref="cursorRef"
      class="fixed pointer-events-none z-50"
      :class="{ 'opacity-0': !isVisible }"
      style="transform-origin: center; top: 0; left: 0;"
  ></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { gsap } from 'gsap'

const cursorRef = ref(null)
const isVisible = ref(false)
const cursorClass =
    '.fixed.top-0.left-0.w-0.h-0.pointer-events-none.mix-blend-difference.transform.opacity-0'

const onMouseMove = (e) => {
  if (!cursorRef.value) return

  if (!isVisible.value) {
    isVisible.value = true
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

const handleEnter = (target) => {
  const fixedCursor = document.body.querySelector(cursorClass)
  if (fixedCursor) fixedCursor.style.display = 'none'

  const mouseEl = target.querySelector('.mouse')
  if (mouseEl) {
    let clonedMouse = mouseEl.cloneNode(true)
    clonedMouse.classList.remove('hidden')
    clonedMouse.classList.add('flex')
    cursorRef.value.innerHTML = ''
    cursorRef.value.appendChild(clonedMouse)
  }

  gsap.to(cursorRef.value, {
    // scale: 4,
    duration: 0.3,
    ease: 'power2.out',
  })
}

const handleLeave = () => {
  const fixedCursor = document.body.querySelector(cursorClass)
  if (fixedCursor) fixedCursor.style.display = 'block'

  cursorRef.value.innerHTML = ''
  gsap.to(cursorRef.value, {
    duration: 0.3,
    ease: 'power2.out',
  })
}

onMounted(async () => {
  document.addEventListener('mousemove', onMouseMove)

  await nextTick()
  const cursorTargets = document.querySelectorAll('[data-cursor="true"]')

  cursorTargets.forEach((el) => {
    el.addEventListener('mouseenter', () => handleEnter(el))
    el.addEventListener('mouseleave', handleLeave)
  })
})

onUnmounted(() => {
  document.removeEventListener('mousemove', onMouseMove)

  const cursorTargets = document.querySelectorAll('[data-cursor="true"]')
  cursorTargets.forEach((el) => {
    el.removeEventListener('mouseenter', handleEnter)
    el.removeEventListener('mouseleave', handleLeave)
  })
})
</script>
