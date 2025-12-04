<template>
  <div class="fixed inset-0 pointer-events-none z-[9000] opacity-[0.05] mix-blend-overlay">
    <svg class="w-full h-full">
      <filter id="noiseFilter">
        <feTurbulence 
          type="fractalNoise" 
          baseFrequency="0.6" 
          stitchTiles="stitch" 
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#noiseFilter)" />
    </svg>
  </div>
</template>

<script setup lang="ts">
// No script needed for this static component
</script>
