<template>
  <div class="perspective-1000 group cursor-pointer w-64 h-16 relative flex items-center justify-center">
    
    <!-- Layer 3 (Bottom) - The Shadow/Echo -->
    <div class="absolute inset-0 bg-[#333333] rounded-full border border-neutral-700 flex items-center justify-center animate-rift-bottom">
       <span class="text-neutral-500 font-bold tracking-widest opacity-50">KΛLIVΛ</span>
    </div>

    <!-- Layer 2 (Middle) - The Structure -->
    <div class="absolute inset-0 bg-[#1a1a1a] rounded-full border border-neutral-600 flex items-center justify-center shadow-xl animate-rift-middle">
       <!-- Grid pattern -->
       <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:10px_10px] rounded-full" />
    </div>

    <!-- Layer 1 (Top) - The Interface -->
    <button class="relative w-full h-full bg-black rounded-full border border-neutral-800 transition-colors duration-300 overflow-hidden animate-rift-top">
      
      <!-- Content -->
      <div class="absolute inset-0 flex items-center justify-center gap-3 bg-gradient-to-br from-[#000000] to-[#333333]">
        <div class="w-2 h-2 bg-white rotate-45 group-hover:rotate-180 transition-transform duration-700" />
        <span class="font-semibold text-sm tracking-[0.25em] text-white font-dancuq">
          rejoindre KALIVA
        </span>
        <div class="w-2 h-2 bg-white rotate-45 group-hover:-rotate-180 transition-transform duration-700" />
      </div>
      
      <!-- Sheen -->
      <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
    </button>

  </div>
</template>

<style scoped>
.perspective-1000 {
  perspective: 1000px;
}

/* Simulate the 3D Rift Effect */
@keyframes rift-bottom {
  0%, 100% { transform: translateZ(0) translateY(0) scale(0.95); opacity: 0.4; }
  50% { transform: translateZ(-25px) translateY(12px) scale(0.9); opacity: 0.2; }
}

@keyframes rift-middle {
  0%, 100% { transform: translateZ(0) translateY(0) scale(0.98); }
  50% { transform: translateZ(-12px) translateY(6px) scale(0.96); }
}

@keyframes rift-top {
  0%, 100% { transform: translateZ(0) translateY(0); }
  50% { transform: translateZ(10px) translateY(-4px); }
}

@keyframes shimmer {
  0% { transform: translateX(-150%) skewX(-15deg); }
  100% { transform: translateX(150%) skewX(-15deg); }
}

.animate-rift-bottom {
  animation: rift-bottom 5s ease-in-out infinite;
  will-change: transform, opacity;
}

.animate-rift-middle {
  animation: rift-middle 5s ease-in-out infinite;
  will-change: transform;
}

.animate-rift-top {
  animation: rift-top 5s ease-in-out infinite;
  will-change: transform;
}

/* Correctly target the element when the group (parent) is hovered */
.group:hover .group-hover\:animate-shimmer {
  animation: shimmer 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
</style>
