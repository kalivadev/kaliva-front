<template>
  <header class="relative pt-3 pb-1 md:pt-4 md:pb-2 bg-transparent overflow-hidden z-20 w-full">
    <ParallaxText :base-velocity="-2">
      <LogoSVG />
    </ParallaxText>
  </header>
</template>

<script setup>
import ParallaxText from './ParallaxText.vue'
import LogoSVG from './LogoSVG.vue'
</script>
