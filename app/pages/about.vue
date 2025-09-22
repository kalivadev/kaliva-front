<template>
  <div class="bg-white text-black">


    <section class="min-h-screen"></section>
    <section ref="section" class="container mt-20 py-20 font-secondary">
      <Badge ref="badge" class="rounded-full mx-auto flex opacity-0 translate-y-10">
        <SheildIcon/>
        À propos de KΛLIVΛ
      </Badge>

      <h1
          ref="headline"
          class="text-[80px] text-center mx-auto leading-[80px] mt-12 opacity-0 translate-y-10"
      >
        chez KΛLIVΛ, nous pensons <br/>
        que l’immobilier <span class="font-bold">mérite mieux.</span>
      </h1>

      <div ref="cardsContainer" class="grid grid-cols-3 gap-15 mt-20 opacity-0">
        <div
            v-for="(card, index) in cards"
            :key="index"
            class="text-[40px] opacity-0 translate-y-10"
            :ref="el => cardsRefs[index] = el"
        >
          <h1 class="font-tertiary text-[80px] text-[#CECECE] leading-[70px]">
            0{{ index + 1 }}
          </h1>
          <h1 class="mt-15 leading-[50px]">
            <span class="font-bold">mieux</span> {{ card }}
          </h1>
        </div>
      </div>

    </section>
    <section ref="bgSection" class="min-h-screen container flex items-center justify-center -mt-[260px]">
      <div
          class="mt-[140px] rounded-3xl w-full bg-[url('/homepage/section3-bg.png')] bg-cover bg-no-repeat h-[618px] flex items-center justify-center scale-95"
      >
        <h1
            ref="aboutTextRef"
            class="text-muted-foreground text-5xl max-w-6xl text-center leading-[60px]"
        >
          <span class="font-bold">KΛLIVΛ</span> est né d’une idée simple : connecter
          directement les propriétaires et les investisseurs sérieux, sans
          intermédiaire, sans pourcentage, et sans perte de valeur.
        </h1>
      </div>
    </section>
    <section class="min-h-screen"></section>
  </div>
</template>

<script setup lang="ts">
import {ref, onMounted} from "vue";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import SheildIcon from "~/components/icons/SheildIcon.vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref<HTMLElement | null>(null);
const badge = ref<HTMLElement | null>(null);
const headline = ref<HTMLElement | null>(null);
const cardsContainer = ref<HTMLElement | null>(null);
const cardsRefs = ref<HTMLElement[]>([]);
const bgSection = ref<HTMLElement | null>(null);
const aboutTextRef = ref<HTMLElement | null>(null);

const cards = ref([
  "qu’un système opaque, long, et coûteux.",
  "qu’une commission calculée sur votre succès.",
  "qu’une simple vitrine digitale sans sélection.",
]);

onMounted(() => {
  // Main section animation
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=1200",
      scrub: true,
      markers: true,
      pin: true,
    },
  });

  tl.to(badge.value?.$el || badge.value, {
    y: 0,
    opacity: 1,
    duration: 0.6,
    ease: "power2.out",
  })
      .to(
          headline.value,
          {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"},
          "-=0.3"
      )
      .to(cardsContainer.value, {opacity: 1, duration: 0.1})
      .to(
          cardsRefs.value,
          {
            y: 0,
            opacity: 1,
            stagger: 0.2,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.2"
      )


  // === Text split + letter animation for aboutTextRef ===
  const aboutText = aboutTextRef.value;
  if (aboutText) {
    const text = aboutText.textContent?.trim() || "";
    const hasProcessed = aboutText.querySelector(".letter");

    if (!hasProcessed) {
      // Replace content with wrapped spans
      aboutText.innerHTML =
          text
              .split(" ")
              .map(
                  (word) =>
                      `<span class="word" style="will-change: opacity; display: inline-block;">${word
                          .split("")
                          .map(
                              (letter) =>
                                  `<span class="letter text-white" style="will-change: opacity; display: inline-block;">${letter}</span>`
                          )
                          .join("")}</span>`
              )
              .join(" ") + " ";

      const letters = aboutText.querySelectorAll(".letter");
      gsap.set(letters, {opacity: 0.2});

      gsap
          .timeline({
            scrollTrigger: {
              trigger: bgSection.value,
              start: "top -10%",
              end: "+=1600",
              scrub: 1,
              pin: true,
              markers: {startColor: 'pink', endColor: 'pink',}, // remove in production
            },
          })
          .to(letters, {
            opacity: 1,
            duration: 1,
            stagger: 0.02,
            ease: "power2.out",
          });
    }
  }
});
</script>
