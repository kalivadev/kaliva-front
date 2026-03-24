<template>
  <div ref="containerRef"
    class="relative w-full h-screen overflow-hidden bg-white text-black selection:bg-black selection:text-white">
    <!-- Noise Texture Overlay -->
    <div class="absolute inset-0 pointer-events-none z-0" :style="{ backgroundImage: NOISE_BG }"></div>

    <!-- Top Left Header -->
    <div class="absolute top-20 md:top-24 lg:top-32 left-0 w-full px-6 md:px-8 lg:px-12 z-30 pointer-events-none" :style="headerStyle">
      <h1 class="text-2xl md:text-4xl lg:text-5xl text-black tracking-tight leading-none opacity-90 pointer-events-auto">
        comment ça marche.
      </h1>
    </div>

    <!-- ARC SECTION -->
    <div class="absolute z-30 pointer-events-none transition-all duration-500 will-change-transform"
      :style="arcContainerStyle">
      <div class="absolute inset-0 rounded-full border border-black/10 bg-white shadow-2xl md:shadow-none"></div>

      <div class="absolute inset-0 rounded-full will-change-transform" :style="{ transform: `rotate(${rotation}deg)` }">
        <Section11Item v-for="(step, index) in processSteps" :key="step.id" :step="step" :angle="index * separation"
          :radius="radius" :size="itemSize" :is-active="index === activeIndex" :layout="layout"
          :global-rotation="rotation" @click="goToStep(index)" />
      </div>
    </div>

    <!-- CONTENT SECTION -->
    <div class="relative w-full h-full flex flex-col z-20 pointer-events-none transition-all duration-500" :class="layout === 'mobile'
      ? 'items-center justify-center pb-24 px-6 text-center'
      : 'justify-center items-start px-12 text-left'" :style="contentContainerStyle">
      <div class="relative max-w-4xl w-full pointer-events-auto">
        <div class="absolute font-serif leading-none text-neutral-100 select-none -z-10 overflow-hidden"
          :style="watermarkStyle">
          <Transition mode="out-in" @enter="enterWatermark" @leave="leaveWatermark">
            <div :key="activeStep.number" class="will-change-transform">
              {{ activeStep.number }}
            </div>
          </Transition>
        </div>

        <div class="flex flex-col" :class="layout === 'mobile' ? 'mt-8 gap-4 items-center' : 'gap-6 items-start'">
          <Transition mode="out-in" @enter="enterContent" @leave="leaveContent">
            <div :key="activeIndex" class="flex flex-col relative w-full">
              <h3
                class="text-4xl md:text-5xl lg:text-7xl font-bold mb-3 md:mb-6 text-neutral-900 leading-[0.95] md:leading-[0.9]">
                {{ activeStep.title }}
              </h3>

              <p
                class="text-base md:text-xl lg:text-2xl text-neutral-600 font-light leading-relaxed max-w-[300px] md:max-w-[500px] mx-auto md:mx-0"
                v-html="activeStep.description">
              </p>
            </div>
          </Transition>

          <!-- DOTS -->
          <div class="flex gap-2 md:gap-3 mt-8 md:mt-12">
            <button v-for="(_, idx) in processSteps" :key="idx" @click="goToStep(idx)"
              class="h-1.5 rounded-full transition-all duration-500 ease-out"
              :class="idx === activeIndex ? 'w-8 md:w-12 bg-black' : 'w-2 bg-neutral-300 hover:bg-neutral-400'"
              :aria-label="`Go to step ${idx + 1}`"></button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, markRaw, nextTick, type StyleValue } from 'vue';
import { Mail, FileCheck, Megaphone, Inbox } from 'lucide-vue-next';
import Section11Item from './Section11Item.vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (process.client) gsap.registerPlugin(ScrollTrigger);

const NOISE_BG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E")`;

const VISUAL_CONFIG = {
  itemSeparation: 30,
  baseRadius: 400,
};

const RAW_STEPS = [
  { id: 1, number: '01', title: 'contactez-nous', description: "nous organisons une visite en vue d’évoquer votre bien immobilier.", icon: markRaw(Mail) },
  { id: 2, number: '02', title: "validons l’annonce", description: 'nous finalisons ensemble le dossier complet, les photos et le prix de réserve.', icon: markRaw(FileCheck) },
  { id: 3, number: '03', title: 'diffusons le bien', description: 'nous le présentons aux investisseurs <span class="font-dancuq">KALIVA</span> durant 30 jours, en toute confidentialité.', icon: markRaw(Megaphone) },
  { id: 4, number: '04', title: 'recevez les offres', description: "nous vous laissons choisir la meilleure, sans obligation si le prix n'est pas atteint.", icon: markRaw(Inbox) },
];

const processSteps = ref(RAW_STEPS);
const activeIndex = ref(0);
const layout = ref<'desktop' | 'mobile'>('desktop');
const radius = ref(VISUAL_CONFIG.baseRadius);
const itemSize = ref(80);
const containerRef = ref<HTMLElement | null>(null);

const rotation = ref(0);
const separation = computed(() => (layout.value === 'mobile' ? 28 : VISUAL_CONFIG.itemSeparation));
const activeStep = computed(() => processSteps.value[activeIndex.value]);

const arcContainerStyle = computed(() => {
  if (layout.value === 'mobile') {
    return {
      bottom: `-${radius.value}px`,
      left: '50%',
      width: `${radius.value * 2}px`,
      height: `${radius.value * 2}px`,
      transform: 'translateX(-50%)',
    };
  }
  return {
    left: `-${radius.value}px`,
    top: '50%',
    width: `${radius.value * 2}px`,
    height: `${radius.value * 2}px`,
    transform: 'translateY(-50%)',
  };
});

const contentContainerStyle = computed(() => {
  if (layout.value === 'desktop') return { paddingLeft: `${radius.value + 180}px`, paddingRight: '60px' };
  return { paddingRight: '24px' };
});

const headerStyle = computed((): StyleValue => {
  if (layout.value === 'desktop') {
    return {
      paddingLeft: `${radius.value + 180}px`,
      textAlign: 'left'
    };
  }
  return {
    textAlign: 'center'
  };
});

const watermarkStyle = computed(() => {
  return {
    fontSize: layout.value === 'mobile' ? 'min(40vw, 12rem)' : '30rem',
    top: layout.value === 'mobile' ? '-3rem' : '-16rem',
    left: layout.value === 'mobile' ? '50%' : '-10rem',
    transform: layout.value === 'mobile' ? 'translateX(-50%)' : 'none',
    opacity: 0.6,
  };
});

watch(
  () => [activeIndex.value, separation.value],
  () => {
    const targetRotation = activeIndex.value * -separation.value;
    gsap.to(rotation, { value: targetRotation, duration: 1.0, ease: 'elastic.out(1, 0.8)', overwrite: true });
  },
  { immediate: true }
);

const enterWatermark = (el: Element, done: () => void) => {
  gsap.fromTo(el, { y: '100%' }, { y: '0%', duration: 0.7, ease: 'power4.out', onComplete: done });
};
const leaveWatermark = (el: Element, done: () => void) => {
  gsap.to(el, { y: '-100%', duration: 0.7, ease: 'power4.out', onComplete: done });
};

const enterContent = (el: Element, done: () => void) => {
  const isMobile = layout.value === 'mobile';
  gsap.fromTo(
    el,
    { opacity: 0, x: isMobile ? 0 : 20, y: isMobile ? 20 : 0 },
    { opacity: 1, x: 0, y: 0, duration: 0.5, ease: 'circ.out', onComplete: done }
  );
};
const leaveContent = (el: Element, done: () => void) => {
  const isMobile = layout.value === 'mobile';
  gsap.to(el, { opacity: 0, x: isMobile ? 0 : -20, y: isMobile ? -20 : 0, duration: 0.5, ease: 'circ.out', onComplete: done });
};

// ---------------------------
// STABLE SCROLL LOGIC
// ---------------------------
let stInstance: ScrollTrigger | null = null;
let ctx: gsap.Context | null = null;

const setActiveIndex = (i: number) => {
  const max = processSteps.value.length - 1;
  activeIndex.value = Math.max(0, Math.min(max, i));
};

// Function called by click on items to scroll to them
const goToStep = (index: number) => {
  if (!stInstance || !stInstance.isActive) return;

  const total = processSteps.value.length;
  // Calculate progress 0-1
  const progress = total <= 1 ? 0 : index / (total - 1);
  const scrollPos = stInstance.start + (stInstance.end - stInstance.start) * progress;

  gsap.to(window, { scrollTo: scrollPos, duration: 0.8, ease: "power2.out" });
};

onMounted(async () => {
  await nextTick();

  // Use GSAP Context for easy cleanup
  ctx = gsap.context(() => {
    if (!containerRef.value) return;

    // Layout handler
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isMobileLayout = width < 1024;
      layout.value = isMobileLayout ? 'mobile' : 'desktop';

      if (isMobileLayout) {
        const baseDim = Math.min(width, height * 0.7);
        radius.value = Math.min(baseDim * 0.45, 380);
        itemSize.value = width < 768 ? 56 : 72;
      } else {
        radius.value = Math.min(height * 0.45, 600);
        itemSize.value = 90;
      }
    };

    // Config
    const totalSteps = processSteps.value.length;
    // We give enough scroll space: 75vh per step roughly
    const scrollHeight = window.innerHeight * 0.75 * totalSteps;

    stInstance = ScrollTrigger.create({
      id: "section11-snap",
      trigger: containerRef.value,
      start: "top top",
      end: `+=${scrollHeight}`,
      pin: true,
      scrub: 0.5, // Smooth scrubbing linking scroll to progress
      snap: {
        snapTo: 1 / (totalSteps - 1), // Snap to step points
        duration: { min: 0.2, max: 0.5 }, // Quick snap
        delay: 0.1, // Wait a bit before snapping
        ease: "power1.inOut"
      },
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        // Just update UI state, don't force scroll
        const idx = Math.round(self.progress * (totalSteps - 1));
        if (idx !== activeIndex.value) {
          setActiveIndex(idx);
        }
      }
    });

    // Run initial layout check
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    // Cleanup internal listener
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, containerRef.value); // Scope to container
});

onUnmounted(() => {
  ctx?.revert(); // Cleans up ScrollTrigger + listeners added inside context
  stInstance = null;
});
</script>