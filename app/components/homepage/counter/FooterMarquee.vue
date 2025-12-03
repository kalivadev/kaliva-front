<template>
  <section 
    class="relative py-3 md:py-4 bg-[#111] text-[#eaeaea] overflow-hidden w-full" 
    data-hover-trigger
  >
    <div class="absolute top-0 w-full h-px bg-white/10" />
    
    <ParallaxText :base-velocity="1.5">
      <span class="display-font text-[3vh] md:text-[4vh] font-medium uppercase tracking-tight flex items-center">
        Rejoignez nous <Separator />
        Rejoignez nous <Separator />
        Rejoignez nous <Separator />
      </span>
    </ParallaxText>
  </section>
</template>

<script setup>
import ParallaxText from './ParallaxText.vue'

const Separator = () => h('span', { 
  class: 'mx-8 md:mx-12 font-light opacity-50 inline-block transform scale-y-125' 
}, [
  '|',
  h('span', { class: 'ml-2' }, '|')
])
</script>
