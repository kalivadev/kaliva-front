<template>
  <section ref="section" class="container mt-40 py-20 bg-white text-black font-secondary">
    <!-- Badge -->
    <Badge ref="badge" class="rounded-full mx-auto flex opacity-0 translate-y-10">
      <BankIcon class="!w-4 !h-4"/>
      vous êtes investisseur ?
    </Badge>

    <!-- Main headline + text/button -->
    <div class="flex max-w-4xl mx-auto mt-20">
      <h1 ref="headline" class="text-[90px] mx-auto leading-[80px] opacity-0 translate-y-10">
        Accédez à l’immobilier <span class="font-bold">autrement.</span>
      </h1>
      <div class="flex justify-between flex-col">
        <h5 ref="description" class="text-lg opacity-0 translate-y-10">
          Chez KΛLIVΛ, nous supprimons les barrières inutiles entre vous et les opportunités réelles.
        </h5>

        <NuxtLink to="/signup">
          <Button
              ref="ctaBtn"
              variant="outline"
              class="rounded-full h-16 px-10 bg-gradient-to-b from-black to-[#333] mt-15 text-3xl mx-auto flex opacity-0 translate-y-10"
          >
            rejoindre KΛLIVΛ
          </Button>
        </NuxtLink>
      </div>
    </div>

    <!-- Feature cards -->
    <div
        ref="featuresWrapper"
        class="mt-[140px] rounded-3xl bg-[url('/homepage/section3-bg.png')] bg-cover bg-no-repeat py-20 px-20 opacity-0"
    >
      <h5 ref="featuresTitle" class="text-center text-white text-[60px] font-bold opacity-0 translate-y-10">
        Pourquoi rejoindre KΛLIVΛ ?
      </h5>
      <div class="grid grid-cols-3 rounded-3xl text-white mt-20 rounded-2xl border-8 border-white">
        <div
            v-for="(card, i) in featureCards"
            :key="i"
            class="p-14 border-r-8 border-white last:border-r-0 opacity-0 translate-y-10"
            :ref="el => cardsRefs[i] = el"
        >
          <div class="size-20 bg-white rounded-2xl flex items-center justify-center">
            <component :is="card.icon"/>
          </div>
          <h3 class="text-4xl font-bold mt-6">{{ card.title }}</h3>
          <p class="mt-4 text-lg">{{ card.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import BankIcon from "~/components/icons/BankIcon.vue";
import Shape1 from "~/components/icons/Shape1.vue";
import Shape2 from "~/components/icons/Shape2.vue";
import Shape3 from "~/components/icons/Shape3.vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

// refs
const section = ref(null);
const badge = ref(null);
const headline = ref(null);
const description = ref(null);
const ctaBtn = ref(null);

const featuresWrapper = ref(null);
const featuresTitle = ref(null);
const cardsRefs = ref([]);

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
    text: "Vous traitez directement avec le propriétaire. Sans frais d’agence ni pourcentage..."
  },
  {
    icon: Shape3,
    title: "gain de temps et efficacité",
    text: "Chaque annonce est vérifiée. Minutieusement préparée, vous ne perdrez plus de temps..."
  }
];

onMounted(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=2500",
      scrub: true,
      pin: true,
      markers: true, // remove later
      anticipatePin: 1,
      pinType: "transform",
      pinSpacing: true,
    },
  });

  tl.to(badge.value?.$el || badge.value, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" })
      .to(headline.value, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.3")
      .to(description.value, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.2")
      .to(ctaBtn.value, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.2")
      .to(featuresWrapper.value, { opacity: 1, duration: 0.6 })
      .to(featuresTitle.value, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" })
      .to(cardsRefs.value, { y: 0, opacity: 1, stagger: 0.3, duration: 1, ease: "power2.out" }, "-=0.2");
});
</script>
