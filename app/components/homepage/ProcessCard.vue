<template>
  <div 
    ref="wrapperRef"
    class="process-card-wrapper relative w-full md:w-[45vw] lg:w-[30vw] h-[50vh] md:h-[65vh] flex-shrink-0 mx-0 md:mx-[2vw] perspective-1000 mb-8 md:mb-0"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <div 
      ref="cardRef"
      class="w-full h-full relative preserve-3d group cursor-none"
    >
      <!-- Shadow -->
      <div class="hidden md:block absolute top-10 left-10 w-full h-full bg-black/10 blur-[40px] rounded-[30px] transform translate-z-[-20px]" />
      
      <!-- Card Content -->
      <div class="absolute inset-0 bg-white/80 backdrop-blur-xl border border-white/40 rounded-[30px] px-8 pt-6 pb-8 md:px-12 md:pt-8 md:pb-14 flex flex-col justify-between overflow-hidden transition-colors duration-500 group-hover:bg-white shadow-lg md:shadow-none">
          
          <!-- Ambient Gradient Background -->
          <div :class="['absolute -right-20 -top-20 w-64 h-64 rounded-full blur-[80px] opacity-40 group-hover:opacity-60 transition-opacity duration-500', step.color]" />
          
          <div class="relative z-10">
              <div class="flex justify-between items-start mb-4 md:mb-6">
                  <span class="font-display font-bold text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-br from-black to-gray-400">
                      {{ step.id }}
                  </span>
                  <div class="w-10 h-10 md:w-14 md:h-14 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300">
                      <component :is="step.icon" :size="32" :stroke-width="1.5" />
                  </div>
              </div>
              
              <h4 class="font-bold text-xs md:text-sm tracking-widest text-gray-400 mb-2">
                  {{ step.subtitle }}
              </h4>
              <h3 class="font-display font-bold text-2xl md:text-4xl leading-none mb-4 md:mb-6">
                  {{ step.title }}
              </h3>
          </div>

          <div class="relative z-10">
              <p class="text-gray-600 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                  {{ step.description }}
              </p>
              
              <div class="w-full h-px bg-gray-200 mb-6 origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 delay-100" />
              
              <div class="flex items-center gap-1 text-xs md:text-sm font-bold tracking-wide opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-200">
                  rejoindre<span class="font-dancuq">KALIVA</span> <ArrowRight :size="14" />
              </div>
          </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-vue-next'
import type { Component } from 'vue'

interface Step {
  id: string
  title: string
  subtitle: string
  description: string
  icon: Component
  color: string
}

interface Props {
  step: Step
  index: number
}

const props = defineProps<Props>()

const cardRef = ref<HTMLDivElement | null>(null)
const wrapperRef = ref<HTMLDivElement | null>(null)

const handleMouseMove = (e: MouseEvent) => {
  // Only apply tilt on non-touch devices/larger screens where mouse is primary
  if (typeof window === 'undefined' || window.innerWidth < 768 || !cardRef.value || !wrapperRef.value) return
  
  const { left, top, width, height } = wrapperRef.value.getBoundingClientRect()
  const x = (e.clientX - left) / width - 0.5
  const y = (e.clientY - top) / height - 0.5
  
  gsap.to(cardRef.value, {
    rotateY: x * 10,
    rotateX: -y * 10,
    duration: 0.5,
    ease: "power2.out",
    transformPerspective: 1000
  })
}

const handleMouseLeave = () => {
  if (!cardRef.value) return
  gsap.to(cardRef.value, {
    rotateY: 0,
    rotateX: 0,
    duration: 0.5,
    ease: "power2.out"
  })
}
</script>

<style scoped>
.perspective-1000 {
  perspective: 1000px;
}

.preserve-3d {
  transform-style: preserve-3d;
}

.translate-z-\[-20px\] {
  transform: translateZ(-20px);
}
</style>
