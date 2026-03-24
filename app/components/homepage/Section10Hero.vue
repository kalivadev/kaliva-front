<template>
  <div
    ref="rootRef"
    class="relative w-full min-h-screen text-black antialiased selection:bg-black selection:text-white"
  >
    
  <section
      ref="heroContainerRef"
      class="relative min-h-screen w-full flex flex-col items-center justify-center bg-white text-black px-6 md:px-12 overflow-hidden"
    >
      <BackgroundPattern />

      <div class="max-w-7xl mx-auto text-center z-10 flex flex-col gap-8 md:gap-12" ref="brandTextContainerRef">
        
        <NotableBadge class="mx-auto relative z-10">
            <span class="text-xs font-bold tracking-[0.25em] text-slate-400">
                vous êtes <span class="font-dancuq uppercase text-xl text-slate-900">proprietaire ?</span>
            </span>
        </NotableBadge>

        <h1 class="text-5xl md:text-5xl lg:text-7xl font-bold tracking-tight">
          <span
            v-for="(word, wi) in splitText(title)"
            :key="wi"
            class="inline-block whitespace-nowrap mr-[0.25em] overflow-hidden align-top"
          >
            <span
              v-for="(char, ci) in word.chars"
              :key="ci"
              class="char-reveal-2 inline-block leading-[1.1] will-change-transform"
            >
              {{ char }}
            </span>
          </span>
        </h1>

        <div class="overflow-hidden mt-10">
          <h2 class="text-lg md:text-xl lg:text-2xl font-medium tracking-widest text-[#333333]">
            <span
              v-for="(word, wi) in splitText(subtitle)"
              :key="wi"
              class="inline-block whitespace-nowrap mr-[0.25em] overflow-hidden align-top"
              :class="{ 'font-dancuq': word.text.includes('KALIVA') }"
            >
              <span
                v-for="(char, ci) in word.chars"
                :key="ci"
                class="char-reveal-2 inline-block leading-[1.1] will-change-transform"
              >
                {{ char }}
              </span>
            </span>
          </h2>
        </div>
      </div>

      <!-- <div
        class="s10-scroll-indicator absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 mix-blend-difference"
      >
        <span class="text-[10px] md:text-xs tracking-[0.3em]">scroll</span>
        <ArrowDown class="animate-bounce" :size="20" />
      </div> -->
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-vue-next';
import BackgroundPattern from '~/components/homepage/BackgroundPattern.vue';
import NotableBadge from '~/components/NotableBadge.vue';

if (process.client) gsap.registerPlugin(ScrollTrigger);

// --- HELPER UTILS ---
const splitText = (text: string) => {
  return text.split(' ').map((word) => ({
    text: word,
    chars: word.split(''),
  }));
};

// --- HERO DATA ---
const title = "vendre un bien immobilier ne devrait pas être complexe, long ou coûteux.";
const subtitle = "chez KALIVA, nous vous redonnons le contrôle.";

// --- REFS ---
const rootRef = ref<HTMLElement | null>(null);
const heroContainerRef = ref<HTMLElement | null>(null);
const brandTextContainerRef = ref<HTMLElement | null>(null);
// Placeholder refs for the snippet logic if needed, but currently unused in template
const labelRef = ref<HTMLElement | null>(null);
const underlineRef = ref<HTMLElement | null>(null);
const ctaRef = ref<HTMLElement | null>(null);

let ctx: gsap.Context | null = null;

onMounted(async () => {
  await nextTick();
  if (!rootRef.value) return;

  ctx = gsap.context(() => {
    // 2. REVEAL ANIMATION (Content inside Card)
    const revealTl = gsap.timeline({
      scrollTrigger: {
        trigger: heroContainerRef.value,
        start: "top 60%", // Start animation when the top of the section is near the center/bottom of viewport
        toggleActions: "play none none reverse",
      }
    });

    // Pinning the section to create a "stop" effect
    ScrollTrigger.create({
      trigger: heroContainerRef.value,
      start: "top top",
      end: "+=80%", // The scroll distance to "block" (adjust as needed for "un peu")
      pin: true,
      pinSpacing: true,
    });

    const charElements2 = brandTextContainerRef.value?.querySelectorAll('.char-reveal-2');
    
    if (labelRef.value) {
        revealTl.fromTo(labelRef.value,
          { y: 20, opacity: 0, letterSpacing: '0.5em' },
          { y: 0, opacity: 1, letterSpacing: '0.3em', duration: 0.8, ease: "power3.out" }
        );
    }

    if (charElements2 && charElements2.length) {
        revealTl.fromTo(charElements2,
          { y: 80, opacity: 0, rotate: 2, filter: 'blur(10px)' },
          { y: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', stagger: 0.02, duration: 1.2, ease: "power4.out" },
          labelRef.value ? "-=0.6" : 0 // If label exists overlap, otherwise start at 0
        );
    }

    if (underlineRef.value) {
        revealTl.fromTo(underlineRef.value,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 1.2, ease: "power3.out" },
          "-=1.0"
        );
    }

    if (ctaRef.value) {
        revealTl.fromTo(ctaRef.value,
          { scale: 0.8, opacity: 0, y: 20 },
          { scale: 1, opacity: 1, y: 0, duration: 1, ease: "elastic.out(1, 0.75)" },
          "-=0.8"
        );
    }

    // Scroll indicator animation
    gsap.from('.s10-scroll-indicator', {
      opacity: 0,
      y: 20,
      duration: 1,
      delay: 1.5,
      ease: 'power2.out',
    });

  }, rootRef.value);
});

onUnmounted(() => {
  ctx?.revert();
  ctx = null;
});
</script>
