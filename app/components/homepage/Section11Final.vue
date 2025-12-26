<template>
  <section ref="sectionRef" class="relative w-full bg-white overflow-hidden font-['Quicksand']">


    <!-- Progress Pillar -->
    <div class="fixed left-8 top-1/2 -translate-y-1/2 h-32 w-[1px] bg-black/5 z-50 hidden md:block">
      <div ref="progressLineRef" class="w-full h-full bg-black/40 scale-y-0" />
    </div>

    <div ref="pinRef" class="relative w-full h-screen flex flex-col items-center justify-center px-8 md:px-24">
      <BackgroundPattern />

      <div ref="contentWrapperRef" class="relative z-10 w-full max-w-[1400px] grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-y-0 items-center will-change-[opacity,transform,filter]">
        
        <div class="md:col-span-12 mb-12 md:mb-24">
          <h1 
            ref="headlineRef"
            class="flex flex-col items-center text-center font-bold tracking-[-0.02em] leading-[1.15] text-black"
            style="font-size: clamp(2.2rem, 5.5vw, 5.5rem)"
          >
            <span class="block opacity-90">votre bien. votre prix.</span>
            <span class="block font-light ">votre décision</span>
          </h1>
        </div>

        <!-- Row 2: Text - CTA - Text Alignment -->
        <div class="md:col-span-4 lg:col-span-3 lg:col-start-1">
          <div ref="leftContentRef" class="relative group">
            <span class="absolute -top-10 -left-6 text-[5rem] font-bold opacity-[0.03] text-black select-none pointer-events-none">01</span>
            <p class="text-lg md:text-2xl font-normal text-[#222] leading-relaxed tracking-tight border-l border-black/5 pl-4 py-2">
              chez <span class="font-bold font-dancuq">KALIVA</span>, vous vendez librement, rapidement et sans perte de valeur en commission.
            </p>
          </div>
        </div>

        <div ref="ctaRef" class="md:col-span-4 lg:col-span-6 flex justify-center order-last md:order-none">
          <NuxtLink to="https://app.kaliva.ch/register">
            <CapsuleTokenButton  />
          </NuxtLink>
        </div>

        <div class="md:col-span-4 lg:col-span-3">
          <div ref="rightContentRef" class="relative group text-right md:text-left">
            <span class="absolute -top-10 -right-6 md:right-auto md:-left-6 text-[5rem] font-bold opacity-[0.03] text-black select-none pointer-events-none">02</span>
            <p class="text-lg md:text-2xl font-normal text-[#222] leading-relaxed tracking-tight border-r md:border-r-0 md:border-l border-black/5 pr-4 md:pr-0 md:pl-6 py-2">
              parce que vous êtes celui qui a investi, vous êtes celui <span class="font-semibold">qui décide</span>.
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BackgroundPattern from '~/components/homepage/BackgroundPattern.vue';
import CapsuleTokenButton from '~/components/buttons/CapsuleTokenButton.vue';

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const sectionRef = ref<HTMLElement | null>(null);
const headlineRef = ref<HTMLElement | null>(null);
const leftContentRef = ref<HTMLElement | null>(null);
const rightContentRef = ref<HTMLElement | null>(null);
const ctaRef = ref<HTMLElement | null>(null);
const progressLineRef = ref<HTMLElement | null>(null);
const contentWrapperRef = ref<HTMLElement | null>(null);

let ctx: gsap.Context;

onMounted(() => {
  // Use a small timeout to ensure DOM layout is settled and refs are populated

  setTimeout(() => {
    ctx = gsap.context(() => {
      const sharedEase = "expo.out";

      // --- INTRO TIMELINE (Reveal while entering viewport) ---
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.value,
          start: "top 90%", // Start early!
          end: "top top",   // Finish when pinned
          scrub: 1,
        }
      });

      // --- MAIN TIMELINE (Pinned sequence) ---
      const mainTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.value,
          start: "top top",
          end: "+=250%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        }
      });

      // Initial States - Force visibility setup
      gsap.set([headlineRef.value, leftContentRef.value, rightContentRef.value, ctaRef.value], { 
        autoAlpha: 0,
        y: 50,
        filter: 'blur(10px)'
      });
      
      gsap.set(progressLineRef.value, { scaleY: 0, transformOrigin: "top" });
      gsap.set(contentWrapperRef.value, { autoAlpha: 1, scale: 1 });

      // --- Intro Animations (Unpinned) ---
      introTl
        .to(progressLineRef.value, { scaleY: 1, duration: 1, ease: "none" }, 0);


      // --- Main Animations (Pinned) ---
      mainTl.addLabel("start", 0);
      mainTl.addLabel("act2", 0); // Headline starts IMMEDIATELY
      mainTl.addLabel("act3", 1.0); // Content starts sooner
      mainTl.addLabel("end", 5.0);

      // Headlines & Content
      mainTl.to(headlineRef.value, {
        y: 0,
        autoAlpha: 1,
        filter: 'blur(0px)',
        duration: 1.5,
        ease: sharedEase
      }, "act2");

      mainTl.to(leftContentRef.value, {
        y: 0,
        autoAlpha: 1,
        filter: 'blur(0px)',
        duration: 1.5,
        ease: sharedEase
      }, "act3")
      .to(rightContentRef.value, {
        y: 0,
        autoAlpha: 1,
        filter: 'blur(0px)',
        duration: 1.5,
        ease: sharedEase
      }, "act3+=0.1")
      .to(ctaRef.value, {
        y: 0,
        autoAlpha: 1,
        filter: 'blur(0px)',
        duration: 1.5,
        ease: sharedEase
      }, "act3+=0.2");

      // Global Fade Out
      mainTl.to(contentWrapperRef.value, {
        autoAlpha: 0,
        y: -60,
        scale: 0.95,
        filter: 'blur(20px)',
        duration: 1,
        ease: "power2.inOut"
      }, "end-=0.8");

    }, sectionRef.value);

  }, 100);
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});

</script>