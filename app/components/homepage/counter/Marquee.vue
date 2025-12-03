<!-- components/Marquee.vue -->
<script setup lang="ts">
defineProps({
  reverse: { type: Boolean, default: false },
  duration: { type: String, default: '20s' }
});
</script>

<template>
  <div class="marquee-container overflow-hidden whitespace-nowrap flex relative select-none">
    <div 
      class="marquee-content flex min-w-full gap-12 md:gap-20 items-center will-change-transform"
      :class="{ 'animate-scroll': !reverse, 'animate-scroll-reverse': reverse }"
      :style="{ animationDuration: duration }"
    >
      <!-- On répète le slot plusieurs fois pour garantir le loop sans coupure -->
      <slot />
      <slot />
      <slot />
      <slot />
    </div>
    
    <!-- Clone pour l'illusion d'infini -->
    <div 
      class="marquee-content flex min-w-full gap-12 md:gap-20 items-center will-change-transform absolute top-0 left-full"
      :class="{ 'animate-scroll': !reverse, 'animate-scroll-reverse': reverse }"
      :style="{ animationDuration: duration }"
    >
      <slot />
      <slot />
      <slot />
      <slot />
    </div>
  </div>
</template>

<style scoped>
.marquee-content {
  /* Assure que le contenu est traité par le GPU */
  transform: translateZ(0); 
}

@keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-100%); }
}

@keyframes scroll-reverse {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(0); }
}

.animate-scroll {
  animation: scroll linear infinite;
}
.animate-scroll-reverse {
  animation: scroll-reverse linear infinite;
}
</style>