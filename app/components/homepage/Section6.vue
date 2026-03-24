<template>
  <section 
    ref="containerRef"
    class="hero-section relative flex flex-col items-center justify-center px-8 md:px-16 lg:px-24 py-32 overflow-hidden bg-white z-30"
  >
    <!-- Dynamic Background Layer -->
    <div ref="bgLayerRef" class="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <BackgroundPattern />
    </div>

    <!-- Centered Badge -->
    <NotableBadge class="mx-auto mt-10 md:mt-0 relative z-10">
      <span class="text-xs font-bold tracking-[0.25em] text-slate-400">
        vous êtes <span class="font-dancuq text-slate-900 text-xl uppercase">investisseur ?</span>
      </span>
    </NotableBadge>



    <div class="relative z-10 w-full max-w-[1700px] grid grid-cols-1 lg:grid-cols-12 items-end gap-16 lg:gap-8 mt-12 text-center lg:text-left">
      
      <!-- Left: Swiss Headline -->
      <div class="lg:col-span-8 flex flex-col items-center lg:items-start gap-12 parallax-left w-full">
        <h1 
          ref="headlineRef" 
          class="text-[14vw] lg:text-[8vw] font-bold leading-[0.82] tracking-[-0.06em] text-black w-full"
        >
          <div class="overflow-hidden line-mask">accédez à</div>
          <div class="overflow-hidden line-mask">l’immobilier</div>
          <div class="overflow-hidden line-mask text-neutral-300">autrement.</div>
        </h1>
      </div>

      <!-- Right: Premium Detail -->
      <div 
        ref="rightContentRef" 
        class="lg:col-span-4 flex flex-col items-center lg:items-start gap-16 lg:pl-16 parallax-right w-full"
      >
        <div class="relative overflow-hidden w-full flex justify-center lg:justify-start">
          
          
          <p ref="paragraphRef" class="text-xl md:text-2xl leading-[1.55] font-light text-neutral-900 tracking-tight max-w-sm">
            chez <span class="font-bold text-black border-b-[3px] border-black/5 font-dancuq">KALIVA</span> nous supprimons les barrières inutiles entre vous et les opportunités réelles.
          </p>
        </div>
        
        <div class="cta-container flex flex-col items-center lg:items-start gap-8 w-full">
          <!-- CTA Button -->
          <NuxtLink to="/signup">
            <CapsuleTokenButton subtext="accès privé" />
          </NuxtLink>
        </div>
      </div>

    </div>

    <!-- Floating Detail -->
    <div class="absolute bottom-12 left-8 md:left-16 flex items-center gap-6 text-black/20 group cursor-none">
      <div class="w-10 h-10 rounded-full border border-black/5 flex items-center justify-center group-hover:border-black/20 transition-colors">
          <div class="w-1 h-1 bg-black/40 rounded-full group-hover:scale-150 transition-transform" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import CapsuleTokenButton from '~/components/buttons/CapsuleTokenButton.vue';
import BackgroundPattern from '~/components/homepage/BackgroundPattern.vue';
import NotableBadge from '~/components/NotableBadge.vue';

// Refs
const containerRef = ref<HTMLElement | null>(null);
// badgeRef removed
const headlineRef = ref<HTMLElement | null>(null);
const rightContentRef = ref<HTMLElement | null>(null);
const paragraphRef = ref<HTMLElement | null>(null);
const bgLayerRef = ref<HTMLElement | null>(null);

let ctx: gsap.Context;

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);

  ctx = gsap.context(() => {
    // Check if refs exist
    if (!headlineRef.value || !paragraphRef.value) return;

    // Headline Split
    const headlineSplit = new SplitType(headlineRef.value, { types: 'chars, words' });
    
    // Paragraph Split for sophisticated reveal
    const paragraphSplit = new SplitType(paragraphRef.value, { types: 'lines, words' });

    // Initial States
    gsap.set(headlineSplit.chars, { yPercent: 100 });
    gsap.set(paragraphSplit.lines, { yPercent: 100, opacity: 0, skewY: 2 });
    gsap.set(bgLayerRef.value, { opacity: 0 });
    // badgeRef set removed
    gsap.set(".cta-container", { opacity: 0, y: 30, filter: "blur(15px)" });

    // 1. PINNING: Lock the section when it hits the top
    ScrollTrigger.create({
      trigger: containerRef.value,
      start: "top top",
      end: "+=120%",
      pin: true,
      pinSpacing: true, 
      scrub: true,
    });

    // 2. ANIMATIONS: Start when the section slides up (overlap effect)
    // We want the internal animations to play/scrub as it overlaps the previous section
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.value,
        start: "top 80%", // Start animating when the top of Section6 is at 80% viewport height (entering)
        end: "top top",   // Finish the entrance animations by the time it locks
        scrub: 1,
      },
      defaults: { ease: "none" }
    });

    tl.to(bgLayerRef.value, {
      opacity: 1,
      duration: 3,
      ease: "power2.out"
    })
    // Blobs removed, so we just chain the next animations

    .to(headlineSplit.chars, {
      yPercent: 0,
      stagger: 0.015,
      duration: 2,
      ease: "expo.out"
    }, "-=2")
    .to(paragraphSplit.lines, {
      yPercent: 0,
      opacity: 1,
      skewY: 0,
      stagger: 0.08,
      duration: 1.8,
      ease: "expo.out"
    }, "-=1.8")
    .to(".cta-container", {
      opacity: 1,
      y: 0,
      duration: 2.2,
      filter: "blur(0px)" // Animate blur separately if needed, or included in set
    }, "-=1.5");

  }, containerRef.value || undefined); // Scope to container
});

onBeforeUnmount(() => {
  ctx?.revert();
});
</script>

<style scoped>
/* Optional: utility for smooth scrollbar hiding or specific custom styles */
.line-mask {
  /* Ensuring the reveal works */
  overflow: hidden;
  display: block; /* or inline-block based on layout */
}

@keyframes slow-pan {
  0% { transform: scale(1) translate(0, 0); }
  50% { transform: scale(1.1) translate(-2%, -2%); }
  100% { transform: scale(1) translate(0, 0); }
}

.animate-slow-pan {
  animation: slow-pan 20s infinite ease-in-out;
}
</style>
