<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import gsap from 'gsap';

const props = defineProps({
  text: {
    type: String,
    default: "rejoindre KΛLIVΛ"
  },
});

const emit = defineEmits(['click']);

const buttonRef = ref<HTMLElement | null>(null);
const isHovered = ref(false);

// Refs for animated elements
const ring1Ref = ref<HTMLElement | null>(null);
const ring2Ref = ref<HTMLElement | null>(null);
const nebulaRef = ref<HTMLElement | null>(null);
const lineLeftRef = ref<HTMLElement | null>(null);
const lineRightRef = ref<HTMLElement | null>(null);
const scanRef = ref<HTMLElement | null>(null);

let ctx: gsap.Context;

const handleMouseMove = (e: MouseEvent) => {
  if (!buttonRef.value) return;
  const rect = buttonRef.value.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  
  const distanceX = e.clientX - centerX;
  const distanceY = e.clientY - centerY;

  // React code used: x.set(distanceX * 0.3);
  // We use GSAP for direct animation to mimic the spring feel
  gsap.to(buttonRef.value, {
    x: distanceX * 0.3,
    y: distanceY * 0.3,
    duration: 0.5,
    ease: "power2.out"
  });
};

const handleMouseLeave = () => {
    isHovered.value = false;
    gsap.to(buttonRef.value, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.3)"
    });
};

const handleHoverStart = () => {
    isHovered.value = true;
};

// Button Press Scaling
const handleMouseDown = () => {
    gsap.to(buttonRef.value, { scale: 0.95, duration: 0.1 });
};
const handleMouseUp = () => {
    gsap.to(buttonRef.value, { scale: 1, duration: 0.1 });
};

onMounted(() => {
    ctx = gsap.context(() => {
        // Continuous Animations
        
        // Ring 1 - Slow rotation
        if (ring1Ref.value) {
            gsap.to(ring1Ref.value, {
                rotation: 360,
                duration: 10,
                repeat: -1,
                ease: "none"
            });
        }
        
        // Ring 2 - Medium rotation (counter-clockwise)
        if (ring2Ref.value) {
            gsap.to(ring2Ref.value, {
                rotation: -360,
                duration: 7,
                repeat: -1,
                ease: "none"
            });
        }
    }, buttonRef.value as Element);
});

onUnmounted(() => {
    if (ctx) ctx.revert();
});

watch(isHovered, (newVal) => {
    if (newVal) {
        // Hover Enter
        if (lineLeftRef.value) gsap.to(lineLeftRef.value, { width: 15, opacity: 1, duration: 0.3 });
        if (lineRightRef.value) gsap.to(lineRightRef.value, { width: 15, opacity: 1, duration: 0.3 });
        
        if (nebulaRef.value) {
             gsap.to(nebulaRef.value, {
                 scale: 1.5,
                 duration: 1.5,
                 repeat: -1,
                 yoyo: true,
                 ease: "sine.inOut"
             });
        }
        
        if (scanRef.value) {
            gsap.fromTo(scanRef.value, 
                { left: "-10%" },
                { 
                    left: "120%", 
                    duration: 1, 
                    ease: "power2.inOut", 
                    repeat: -1, 
                    repeatDelay: 0.5 
                }
            );
        }

        if (ring2Ref.value) {
             gsap.to(ring2Ref.value, { opacity: 1, duration: 0.3 });
        }

    } else {
        // Hover Leave
        if (lineLeftRef.value) gsap.to(lineLeftRef.value, { width: 8, opacity: 0.5, duration: 0.3 });
        if (lineRightRef.value) gsap.to(lineRightRef.value, { width: 8, opacity: 0.5, duration: 0.3 });
        
        if (nebulaRef.value) {
             gsap.killTweensOf(nebulaRef.value);
             gsap.to(nebulaRef.value, { scale: 1, duration: 0.5 });
        }
        
        if (scanRef.value) {
            gsap.killTweensOf(scanRef.value);
            gsap.to(scanRef.value, { left: "-10%", duration: 0.5 });
        }

        if (ring2Ref.value) {
             gsap.to(ring2Ref.value, { opacity: 0.3, duration: 0.3 });
        }
    }
});
</script>

<template>
  <button
    ref="buttonRef"
    class="relative group isolate w-40 h-10 flex items-center justify-center cursor-pointer outline-none bg-transparent border-none p-0"
    @click="emit('click')"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
    @mouseenter="handleHoverStart"
    @mousedown="handleMouseDown"
    @mouseup="handleMouseUp"
  >
    <!-- 1. Outer Accretion Disk (Glow) -->
    <div class="absolute inset-0 rounded-full bg-gradient-to-r from-neutral-800 via-white/20 to-neutral-800 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700 pointer-events-none"></div>

    <!-- 2. Rotating Orbital Rings -->
    <div class="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
        <!-- Ring 1 - Slow -->
        <div 
            ref="ring1Ref"
            class="absolute -inset-[50%] border border-white/10 rounded-[40%]"
        ></div>
        <!-- Ring 2 - Medium (Elliptical) -->
        <div 
            ref="ring2Ref"
            class="absolute -inset-[20%] border border-white/20 rounded-[45%] opacity-30"
        ></div>
    </div>

    <!-- 3. The Singularity Container -->
    <div class="relative w-full h-full rounded-full bg-black border border-neutral-800 overflow-hidden flex items-center justify-center z-10 transition-all duration-500 group-hover:border-white/30 group-hover:shadow-[0_0_50px_-10px_rgba(255,255,255,0.1)]">
        
        <!-- Background Nebula Effect -->
        <div
            ref="nebulaRef"
            class="absolute inset-0 opacity-40"
            style="background: radial-gradient(circle at 50% 50%, #333333 0%, #000000 70%);"
        ></div>

        <!-- Particles / Stars -->
        <div class="absolute inset-0 w-full h-full opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

        <!-- 4. Text Content -->
        <div class="relative z-20 flex items-center gap-2 mix-blend-difference">
            <!-- h-px w-8 (32px) --> 
            <!-- React code: w-8 block. Animate to 40 (which is w-10) or 10. -->
            <span ref="lineLeftRef" class="h-px w-2 bg-white block opacity-50"></span>
            
            <span class="tracking-widest text-[14px] text-white whitespace-nowrap">
                {{ text }}
            </span>
            
            <span ref="lineRightRef" class="h-px w-2 bg-white block opacity-50"></span>
        </div>

        <!-- 5. Light Horizon Scan -->
        <div
            ref="scanRef"
            class="absolute top-0 bottom-0 w-[2px] bg-white blur-[1px] -left-[10%] opacity-80 rotate-[20deg]"
        ></div>
    </div>

    <!-- 6. Gravitational Lensing (Border Distortion) -->
    <div class="absolute -inset-1 rounded-full border border-white/5 scale-90 opacity-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 delay-75 pointer-events-none"></div>
  </button>
</template>
