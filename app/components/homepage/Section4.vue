<template>
  <section ref="section" class="container py-20 font-secondary md:h-screen">
    <!-- <Badge ref="badge" class="rounded-full mx-auto flex">
      <InfoIcon class="w-[18px] h-[18px]"/>
      propos de KΛLIVΛ
    </Badge> -->

    <h1 ref="headline"
        class="text-3xl md:text-[42px] text-center mx-auto md:leading-[88px] font-bold md:opacity-0 md:translate-y-80">
      <BlurText
          v-if="width > 768 ? showHeadline : true"
          text="un réseau exclusif pour"
          :delay="200"
          class-name="text-center justify-center text-[70px]"
          animate-by="words"
          direction="top"
          :threshold="0.1"
          root-margin="0px"
          :step-duration="0.35"
      />
      <BlurText
          v-if="width > 768 ? showHeadline : true"
          text="investisseurs qualifiés"
          :delay="200"
          class-name="text-center justify-center text-[70px]"
          animate-by="words"
          direction="top"
          :threshold="0.1"
          root-margin="0px"
          :step-duration="0.35"
      />
    </h1>


    <p ref="description" class="max-w-2xl mx-auto text-center mt-6 text-lg md:opacity-0 md:translate-y-10">
      notre plateforme propose un réseau réservé aux membres qualifiés, avec un processus clair et rapide : chaque
      annonce est validée, chaque investisseur est filtré, chaque transaction est directe.
    </p>


    <div ref="cardsContainer" class="grid md:grid-cols-3 gap-15 mt-20 md:opacity-0">
      <div :ref="el => cardsRefs[index] = el" v-for="(card, index) in cards"
           class="md:opacity-0 md:translate-y-10 h-full"
           :key="index">
        <TiltedCard
            :rotate-amplitude="14"
            :scale-on-hover="1.1"
            :show-mobile-warning="true"
            :show-tooltip="true"
            :display-overlay-content="false"

        >
          <SpotlightCard class-name="!p-0 border-0 h-full" spotlight-color="rgba(51, 51, 51, 0.45)">
            <div
                class="text-center border-8 border-muted-foreground/20 h-full rounded-3xl p-6"
            >
              <div
                  class="bg-gradient-to-b from-black to-[#333] size-10 flex items-center justify-center rounded-[14px] mx-auto">
                <component :is="card.icon"/>
              </div>
              <h1 class="text-xl font-bold mt-4">{{ card.title }}</h1>
              <p class="mt-3">{{ card.text }}</p>
              <!-- <h1 class="mt-6 font-sm font-bold">{{ card.footer }}</h1> -->
            </div>
          </SpotlightCard>
        </TiltedCard>
      </div>
    </div>

  </section>
  <section ref="section3" class="container py-20 font-secondary min-h-screen">
    <div ref="missionValues" class="md:grid md:grid-cols-2 gap-10">
      <div class="space-y-10 md:space-y-6">
        <div class=" md:opacity-0 md:translate-y-10" v-for="(block, i) in missionBlocks" :key="i"
             :ref="el => missionRefs[i] = el">
          <TiltedCard
              :rotate-amplitude="14"
              :scale-on-hover="1.1"
              :show-mobile-warning="true"
              :show-tooltip="true"
              :display-overlay-content="false"
          >
            <SpotlightCard class-name="!p-0 border-0" spotlight-color="rgba(51, 51, 51, 0.45)">
              <div
                  class="border-8 border-muted-foreground/20 rounded-3xl p-10"
              >
                <div class="flex items-center gap-10 border-b pb-10 mb-10">
                  <div>
                    <div
                        class="bg-gradient-to-b from-black to-[#333] size-[88px] flex items-center justify-center rounded-[14px] mx-auto">
                      <BullsEye/>
                    </div>
                  </div>
                  <h1 class="text-5xl font-bold" v-html="block.title"></h1>
                </div>
                <p class="text-2xl">{{ block.text }}</p>
              </div>
            </SpotlightCard>
          </TiltedCard>
        </div>
      </div>
      <div class="md:opacity-0 md:translate-y-10 h-full mt-10 md:mt-0" :ref="el => missionRefs[2] = el">
        <TiltedCard
            :rotate-amplitude="14"
            :scale-on-hover="1.1"
            :show-mobile-warning="true"
            :show-tooltip="true"
            :display-overlay-content="false"
        >
          <SpotlightCard class-name="!p-0 border-0 !h-full" spotlight-color="rgba(51, 51, 51, 0.45)">
            <section class="border-8 h-full border-muted-foreground/20 rounded-3xl p-10 pt-20  "
            >
              <div class="flex items-center gap-10 border-b pb-10 mb-10">
                <div>
                  <div
                      class="bg-gradient-to-b from-black to-[#333] size-[88px] flex items-center justify-center rounded-[14px] mx-auto">
                    <BullsEye/>
                  </div>
                </div>
                <h1 class="text-5xl font-bold">nos <br> valeurs</h1></div>
              <p class="text-2xl"><span class="font-bold">transparence</span> <br> aucune commission superflue, aucun
                frais
                imprévu : une transparence totale. </p>
              <p class="text-2xl mt-15"><span class="font-bold">discrétion</span> <br> vos informations et transactions
                sont
                soigneusement protégées. </p>
              <p class="text-2xl mt-15"><span class="font-bold">performance</span> <br> un processus soigneusement
                élaboré
                pour garantir une rapidité optimale </p>
            </section>
          </SpotlightCard>
        </TiltedCard>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import InfoIcon from "~/components/icons/InfoIcon.vue";
import DoubleTick from "~/components/icons/DoubleTick.vue";
import HandshakeIcon from "~/components/icons/HandshakeIcon.vue";
import UserSheild from "~/components/icons/UserSheild.vue";
import BullsEye from "~/components/icons/BullsEye.vue";
import BlurText from "~/components/BlurText/BlurText.vue";
import TiltedCard from "~/components/TiltedCard/TiltedCard.vue";
import SpotlightCard from "~/components/SpotlightCard/SpotlightCard.vue";
import CountUp from "~/components/CountUp/CountUp.vue";
import CounterAnimation from "~/components/homepage/CounterAnimation.vue";
import { useWindowSize } from '@vueuse/core'

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const section2 = ref(null);
const section3 = ref(null);
const badge = ref(null);
const headline = ref(null);
const description = ref(null);
const cardsContainer = ref(null);
const cardsRefs = ref([]);
const statsRow = ref(null);
const statsRefs = ref([]);
const missionValues = ref(null);
const missionRefs = ref([]);
const showHeadline = ref(false)
const {width, height} = useWindowSize()

const cards = [
  {
    icon: DoubleTick,
    title: "annonces validées",
    text: "chaque opportunité d'investissement est rigoureusement vérifiée par notre équipe d'experts avant publication.",
    footer: "100% vérifiées"
  },
  {
    icon: UserSheild,
    title: "investisseurs filtrés",
    text: "accès exclusif aux investisseurs qualifiés et vérifiés, garantissant des interactions de haute qualité.",
    footer: "réseau qualifié"
  },
  {
    icon: HandshakeIcon,
    title: "transactions directes",
    text: "processus simplifié et transparent pour des transactions rapides et sécurisées entre parties.",
    footer: "contact direct"
  }
];


const missionBlocks = [
  {
    title: "notre <br> mission",
    text: "redonner aux propriétaires le contrôle total de leur vente, et offrir aux investisseurs un accès confidentiel à des biens sélectionnés, hors marché."
  },
  {
    title: "notre <br> vision",
    text: "créer un nouveau standard immobilier où la technologie sert la simplicité, et où la valeur reste entre les mains de ceux qui la créent."
  },
];

onMounted(() => {

  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {


    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section.value,
        start: "top top",
        end: "+=1000", // extended scroll range for smoother motion
        scrub: 1.5, // makes scrub smoother and more elastic,
        pin: true,
        pinSpacing: true,
        pinSpacer: true,
        pinType: "transform",

      },
    });


    gsap
        .timeline({
          scrollTrigger: {
            trigger: section.value, start: "top bottom", end: "bottom 90%", scrub: 1,
          },
        }).to(headline.value, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power2.out",
      onStart: () => (showHeadline.value = true),
      onReverseComplete: () => (showHeadline.value = false),
    }, "-=0.5")
        .to(description.value, {y: 0, opacity: 1, duration: 1.2, ease: "power2.out"}, "-=0.4")
        .to(cardsContainer.value, {opacity: 1, duration: 0.5})
        .to(cardsRefs.value, {y: 0, opacity: 1, stagger: 0.4, duration: 1.5, ease: "power2.out"}, "-=0.3")


    animateSection3()
  })
});


const animateSection3 = () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section3.value,
      start: "top top",
      end: "+=100", // extended scroll range for smoother motion
      scrub: 1.5, // makes scrub smoother and more elastic,
      pin: true,
      pinSpacing: true,
      pinSpacer: true,
      pinType: "transform",
    },
  });


  gsap
      .timeline({
        scrollTrigger: {
          trigger: section3.value, start: "top bottom", end: "bottom 90%", scrub: 1,
        },
      }).to(missionValues.value, {opacity: 1, duration: 1})
      .to(missionRefs.value, {y: 0, opacity: 1, stagger: 0.4, duration: 1.5, ease: "power2.out"},)

}
</script>
