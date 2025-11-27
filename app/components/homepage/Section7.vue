<template>
  <section ref="section" class="min-h-screen flex flex-col justify-center py-20 bg-[#DDDDDD] text-black font-secondary ">
    <div class="container mx-auto">
      <h1 ref="sectionTitle" class="mt-20 text-4xl md:text-[62px] font-bold text-center mx-auto md:opacity-0 md:translate-y-10">
        comment fonctionne <span class="font-dancuq">KALIVA</span> ?
      </h1>
      <div ref="cardsWrapper" class="grid md:grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-12 md:mt-20 max-w-7xl mx-auto md:opacity-0 pt-20">
        <div
            v-for="(card, i) in cards"
            :key="i"
            :ref="el => cardRefs[i] = el"
            class="p-6 lg:p-8 bg-white rounded-4xl md:opacity-0 scale-95 mt-20 w-full max-w-[340px] mx-auto"
            :class="i % 2 === 0 ? 'rotate-[-15deg]' : 'rotate-[15deg]'"
        >
          <div class="flex gap-6 items-center">
            <h1 :ref="el => countRefs[i] = el"
                class="count text-[#B4B4B4] text-4xl lg:text-6xl font-bold font-tertiary md:opacity-0 md:translate-y-5">{{
                card.count
              }}</h1>
            <h1 :ref="el => titleRefs[i] = el" class="card-title text-xl font-bold md:opacity-0 md:translate-y-5">{{
                card.title
              }}</h1>
          </div>
          <p :ref="el => descRefs[i] = el" class="desc text-xl mt-4 md:opacity-0 md:translate-y-5" v-html="card.desc"></p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const sectionTitle = ref(null);
const cardsWrapper = ref(null);
const cardRefs = ref([]);
const countRefs = ref([]);
const titleRefs = ref([]);
const descRefs = ref([]);

const cards = [
  {
    count: "01",
    title: "rejoindre la plateforme",
    desc: "créer votre profil <span class=\"font-dancuq\">KALIVA</span> et accédez à son réseau exclusif.",
  },
  {
    count: "02",
    title: "recevez des opportunités",
    desc: "chaque bien est disponible durant 30 jours dès sa parution.",
  },
  {
    count: "03",
    title: "faites votre offre en toute discrétion",
    desc: "chaque offre est transmise au vendeur sans qu'elle soit communiquée sur <span class=\"font-dancuq\">KALIVA</span>.",
  },
  {
    count: "04",
    title: "investissez simplement",
    desc: "sans négociation interminable, le propriétaire vendra si son prix de réserve est atteint.",
  },
];

onMounted(() => {

  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section.value,
        start: "top top",
        end: "+=2000",
        scrub: true,
        pin: true,
      },
    });

    // Section title slides up
    tl.to(sectionTitle.value, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power2.out"
    })

        // Cards wrapper fades in
        .to(cardsWrapper.value, {
          opacity: 1,
          duration: 0.2
        })

        // Cards animate in with stagger
        .to(cardRefs.value, {
          opacity: 1,
          scale: 1,
          stagger: 0.2,
          marginTop: 0,
          duration: 1,
          ease: "power2.out"
        }, "-=0.1");

    // Animate card contents with stagger for each card
    cardRefs.value.forEach((card, i) => {
      if (!card) return;

      tl.to([countRefs.value[i], titleRefs.value[i], descRefs.value[i]], {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out"
      }, `-=${1.5 - (i * 0.2)}`);
    });
  })
});
</script>
