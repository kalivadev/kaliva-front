<template>
  <div class="text-4xl space-y-6 text-center text-foreground hover:text-foreground/50" @mouseleave="resetAll">
    <AnimatedContent :delay="0.4 + index * 0.1" v-for="(link, index) in links" :key="index">
      <h1
          ref="itemRefs"
          class="cursor-custom hover:font-bold cursor-target px-8 w-fit mx-auto hover:text-foreground"
          @mouseenter="handleHover(index)"

      >
        <a :href="link.href">
          {{ link.label }}
        </a>
      </h1>
    </AnimatedContent>
  </div>
</template>
<script setup>
import gsap from 'gsap'
import AnimatedContent from '~/components/AnimatedContent/AnimatedContent.vue'

const links = [
  {label: 'a propos de kaliva', href: '#about'},
  {label: 'Investisseurs', href: '#investors'},
  {label: 'proprietaire', href: '/property'},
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
      duration: 1,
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
