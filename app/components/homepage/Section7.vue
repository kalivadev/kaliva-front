<template>
  <section ref="section" class="container mt-40 py-20 bg-white text-black font-secondary">
    <h1 ref="sectionTitle" class="text-[62px] font-bold text-center mx-auto">
      comment fonctionne KΛLIVΛ ?
    </h1>
    <div ref="cardsWrapper" class="grid grid-cols-4 mt-20 max-w-7xl mx-auto">
      <div
          v-for="(card, i) in cards"
          :key="i"
          class="p-8 bg-[#DDDDDD] rounded-4xl"
      >
        <div class="flex gap-6 items-center">
          <h1 class="count text-[#B4B4B4] text-6xl font-bold font-tertiary">{{ card.count }}</h1>
          <h1 class="card-title text-xl font-bold">{{ card.title }}</h1>
        </div>
        <p class="desc text-xl mt-4">
          {{ card.desc }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const section = ref<HTMLElement | null>(null);
const sectionTitle = ref<HTMLElement | null>(null);
const cardsWrapper = ref<HTMLElement | null>(null);

const cards = [
  {
    count: "01",
    title: "rejoindre la plateforme",
    desc: "créer votre profil KALIVA et accédez à son réseau exclusif.",
  },
  {
    count: "02",
    title: "recevez des opportunités",
    desc: "chaque bien est disponible durant 30 jours dès sa parution.",
  },
  {
    count: "03",
    title: "faites votre offre en toute discrétion.",
    desc: "chaque offre est transmise au vendeur sans qu’elle soit communiquée sur KALIVA.",
  },
  {
    count: "04",
    title: "investissez simplement",
    desc: "Sans négociation interminable, le propriétaire vendra si son prix de réserve est atteint.",
  },
];

onMounted(() => {
  if (!cardsWrapper.value) return;

  const cardEls = cardsWrapper.value.querySelectorAll(".p-8");

  // Animate section title with scrub
  gsap.fromTo(
      sectionTitle.value,
      { opacity: 0, y: -50 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: section.value,
          start: "top 30%",
          end: "+=2000",
          scrub: true,
        },
      }
  );

  // Animate each card
  cardEls.forEach((card, i) => {
    const count = card.querySelector(".count");
    const title = card.querySelector(".card-title");
    const desc = card.querySelector(".desc");

    // Rotate cards from normal → tilted
    gsap.fromTo(
        card,
        { rotate: 0, opacity: 0 },
        {
          rotate: i % 2 === 0 ? -15 : 15,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            end: "top 30%",
            scrub: true,
          },
        }
    );

    // Animate inner text
    gsap.fromTo(
        [count, title, desc],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            end: "top 30%",
            scrub: true,
          },
        }
    );
  });
});
</script>
