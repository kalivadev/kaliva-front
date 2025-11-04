<template>
  <section ref="section" class="container mt-40 py-20 font-secondary">
    <h1 ref="mainTitle" class="text-center text-5xl opacity-0 translate-y-10">
      comment ça fonctionne ?
    </h1>

    <!--    a section is missing here-->

    <div ref="heroCard"
         class="mt-[140px] rounded-3xl bg-[url('/homepage/bg-graphic.png')] bg-cover bg-no-repeat h-[618px] p-10 flex flex-col justify-between opacity-0 scale-95">

      <h1 ref="heroTitle"
          class="text-[70px] text-center mx-auto leading-[70px] text-black font-bold opacity-0 translate-y-10">
        Votre bien. Votre prix. Votre décision
      </h1>

      <div ref="heroContent" class="grid grid-cols-2 text-4xl opacity-0">
        <h1 ref="leftText" class="max-w-md opacity-0 translate-x-[-50px]">
          chez KALIVA, vous vendez librement, rapidement et sans perte de valeur en commission.
        </h1>
        <h1 ref="rightText" class="max-w-md font-bold text-right ml-auto opacity-0 translate-x-[50px]">
          parce que vous êtes celui qui a investi, vous êtes celui qui décide.
        </h1>
      </div>

      <NuxtLink to="/signup">
        <Button ref="ctaButton"
                variant="outline"
                class="rounded-full h-16 px-10 bg-gradient-to-b from-black to-[#333] mt-6 text-3xl mx-auto flex opacity-0 translate-y-10"
        >
          rejoindre KΛLIVΛ
        </Button>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import {ref, onMounted} from "vue";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import SheildIcon from "~/components/icons/SheildIcon.vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const mainTitle = ref(null);
const heroCard = ref(null);
const heroTitle = ref(null);
const heroContent = ref(null);
const leftText = ref(null);
const rightText = ref(null);
const ctaButton = ref(null);

const cards = ref([
  "qu'un système opaque, long, et coûteux.",
  "qu'une commission calculée sur votre succès.",
  "qu'une simple vitrine digitale sans sélection.",
]);

onMounted(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=1800",
      scrub: true,
      pin: true,
      markers: true, // remove in production
    },
  });

  // Sequential reveal animation
  tl.to(mainTitle.value, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "power2.out"
  })

      // Hero card container scales and fades in
      .to(heroCard.value, {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power2.out"
      }, "-=0.2")

      // Hero title slides up
      .to(heroTitle.value, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.4")

      // Content container fades in
      .to(heroContent.value, {
        opacity: 1,
        duration: 0.2
      })

      // Left and right text slide in from opposite sides
      .to(leftText.value, {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.1")
      .to(rightText.value, {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.6")

      // CTA button slides up at the end
      .to(ctaButton.value, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.3");
});
</script>
