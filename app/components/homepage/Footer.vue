<template>
  <section class="md:mt-40 mt-10 pt-10 md:pt-20 font-secondary text-white border-t border-white/15">
    <div class="md:container px-4 md:px-0 md:py-[112px]">
      <div class="flex flex-col md:grid md:grid-cols-12 md:gap-8 space-y-16 md:space-y-0">
        <div class="md:col-span-4 md:ml-10">
          <p class="text-lg leading-relaxed text-white/70 font-light">
            <span class="font-dancuq text-white text-xl pr-1">KALIVA</span> a été créé pour une raison simple : rendre l'immobilier plus juste, rapide
            et transparent. nous
            connectons directement les propriétaires et les investisseurs, en supprimant les intermédiaires et les
            commissions inutiles.
          </p>
        </div>
        
        <div class="md:col-span-3 md:col-start-7 mt-12 md:mt-0">
          <h3 class="text-white/40 text-sm tracking-[0.2em] mb-8 font-medium">navigation</h3>
          <ul class="space-y-4">
            <li>
              <NuxtLink to="/" class="text-lg text-white hover:text-white/60 transition-colors duration-300 block w-fit">accueil</NuxtLink>
            </li>
            <li>
              <NuxtLink to="#about" class="text-lg text-white hover:text-white/60 transition-colors duration-300 block w-fit">à propos</NuxtLink>
            </li>
            <li>
              <NuxtLink to="#investors" class="text-lg text-white hover:text-white/60 transition-colors duration-300 block w-fit">investisseurs</NuxtLink>
            </li>
            <li>
              <NuxtLink to="#owners" class="text-lg text-white hover:text-white/60 transition-colors duration-300 block w-fit">propriétaires</NuxtLink>
            </li>
            <li>
              <NuxtLink to="#contact" class="text-lg text-white hover:text-white/60 transition-colors duration-300 block w-fit">contact</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="md:col-span-3">
          <h3 class="text-white/40 text-sm tracking-[0.2em] mb-8 font-medium">contact</h3>
          <a href="mailto:contact@kaliva.ch" class="text-lg text-white hover:text-white/60 transition-colors duration-300 block w-fit">contact@kaliva.ch</a>
          
          <!-- <div class="mt-12">
            <h3 class="text-white/40 text-sm tracking-[0.2em] uppercase mb-6 font-medium">suivez-nous</h3>
            <div class="flex items-center gap-5">
              <InstagramIcon class="text-white hover:text-white/60 transition-colors duration-300 cursor-pointer"/>
              <XIcon class="text-white hover:text-white/60 transition-colors duration-300 cursor-pointer"/>
              <YoutubeIcon class="text-white hover:text-white/60 transition-colors duration-300 cursor-pointer"/>
            </div>
          </div> -->
        </div>
      </div>
    </div>
    <div class="overflow-hidden w-full">
      <FooterText ref="footerText" class="w-full h-auto px-6 mt-10 md:mt-0"/>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import InstagramIcon from "~/components/icons/InstagramIcon.vue";
import XIcon from "~/components/icons/XIcon.vue";
import YoutubeIcon from "~/components/icons/YoutubeIcon.vue";
import FooterText from "~/components/icons/FooterText.vue";

if (process.client) gsap.registerPlugin(ScrollTrigger);

const footerText = ref(null);
let ctx: gsap.Context;

onMounted(() => {
  ctx = gsap.context(() => {
    if (footerText.value) {
      gsap.fromTo(
        footerText.value.$el,
        {
          xPercent: 100, // Starts off-screen to the right
          opacity: 0.5
        },
        {
          xPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: footerText.value.$el,
            start: "top 95%", // Start animation when top of text hits near bottom of viewport
            end: "bottom bottom", // End when bottom of text hits bottom of viewport
            scrub: 1, // Smooth scrolling effect
          }
        }
      );
    }
  });
});

onUnmounted(() => {
  ctx?.revert();
});
</script>
