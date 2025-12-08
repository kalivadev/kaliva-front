<template>
  <section ref="section2" class="container font-secondary mt-20 pt-20">
    <div ref="heroCard"
         class="rounded-3xl bg-[url('/homepage/bg-graphic.png')] bg-cover bg-no-repeat h-[618px] md:p-10 flex flex-col justify-between opacity-0 scale-95">

      <h1 ref="heroTitle"
          class="text-3xl md:text-[70px] text-center mx-auto md:leading-[70px] text-black font-bold opacity-0 translate-y-10">
        <BlurText
            v-if="showTitle2"
            text="Votre bien. Votre prix. Votre décision"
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
          chez KΛLIVΛ, vous vendez librement, rapidement et sans perte de valeur en commission.
        </h1>
        <h1 ref="rightText" class="md:max-w-md font-bold text-right ml-auto opacity-0 translate-x-[50px]">
          parce que vous êtes celui qui a investi, vous êtes celui qui décide.
        </h1>
      </div>


      <div class="opacity-0 translate-y-10 text-center md:text-start mx-auto" ref="ctaButton">
        <NuxtLink to="/signup">
          <DimensionalRift />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {ref, onMounted} from "vue";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import SemiCircle from "~/components/icons/SemiCircle.vue";
import BlurText from "~/components/BlurText/BlurText.vue";
import EmailTickIcon from "~/components/icons/EmailTickIcon.vue";
import DimensionalRift from '~/components/buttons/DimensionalRift.vue'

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
      end: "+=20",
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