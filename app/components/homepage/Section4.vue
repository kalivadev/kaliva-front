<template>
  <section ref="section" class="container py-20 font-secondary">
    <Badge ref="badge" class="rounded-full mx-auto flex opacity-0 translate-y-10">
      <InfoIcon class="w-[18px] h-[18px]"/>
      propos de KΛLIVΛ
    </Badge>

    <h1 ref="headline"
        class="text-[42px] max-w-lg text-center mx-auto leading-[48px] font-bold mt-12 opacity-0 translate-y-10">
      Un réseau exclusif pour investisseurs qualifiés
    </h1>

    <p ref="description" class="max-w-2xl mx-auto text-center mt-6 text-lg opacity-0 translate-y-10">
      Notre plateforme propose un réseau réservé aux membres qualifiés, avec un processus clair et rapide : chaque
      annonce est validée, chaque investisseur est filtré, chaque transaction est directe.
    </p>

    <div ref="cardsContainer" class="grid grid-cols-3 gap-15 mt-20 opacity-0">
      <div
          v-for="(card, index) in cards"
          :key="index"
          class="text-center border-8 border-muted-foreground/20 rounded-2xl p-6 opacity-0 translate-y-10"
          :ref="el => cardsRefs[index] = el"
      >
        <div
            class="bg-gradient-to-b from-black to-[#333] size-10 flex items-center justify-center rounded-[14px] mx-auto">
          <component :is="card.icon"/>
        </div>
        <h1 class="text-xl font-bold mt-4">{{ card.title }}</h1>
        <p class="mt-3">{{ card.text }}</p>
        <h1 class="mt-6 font-sm font-bold">{{ card.footer }}</h1>
      </div>
    </div>

    <div ref="statsRow"
         class="grid grid-cols-3 border-y-8 text-center border-muted-foreground/20 mt-10 py-10 opacity-0">
      <div v-for="(stat, i) in stats" :key="i" class="opacity-0 translate-y-10" :ref="el => statsRefs[i] = el">
        <h3 class="font-bold text-3xl">{{ stat.value }}</h3>
        <h3 class="text-sm text-secondary-foreground mt-1">{{ stat.label }}</h3>
      </div>
    </div>

    <div ref="missionValues" class="grid grid-cols-2 gap-10 mt-20 opacity-0">
      <div v-for="(block, i) in missionBlocks" :key="i"
           class="border-8 border-muted-foreground/20 rounded-2xl p-10 opacity-0 translate-y-10"
           :ref="el => missionRefs[i] = el">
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
    </div>

    <NuxtLink to="/signup">
      <Button ref="ctaBtn"
              variant="outline"
              class="rounded-full h-16 px-10 bg-gradient-to-b from-black to-[#333] mt-15 text-3xl mx-auto flex opacity-0 translate-y-10"
      >
        rejoindre KΛLIVΛ
      </Button>
    </NuxtLink>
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

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const badge = ref(null);
const headline = ref(null);
const description = ref(null);
const cardsContainer = ref(null);
const cardsRefs = ref([]);
const statsRow = ref(null);
const statsRefs = ref([]);
const missionValues = ref(null);
const missionRefs = ref([]);
const ctaBtn = ref(null);

const cards = [
  {
    icon: DoubleTick,
    title: "Annonces Validées",
    text: "Chaque opportunité d'investissement est rigoureusement vérifiée par notre équipe d'experts avant publication.",
    footer: "100% Vérifiées"
  },
  {
    icon: UserSheild,
    title: "Investisseurs Filtrés",
    text: "Accès exclusif aux investisseurs qualifiés et vérifiés, garantissant des interactions de haute qualité.",
    footer: "Réseau Qualifié"
  },
  {
    icon: HandshakeIcon,
    title: "Transactions Directes",
    text: "Processus simplifié et transparent pour des transactions rapides et sécurisées entre parties.",
    footer: "Contact Direct"
  }
];

const stats = [
  {value: "98%", label: "Taux de validation"},
  {value: "24h", label: "Délai moyen"},
  {value: "100%", label: "Transactions sécurisées"},
];

const missionBlocks = [
  {
    title: "notre <br> mission",
    text: "Redonner aux propriétaires le contrôle total de leur vente, et offrir aux investisseurs un accès confidentiel à des biens sélectionnés, hors marché."
  },
  {
    title: "nos <br> valeurs",
    text: "Redonner aux propriétaires le contrôle total de leur vente, et offrir aux investisseurs un accès confidentiel à des biens sélectionnés, hors marché."
  },
];

onMounted(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=2000",
      scrub: true,
      pin: true,
      markers: true, // remove in production
      anticipatePin: 1,
      pinType: "transform",
      pinSpacing: true,
    },
  });

  tl.to(badge.value?.$el || badge.value, {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"})
      .to(headline.value, {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"}, "-=0.3")
      .to(description.value, {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"}, "-=0.2")
      .to(cardsContainer.value, {opacity: 1, duration: 0.1})
      .to(cardsRefs.value, {y: 0, opacity: 1, stagger: 0.3, duration: 1, ease: "power2.out"}, "-=0.2")
      .to(statsRow.value, {opacity: 1, duration: 0.2})
      .to(statsRefs.value, {y: 0, opacity: 1, stagger: 0.2, duration: 0.8, ease: "power2.out"}, "-=0.1")
      .to(missionValues.value, {opacity: 1, duration: 0.2})
      .to(missionRefs.value, {y: 0, opacity: 1, stagger: 0.3, duration: 1, ease: "power2.out"}, "-=0.2")
      .to(ctaBtn.value, {y: 0, opacity: 1, duration: 0.8, ease: "power2.out"}, "-=0.3");
});
</script>
