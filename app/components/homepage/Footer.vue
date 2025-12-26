<template>
  <section class="md:mt-40 mt-10 pt-10 md:pt-20 font-secondary text-white border-t border-white/15">
    <div class="md:container px-4 md:px-0 md:py-[112px]">
      <div class="md:grid grid-cols-3 space-y-10 md:space-y-0">
        <h1 class="text-lg max-w-lg"><span class="font-dancuq">KALIVA</span> a été créé pour une raison simple : rendre l'immobilier plus juste, rapide
          et transparent. nous
          connectons directement les propriétaires et les investisseurs, en supprimant les intermédiaires et les
          commissions inutiles.</h1>
        <div class="mx-auto">
          <h1 class="font-bold text-lg">navigation</h1>
          <div class="mt-8 ">
            <ul class="mt-4 space-y-2">
              <li>
                <NuxtLink to="/" class="hover:underline">accueil</NuxtLink>
              </li>
              <li>
                <NuxtLink to="#about" class="hover:underline">à propos</NuxtLink>
              </li>
              <li>
                <NuxtLink to="#investors" class="hover:underline">investisseurs</NuxtLink>
              </li>
              <li>
                <NuxtLink to="#owners" class="hover:underline">propriétaires</NuxtLink>
              </li>
              <li>
                <NuxtLink to="#contact" class="hover:underline">contact</NuxtLink>
              </li>
            </ul>
          </div>
        </div>
        <div class="mx-auto">
          <h1 class="font-bold text-lg">contact</h1>
          <div class="mt-8">
            <h5>+xx xxxx xxxxx</h5>
            <h5>hello@kaliva.com</h5>
          </div>
          <div class="mt-8">
            <h5 class="text-lg">suivez-nous</h5>
            <div class="flex items-center gap-4 mt-2">
              <InstagramIcon/>
              <XIcon/>
              <YoutubeIcon/>
            </div>
          </div>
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

gsap.registerPlugin(ScrollTrigger);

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
