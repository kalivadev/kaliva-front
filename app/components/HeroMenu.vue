<template>
  <div class="text-4xl space-y-6 text-center" @mouseleave="resetAll">
    <h1
        v-for="(link, index) in links"
        :key="index"
        ref="itemRefs"
        class="cursor-custom hover:font-bold"
        @mouseenter="handleHover(index)"
    >
      {{ link.label }}
    </h1>
  </div>
</template>
<script setup>
import gsap from 'gsap'

const links = [
  {label: 'a propos de kaliva', href: '#about'},
  {label: 'Investisseurs', href: '#investors'},
  {label: 'proprietaire', href: '#owners'},
  {label: 'contact', href: '#contact'}
]
const itemRefs = ref([])
let timeline = null
const handleHover = (hoveredIndex) => {
  if (timeline) timeline.kill()

  timeline = gsap.timeline()

  itemRefs.value.forEach((item, index) => {
    const distance = Math.abs(index - hoveredIndex)
    let scale = 1

    if (distance === 0) {
      scale = 1.3 // Hovered item
    }

    timeline.to(item, {
      scale,
      duration: 0.3,
      ease: "back.out(1.7)",
    }, 0)
  })
}

const resetAll = () => {
  if (timeline) timeline.kill()

  timeline = gsap.timeline()

  itemRefs.value.forEach((item) => {
    timeline.to(item, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    }, 0)
  })
}

</script>
