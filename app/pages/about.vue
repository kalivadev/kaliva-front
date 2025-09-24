<template>
  <section ref="section" class="container mt-40 py-20 font-secondary bg-w">
    <Badge ref="badge" class="rounded-full mx-auto flex opacity-0 translate-y-10">
      <HandGive class="!w-4 !h-4"/>
      vous êtes propriétaire ?
    </Badge>

    <h1
        ref="headline"
        class="text-[80px] mx-auto leading-[80px] text-center max-w-7xl mt-20 opacity-0 translate-y-10"
    >
      Vendre un bien immobilier ne <span class="font-bold">devrait pas être</span> complexe, long ou coûteux.
    </h1>

    <p ref="description" class="mt-8 text-4xl text-center opacity-0 translate-y-10">
      chez KΛLIVΛ, nous vous redonnons le contrôle.
    </p>

    <section
        ref="cardsContainer"
        class="mt-40 grid grid-cols-3 items-center gap-8 max-w-7xl mx-auto opacity-0"
    >
      <div class="flex flex-col justify-between h-full gap-1">
        <div
            class="border text-center rounded-[24px] px-6 py-4 opacity-0 translate-y-10"
            ref="card"
        >
          <TickIcon stroke-width="3px" size="30px" class="mx-auto"/>
          <h1 class="text-2xl font-bold">zéro commission</h1>
          <p class="mt-5">vous payez un forfait fixe chaque mois. Ce que vous vendez reste à vous, sans aucune
            restriction.</p>
        </div>
        <div
            class="border text-center rounded-[24px] px-6 py-4 opacity-0 translate-y-10"
            ref="card"
        >
          <TickIcon stroke-width="3px" size="30px" class="mx-auto"/>
          <h1 class="text-2xl font-bold">accès direct aux investisseurs</h1>
          <p class="mt-5">votre bien est présenté à un réseau privé d’investisseurs qualifiés, sans vitrine publique inutile.</p>
        </div>
      </div>

      <div>
        <img src="/homepage/ka.png" alt="ka" class="w-full opacity-0 translate-y-10" ref="centerImage"/>
      </div>

      <div class="flex flex-col justify-between h-full gap-1">
        <div
            class="border text-center rounded-[24px] px-6 py-4 opacity-0 translate-y-10"
            ref="card"
        >
          <TickIcon stroke-width="3px" size="30px" class="mx-auto"/>
          <h1 class="text-2xl font-bold">discrétion & efficacité</h1>
          <p class="mt-5">chaque annonce est diffusée en toute confidentialité. Vous recevez des offres fermes
            d’acheteurs sérieux en un délai limité.</p>
        </div>
        <div
            class="border text-center rounded-[24px] px-6 py-4 opacity-0 translate-y-10"
            ref="card"
        >
          <TickIcon stroke-width="3px" size="30px" class="mx-auto"/>
          <h1 class="text-2xl font-bold">prix de réserve</h1>
          <p class="mt-5">un prix de réserve est fixé entre vous et KΛLIVΛ. Si atteint, la vente se réalise. Sinon, vous
            décidez d’accepter ou non.</p>
        </div>
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import HandGive from "~/components/icons/HandGive.vue";
import { Check as TickIcon } from "lucide-vue-next";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const badge = ref(null);
const headline = ref(null);
const description = ref(null);
const cardsContainer = ref(null);
const cards = ref<HTMLElement[]>([]);
const centerImage = ref(null);

onMounted(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=1500",
      scrub: true,
      pin: true,
      markers: true, // remove in production
    },
  });

  tl.to(badge.value, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" })
      .to(headline.value, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.3")
      .to(description.value, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.2")
      .to(cardsContainer.value, { opacity: 1, duration: 0.1 })
      .to(cards.value, { y: 0, opacity: 1, stagger: 0.3, duration: 1, ease: "power2.out" }, "-=0.2")
      .to(centerImage.value, { y: 0, opacity: 1, duration: 1, ease: "power2.out" }, "-=0.4");
});
</script>
