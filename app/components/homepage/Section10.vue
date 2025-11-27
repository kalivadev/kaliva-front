<template>
  <section ref="section" class="container md:mt-40 py-20 font-secondary">
    <Badge ref="badge" class="rounded-full mx-auto flex md:h-16 px-10 md:!text-3xl text-2xl">
      <!-- <HandGive class="!w-4 !h-4"/> -->
      vous êtes propriétaire ?
    </Badge>

    <h1 ref="headline"
        class="md:text-[80px] font-semibold text-3xl mx-auto md:leading-[80px] text-center max-w-7xl mt-20 md:opacity-0 md:translate-y-10">
      <BlurText
          v-if="width > 768 ? showHeading: true"
          text="vendre un bien immobilier ne devrait pas être complexe, long ou coûteux."
          :delay="200"
          animate-by="words"
          direction="top"
          :threshold="0.1"
          root-margin="0px"
          :step-duration="0.35"
          class-name="justify-center"
      />
    </h1>

    <p ref="subheadline" class="mt-8 text-2xl md:text-4xl text-center md:opacity-0 md:translate-y-10">
      chez <span class="font-dancuq">KALIVA</span>, nous vous redonnons le contrôle.
    </p>

    <section ref="featuresGrid"
             class="mt-10 md:mt-40 grid md:grid-cols-3 items-center gap-8 max-w-7xl mx-auto md:opacity-0">
      <div class="flex flex-col justify-between h-full gap-1">
        <div class="border text-center rounded-[24px] px-6 py-4 md:opacity-0 md:translate-y-10 left-card">
          <TickIcon stroke-width="3px" size="30px" class="mx-auto"/>
          <h1 class="text-2xl font-bold">zéro commission</h1>
          <p class="mt-5">vous payez un forfait fixe chaque mois. ce que vous vendez reste à vous, sans aucune restriction.</p>
        </div>
        <div class="border text-center rounded-[24px] px-6 py-4 md:opacity-0 md:translate-y-10 left-card">
          <TickIcon stroke-width="3px" size="30px" class="mx-auto"/>
          <h1 class="text-2xl font-bold">accès direct aux investisseurs</h1>
          <p class="mt-5">votre bien est présenté à un réseau privé d'investisseurs qualifiés, sans vitrine publique
            inutile.
          </p>
        </div>
      </div>

      <div ref="centerImage" class="md:opacity-0 scale-95">
        <img src="/homepage/ka.png" alt="ka" class="w-full">
      </div>

      <div class="flex flex-col justify-between h-full gap-1">
        <div class="border text-center rounded-[24px] px-6 py-4 md:opacity-0 md:translate-y-10 right-card">
          <TickIcon stroke-width="3px" size="30px" class="mx-auto"/>
          <h1 class="text-2xl font-bold">discrétion & efficacité</h1>
          <p class="mt-5">chaque annonce est diffusée en toute confidentialité. Vous recevez des offres fermes
            d'acheteurs sérieux en un délai limité.
          </p>
        </div>
        <div class="border text-center rounded-[24px] px-6 py-4 md:opacity-0 md:translate-y-10 right-card">
          <TickIcon stroke-width="3px" size="30px" class="mx-auto"/>
          <h1 class="text-2xl font-bold">prix de réserve</h1>
          <p class="mt-5">un prix de réserve est fixé entre vous et <span class="font-dancuq">KALIVA</span>. Si atteint, la vente se réalise. Sinon, vous
            décidez d'accepter ou non.</p>
        </div>
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
import {ref, onMounted} from "vue";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import HandGive from "~/components/icons/HandGive.vue";
import {Check as TickIcon} from "lucide-vue-next";
import BlurText from "~/components/BlurText/BlurText.vue";
import {useWindowSize} from '@vueuse/core'

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const badge = ref(null);
const headline = ref(null);
const subheadline = ref(null);
const featuresGrid = ref(null);
const centerImage = ref(null);
const showHeading = ref(false)
const {width, height} = useWindowSize()


onMounted(() => {

  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {


    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section.value,
        start: "top top",
        end: "+=1500",
        scrub: true,
        pin: true,
      },
    });

    // Get cards using class selectors
    const leftCards = gsap.utils.toArray('.left-card');
    const rightCards = gsap.utils.toArray('.right-card');

    // Sequential reveal of header elements
    tl.to(badge.value?.$el || badge.value, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.out"
    })
        .to(headline.value, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          onStart: () => (showHeading.value = true),
          onReverseComplete: () => (showHeading.value = false),
        }, "-=0.3")
        .to(subheadline.value, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out"
        }, "-=0.2")

        // Features grid container fade in
        .to(featuresGrid.value, {
          opacity: 1,
          duration: 0.2
        })

        // Left cards animate in
        .to(leftCards, {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 0.8,
          ease: "power2.out"
        }, "-=0.1")

        // Center image with scale effect
        .to(centerImage.value, {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out"
        }, "-=0.4")

        // Right cards animate in
        .to(rightCards, {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 0.8,
          ease: "power2.out"
        }, "-=0.6");


  })
});
</script>
