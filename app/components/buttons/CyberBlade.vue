<script setup lang="ts">
import { Scissors } from 'lucide-vue-next';
</script>

<template>
  <button class="relative group h-26 w-84 bg-transparent outline-none isolate">
    
    <!-- Top Half -->
    <div class="absolute inset-x-0 top-0 h-[52%] bg-gradient-to-r from-neutral-900 to-black border-t border-x border-neutral-700/50 rounded-t-full z-20 overflow-hidden flex items-end justify-center pb-[2px] animate-slice-top">
      <!-- Slanted Cut Line visual -->
      <div class="absolute bottom-0 left-0 w-full h-[1px] bg-white/20 group-hover:bg-white transition-colors" />
      <span class="text-2xl tracking-[0.4em] text-white mb-2 group-hover:text-white transition-colors font-dancuq">rejoindre</span>
    </div>

    <!-- Bottom Half -->
    <div class="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-r from-black to-neutral-900 border-b border-x border-neutral-700/50 rounded-b-full z-20 overflow-hidden flex items-start justify-center pt-[2px] animate-slice-bottom">
       <!-- Slanted Cut Line visual -->
       <div class="absolute top-0 left-0 w-full h-[1px] bg-white/20 group-hover:bg-white transition-colors" />
       <span class="text-2xl font-bold tracking-[0.2em] text-white mt-2 group-hover:text-white transition-colors font-dancuq">KALIVA</span>
    </div>

    <!-- The Core (Revealed by Animation) -->
    <div class="absolute inset-0 bg-[#979797] z-10 flex items-center justify-between px-6 rounded-full animate-slice-reveal">
        <Scissors class="w-4 h-4 text-black animate-pulse" />
        <div class="h-[1px] flex-grow bg-black mx-2" />
        <span class="text-[15px] text-black tracking-widest">déverouiller</span>
    </div>

    <!-- Glitch Overlay -->
    <div class="absolute inset-0 bg-white/10 mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity duration-75 rounded-full" 
         :style="{ clipPath: 'polygon(20% 0, 80% 0, 100% 100%, 0% 100%)' }" />
    
  </button>
</template>

<style scoped>
@keyframes slice-top {
  0%, 100% { transform: translateY(0); }
  35%, 65% { transform: translateY(-18px); }
}

@keyframes slice-bottom {
  0%, 100% { transform: translateY(0); }
  35%, 65% { transform: translateY(18px); }
}

@keyframes slice-reveal {
  0%, 100% { opacity: 0; transform: scale(0.95); }
  35%, 65% { opacity: 1; transform: scale(1); }
}

.animate-slice-top {
  animation: slice-top 6s ease-in-out infinite;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.animate-slice-bottom {
  animation: slice-bottom 6s ease-in-out infinite;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.animate-slice-reveal {
  animation: slice-reveal 6s ease-in-out infinite;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Force open state on hover with smooth transition override */
.group:hover .animate-slice-top {
  transform: translateY(-18px) !important;
  animation-play-state: paused;
}

.group:hover .animate-slice-bottom {
  transform: translateY(18px) !important;
  animation-play-state: paused;
}

.group:hover .animate-slice-reveal {
  opacity: 1 !important;
  transform: scale(1) !important;
  animation-play-state: paused;
}
</style>
