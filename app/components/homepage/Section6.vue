<template>
  <section ref="section" class="container mt-40 py-20 font-secondary h-screen">

    <Badge ref="badge" class="rounded-full mx-auto flex opacity-0 translate-y-10">
      <BankIcon class="!w-4 !h-4"/>
      vous êtes investisseur ?
    </Badge>

    <div class="flex max-w-4xl mx-auto mt-20">
      <h1 ref="headline" class="text-[90px] mx-auto leading-[80px] font-light opacity-0 translate-y-10">
        <BlurText
            v-if="showHeading"
            text="accédez à l’immobilier autrement."
            :delay="200"
            animate-by="words"
            direction="top"
            :threshold="0.1"
            root-margin="0px"
            :step-duration="0.35"
        />
      </h1>
      <div class="flex justify-between flex-col">
        <h5 ref="description" class="text-xl font-semibold opacity-0 translate-y-10">
          <div class="w-[300px]">

            <DecryptedText
                v-if="showHeading"
                text="Chez KΛLIVΛ, nous supprimons les barrières inutiles entre vous et les opportunités réelles."
                :speed="100"
                :max-iterations="10"
                :sequential="false"
                reveal-direction="start"
                :use-original-chars-only="false"
                animate-on="view"
            />
          </div>

        </h5>
        <div ref="ctaBtn" class="opacity-0 translate-y-10">
          <NuxtLink to="/signup">
            <GsapButton variant="outlined"
                        class="!rounded-full h-16 px-10 !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] w-full hover:text-black"
                        type="submit">
              rejoindre KΛLIVΛ
            </GsapButton>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
  <section class="min-h-screen container py-10" ref="section2">
    <div
        ref="featuresWrapper"
        class="rounded-3xl bg-[url('/homepage/section3-bg.png')] bg-cover bg-no-repeat py-20 px-20 opacity-0"
    >
      <h5 ref="featuresTitle" class="text-center text-white text-[60px] font-bold opacity-0 translate-y-10">
        <BlurText
            v-if="showHeading2"
            text="Pourquoi rejoindre KΛLIVΛ ?"
            :delay="200"
            animate-by="words"
            direction="top"
            :threshold="0.1"
            root-margin="0px"
            :step-duration="0.35"
            class-name="justify-center"
        />
      </h5>
      <div class="grid grid-cols-3 rounded-3xl text-white mt-20 border-8 border-white">
        <div class="border-r-8 border-white last:border-r-0" v-for="(card, i) in featureCards"
             :key="i">
          <div
              class="p-14 opacity-0 translate-y-10"
              :ref="el => cardsRefs[i] = el"
          >
            <div :ref="el => iconRefs[i] = el"
                 class="size-20 bg-white rounded-2xl flex items-center justify-center opacity-0 translate-y-10">
              <component :is="card.icon"/>
            </div>
            <h3 :ref="el => titleRefs[i] = el" class="text-4xl font-bold mt-6 opacity-0 translate-y-10">{{
                card.title
              }}</h3>
            <p :ref="el => descRefs[i] = el" class="mt-4 text-lg opacity-0 translate-y-10">{{ card.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {ref, onMounted} from "vue";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

import BankIcon from "~/components/icons/BankIcon.vue";
import Shape1 from "~/components/icons/Shape1.vue";
import Shape2 from "~/components/icons/Shape2.vue";
import Shape3 from "~/components/icons/Shape3.vue";
import BlurText from "~/components/BlurText/BlurText.vue";
import DecryptedText from "~/components/DecryptedText/DecryptedText.vue";
import GsapButton from "~/components/common/GsapButton.vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

// refs
const section = ref(null);
const section2 = ref(null);
const badge = ref(null);
const headline = ref(null);
const description = ref(null);
const ctaBtn = ref(null);
const showHeading = ref(false)
const featuresWrapper = ref(null);
const featuresTitle = ref(null);
const cardsRefs = ref([]);
const showHeading2 = ref(false)
const iconRefs = ref([]);
const titleRefs = ref([]);
const descRefs = ref([]);

// feature data
const featureCards = [
  {
    icon: Shape1,
    title: "des biens hors marché",
    text: "Découvrez des biens qui ne sont pas publiés sur les plateformes usuelles."
  },
  {
    icon: Shape2,
    title: "aucun intermédiaire",
    text: "Vous traitez directement avec le propriétaire. Sans frais d’agence ni pourcentage prélevé sur votre acquisition. Votre inscription forfaitaire de CHF 2’500 TTC par année vous donne un libre accès à tous les biens de la plateforme KΛLIVΛ."
  },
  {
    icon: Shape3,
    title: "gain de temps et efficacité",
    text: "Chaque annonce est vérifiée. Minutieusement préparée, vous ne perdrez plus de temps sur des biens non adaptés ou déjà vendus.\n"
  }
];

onMounted(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=2500",
      scrub: true,
      pin: true
    },
  });

  tl.to(badge.value?.$el || badge.value, {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"})
      .to(headline.value, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
        onStart: () => (showHeading.value = true),
        onReverseComplete: () => (showHeading.value = false),
      },)
      .to(description.value, {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"},)
      .to(ctaBtn.value, {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"},)


  const tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: section2.value,
      start: "top top",
      end: "+=2500",
      scrub: true,
      pin: true
    },
  });

  tl2
      .to(featuresWrapper.value, {
        opacity: 1, duration: 0.6,
        onStart: () => (showHeading2.value = true),
        onReverseComplete: () => (showHeading2.value = false),
      })
      .to(featuresTitle.value, {y: 0, opacity: 1, duration: 0.8, ease: "power2.out"})
      .to(cardsRefs.value, {y: 0, opacity: 1, stagger: 0.3, duration: 1, ease: "power2.out"},);


  cardsRefs.value.forEach((card, i) => {
    if (!card) return;
    tl2.to([iconRefs.value[i], titleRefs.value[i], descRefs.value[i]], {
      y: 0,
      opacity: 1,
      stagger: 0.1,
      duration: 0.6,
      ease: "power2.out"
    }, `-=${1.5 - (i * 0.2)}`);
  });
});
</script>
