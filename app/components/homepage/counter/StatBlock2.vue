<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import gsap from 'gsap';

const props = withDefaults(defineProps<{
  value: number;
  suffix?: string;
  label: string;
  subLabel?: string;
  align?: 'center' | 'left' | 'right';
  delay?: number;
  parallaxX?: number;
  parallaxY?: number;
  intensity?: number;
}>(), {
  suffix: '',
  subLabel: '',
  align: 'center',
  delay: 0,
  parallaxX: 0,
  parallaxY: 0,
  intensity: 20,
});

const containerRef = ref<HTMLElement | null>(null);
const contentRef = ref<HTMLElement | null>(null);
const spotlightRef = ref<HTMLElement | null>(null);
const numberRef = ref<HTMLElement | null>(null);
const labelRef = ref<HTMLElement | null>(null);
const cornerTL = ref<HTMLElement | null>(null);
const cornerBR = ref<HTMLElement | null>(null);
const lineDeco = ref<HTMLElement | null>(null);

const displayValue = ref(0);

let ctx: gsap.Context;

onMounted(() => {
  ctx = gsap.context(() => {
    // 1. Entrance Timeline (Complex Reveal + Fade In)
    const tl = gsap.timeline({ delay: props.delay });

    // Init states (Start lower and smaller for a dramatic fade-in)
    gsap.set(containerRef.value, { 
      autoAlpha: 0, 
      scale: 0.8, 
      y: 100, 
      rotationX: 10 
    });
    gsap.set([cornerTL.value, cornerBR.value], { scale: 0, autoAlpha: 0 });
    gsap.set(lineDeco.value, { scaleX: 0, transformOrigin: "left" });
    gsap.set(contentRef.value, { y: 20, opacity: 0 });
    
    // Sequence
    tl.to(containerRef.value, {
      duration: 1.6,
      autoAlpha: 1,
      scale: 1,
      y: 0,
      rotationX: 0,
      ease: 'power3.out',
    })
    .to([cornerTL.value, cornerBR.value], {
      duration: 0.8,
      scale: 1,
      autoAlpha: 1,
      stagger: 0.2,
      ease: 'expo.out'
    }, '-=1.2')
    .to(lineDeco.value, {
      duration: 1.2,
      scaleX: 1,
      ease: 'expo.inOut'
    }, '-=1')
    .to(contentRef.value, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out'
    }, '-=1.2');

    // 2. High-Tech Number Scramble / Slot Machine Effect
    const counterObj = { val: 0 };
    const scrambleDuration = 2.5;
    
    gsap.to(counterObj, {
      val: props.value,
      duration: scrambleDuration,
      ease: 'power4.inOut',
      delay: props.delay + 0.3,
      onUpdate: () => {
        const progress = counterObj.val / props.value;
        let showVal = Math.floor(counterObj.val);
        
        if (progress < 0.8 && progress > 0.1) {
           if (Math.random() > 0.7) {
              showVal = Math.floor(Math.random() * 100); 
           }
        }
        displayValue.value = showVal;
      },
      onComplete: () => {
        displayValue.value = props.value;
        gsap.fromTo(numberRef.value, 
          { scale: 1.2, filter: 'blur(4px)', color: '#fff' }, 
          { scale: 1, filter: 'blur(0px)', color: '#ffffff', duration: 0.4, ease: 'back.out(2)' }
        );
      }
    });

  }, containerRef.value!); // Scope to container
});

onUnmounted(() => {
  ctx?.revert();
});

// Global Parallax Watcher
watch(() => [props.parallaxX, props.parallaxY, props.intensity], () => {
  if (!containerRef.value || !contentRef.value) return;
  
  // Using quickTo for performance if possible, but standard to works fine for Vue reactivity here
  // Re-implementing quickTo logic or just using .to with overwrite
  gsap.to(containerRef.value, {
    x: (props.parallaxX || 0) * props.intensity,
    y: (props.parallaxY || 0) * props.intensity,
    duration: 1,
    ease: "power3",
    overwrite: "auto"
  });

  gsap.to(contentRef.value, {
    x: (props.parallaxX || 0) * (props.intensity * 0.5),
    y: (props.parallaxY || 0) * (props.intensity * 0.5),
    duration: 0.8,
    ease: "power3",
    overwrite: "auto"
  });
});

// Local Hover Interactions
const handleMouseMove = (e: MouseEvent) => {
  if (!containerRef.value || !spotlightRef.value || !contentRef.value) return;
  
  const rect = containerRef.value.getBoundingClientRect();
  const localX = e.clientX - rect.left;
  const localY = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  // Spotlight follows mouse
  gsap.to(spotlightRef.value, {
    x: localX,
    y: localY,
    duration: 0.1,
    ease: 'none',
    overwrite: "auto"
  });

  // 3D Tilt calculation
  const rotateX = ((localY - centerY) / centerY) * -8;
  const rotateY = ((localX - centerX) / centerX) * 8;

  gsap.to(containerRef.value, {
    rotateX: rotateX,
    rotateY: rotateY,
    transformPerspective: 1000,
    scale: 1.02,
    boxShadow: `0px 20px 50px -10px rgba(0,0,0,0.8), 0px 0px 30px rgba(255,255,255,0.05)`,
    borderColor: '#666666',
    duration: 0.5,
    ease: 'power2.out',
    overwrite: "auto"
  });

  gsap.to(contentRef.value, {
    x: (localX - centerX) * 0.05,
    y: (localY - centerY) * 0.05,
    duration: 0.5,
    overwrite: "auto"
  });
};

const handleMouseLeave = () => {
  if (!containerRef.value || !contentRef.value) return;

  gsap.to(containerRef.value, {
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    boxShadow: 'none',
    borderColor: 'rgba(255,255,255,0.1)',
    duration: 0.8,
    ease: 'expo.out',
    overwrite: "auto"
  });
  
  gsap.to(contentRef.value, {
    x: 0,
    y: 0,
    duration: 0.8,
    ease: 'expo.out',
    overwrite: "auto"
  });
};
</script>

<template>
  <div 
    class="relative p-10 group perspective-1000"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <!-- 
      The Card 
      Round borders, glassmorphism hint for concrete feel
    -->
    <div 
      ref="containerRef"
      class="
        relative w-[320px] h-[320px] 
        bg-[#000000] /* Keep black base for high contrast */
        border border-white/10
        rounded-[2rem] /* Rounded corners */
        overflow-hidden
        flex flex-col justify-between
        select-none
        will-change-transform
        shadow-2xl
      "
      style="transform-style: preserve-3d"
    >
      <!-- Spotlight Effect -->
      <div 
        ref="spotlightRef"
        class="absolute top-0 left-0 w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style="
          background: radial-gradient(circle closest-side, rgba(255,255,255,0.1), transparent);
          mix-blend-mode: screen;
        "
      />

      <!-- Technical Grid/Noise Overlay -->
      <div class="absolute inset-0 bg-noise opacity-[0.05] pointer-events-none" />
      <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20 pointer-events-none" />

      <!-- Animated Decor: Corners (Adjusted positions for rounded corners) -->
      <div ref="cornerTL" class="absolute top-6 left-6 w-4 h-4 border-t border-l border-white/30 rounded-tl-lg" />
      <div ref="cornerBR" class="absolute bottom-6 right-6 w-4 h-4 border-b border-r border-white/30 rounded-br-lg" />

      <!-- Animated Decor: Top Line -->
      <div ref="lineDeco" class="absolute top-10 left-10 right-10 h-[1px] bg-white/10 overflow-hidden">
           <div class="w-full h-full bg-white/30 animate-pulse origin-left" />
      </div>

      <!-- Content Container -->
      <div ref="contentRef" class="relative z-10 flex flex-col h-full p-8 pt-12 transform-gpu">
        
        <!-- Main Number -->
        <div class="flex-1 flex items-center justify-center">
           <div class="relative">
              <span ref="numberRef" class="block text-8xl font-bold tracking-tighter text-white tabular-nums leading-none">
                {{ displayValue }}
              </span>
              <span class="absolute -top-4 -right-8 text-2xl text-white/50 font-mono font-light">
                {{ suffix }}
              </span>
           </div>
        </div>

        <!-- Labels -->
        <div ref="labelRef" class="space-y-3 relative">
          <div class="flex items-center gap-3">
             <div class="h-[1px] w-6 bg-white/50"></div>
             <h3 class="text-sm font-mono uppercase tracking-[0.2em] text-white/90">
               {{ label }}
             </h3>
          </div>
          <p class="text-xs text-white/40 font-mono leading-relaxed pl-9 border-l border-white/10">
            {{ subLabel }}
          </p>
        </div>
      </div>

    </div>
  </div>
</template>
