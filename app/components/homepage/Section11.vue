<template>
  <section ref="section" class="md:container mt-40 font-secondary h-screen flex flex-col justify-between">
    <div></div>
    <h1 ref="mainTitle" class="text-center text-5xl opacity-0 translate-y-10">
      <BlurText
          v-if="showTitle"
          text="comment ça fonctionne?"
          :delay="200"
          animate-by="words"
          direction="top"
          :threshold="0.1"
          root-margin="0px"
          :step-duration="0.35"
          class-name="justify-center font-bold md:text-7xl"
      />
    </h1>
    <div ref="circlesWrapper" class="h-[530px] relative overflow-hidden">
      <div class="h-[530px] text-center z-10 relative circle-clip-path">
        <SemiCircle class="mx-auto border-b absolute top-0 left-1/2 -translate-x-1/2"/>
        <div class=" flex flex-col h-full p-10 justify-between bg-balck gap-3">
          <h1 class="text-6xl">01</h1>
          <div class="flex-1 bg-black w-0.5 rounded-full mx-auto"></div>
          <div>
            <CkeckedIcon class="mx-auto"/>
            <h1 class="text-4xl font-bold">contactez-nous</h1>
            <p class="max-w-xs text-[20px]  mx-auto">nous organisons une visite en vue d’évoquer votre bien immobilier.</p>
          </div>
          <div class="flex-1 bg-black w-0.5 rounded-full mx-auto"></div>
          <img width="82" height="82" src="/homepage/ka.png" alt="ka" class="mx-auto"/>
        </div>
      </div>
      <div ref="circle2"
           class="h-[530px] text-center rotate-180 origin-bottom absolute top-0 w-full z-20 circle-clip-path">
        <SemiCircle class="mx-auto border-b absolute top-0 left-1/2 -translate-x-1/2"/>
        <div class=" flex flex-col h-full p-10 justify-between bg-balck gap-3 bg-white">
          <h1 class="text-6xl">02</h1>
          <div class="flex-1 bg-black w-0.5 rounded-full mx-auto"></div>
          <div>
            <CkeckedIcon class="mx-auto"/>
            <h1 class="text-4xl font-bold">validons l’annonce</h1>
            <p class="max-w-sm text-[20px] mx-auto ">nous finalisons ensemble le dossier complet, les photos et le prix de réserve.</p>
          </div>
          <div class="flex-1 bg-black w-0.5 rounded-full mx-auto"></div>
          <img width="82" height="82" src="/homepage/ka.png" alt="ka" class="mx-auto"/>
        </div>
      </div>

      <div ref="circle3"
           class="h-[530px] text-center rotate-180 origin-bottom absolute top-0 w-full  z-20 circle-clip-path">
        <SemiCircle class="mx-auto border-b absolute top-0 left-1/2 -translate-x-1/2"/>
        <div class=" flex flex-col h-full p-10 justify-between bg-balck gap-3 bg-white">
          <h1 class="text-6xl">03</h1>
          <div class="flex-1 bg-black w-0.5 rounded-full mx-auto"></div>
          <div>
            <CkeckedIcon class="mx-auto"/>
            <h1 class="text-4xl font-bold">diffusons le bien</h1>
            <p class="max-w-md text-[20px] mx-auto">nous le présentons aux investisseurs Kaliva durant 30 jours, en toute confidentialité.</p>
          </div>
          <div class="flex-1 bg-black w-0.5 rounded-full mx-auto"></div>
          <img width="82" height="82" src="/homepage/ka.png" alt="ka" class="mx-auto"/>
        </div>
      </div>

      <div ref="circle4"
           class="h-[530px] text-center rotate-180 origin-bottom absolute top-0 w-full  z-20 circle-clip-path">
        <SemiCircle class="mx-auto border-b absolute top-0 left-1/2 -translate-x-1/2"/>
        <div class=" flex flex-col h-full p-10 justify-between bg-balck gap-3 bg-white">
          <h1 class="text-6xl">04</h1>
          <div class="flex-1 bg-black w-0.5 rounded-full mx-auto"></div>
          <div>
            <CkeckedIcon class="mx-auto"/>
            <h1 class="text-4xl font-bold">recevez les offres</h1>
            <p class="max-w-sm text-[20px]  mx-auto">nous vous laissons choisir la meilleure, sans obligation si le prix n'est pas atteint.</p>
          </div>
          <div class="flex-1 bg-black w-0.5 rounded-full mx-auto"></div>
          <img width="82" height="82" src="/homepage/ka.png" alt="ka" class="mx-auto"/>
        </div>
      </div>

    </div>
  </section>
  <section ref="section2" class="container font-secondary h-screen">
    <div ref="heroCard"
         class="mt-[140px] rounded-3xl bg-[url('/homepage/bg-graphic.png')] bg-cover bg-no-repeat h-[618px] md:p-10 flex flex-col justify-between opacity-0 scale-95">

      <h1 ref="heroTitle"
          class="text-3xl md:text-[70px] text-center mx-auto md:leading-[70px] text-black font-bold opacity-0 translate-y-10">
        <BlurText
            v-if="showTitle2"
            text="votre bien. votre prix. votre décision"
            :delay="200"
            animate-by="words"
            direction="top"
            :threshold="0.1"
            root-margin="0px"
            :step-duration="0.35"
            class-name="justify-center"
        />
      </h1>

      <div ref="heroContent" class="grid md:grid-cols-2 text-4xl opacity-0 gap-10 md:gap-0 mt-10 md:mt-0">
        <h1 ref="leftText" class="md:max-w-md opacity-0 translate-x-[-50px]">
          chez <span class="font-dancuq">KALIVA</span>, vous vendez librement, rapidement et sans perte de valeur en commission.
        </h1>
        <h1 ref="rightText" class="md:max-w-md text-right ml-auto opacity-0 translate-x-[50px]">
          parce que vous êtes celui qui a investi, vous êtes celui qui décide.
        </h1>
      </div>


      <div class="opacity-0 translate-y-10 text-center md:text-start mx-auto" ref="ctaButton">
        <NuxtLink to="https://app.kaliva.ch/signup">
          <GsapButton variant="outlined"
                      class="!rounded-full h-16 px-10 !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black"
                      type="submit">
            rejoindre <span class="font-dancuq">KALIVA</span>
          </GsapButton>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SemiCircle from "~/components/icons/SemiCircle.vue";
import BlurText from "~/components/BlurText/BlurText.vue";
import EmailTickIcon from "~/components/icons/EmailTickIcon.vue";
import GsapButton from '@/components/common/GsapButton.vue'
import CkeckedIcon from '@/components/icons/CkeckedIcon.vue'

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const section2 = ref(null);
const mainTitle = ref(null);
const showTitle = ref(false);
const heroCard = ref(null);
const heroTitle = ref(null);
const heroContent = ref(null);
const leftText = ref(null);
const rightText = ref(null);
const ctaButton = ref(null);
const circlesWrapper = ref(null);
const circle2 = ref(null);
const circle3 = ref(null);
const circle4 = ref(null);
const showTitle2 = ref(null);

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
      end: "+=8000",
      scrub: true,
      pin: true,
    },
  });

  // Sequential reveal animation
  tl.to(mainTitle.value, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "power2.out",
    onStart: () => (showTitle.value = true),
    onReverseComplete: () => (showTitle.value = false),
  }).to(circlesWrapper.value, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "power2.out"
  }).to(circle2.value, {
    rotate: 0, duration: 2, ease: "power2.out"
  }).to(circle3.value, {
    rotate: 0, duration: 2, ease: "power2.out"
  }).to(circle4.value, {
    rotate: 0, duration: 2, ease: "power2.out"
  })


  animateSection2()
});

const animateSection2 = () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section2.value,
      start: "top top",
      end: "+=2000",
      scrub: true,
      pin: true,
    },
  });


  tl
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
      ease: "power2.out",
      onStart: () => {
        showTitle2.value = true
      },
      onReverseComplete: () => {
        showTitle2.value = false
      },
    }, "-=0.4")

    .to(heroContent.value, {
      opacity: 1,
      duration: 0.2
    })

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

    .to(ctaButton.value, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power2.out"
    }, "-=0.3");

}
</script>
<style lang="scss">
.circle-clip-path {
  @media (min-width: 768px) {
    clip-path: circle(57% at 50% 100%)
  }
}
</style>
