<template>
  <section ref="section" class="container py-10 font-secondary h-screen flex flex-col items-center justify-center">
    <Badge ref="badge" class="rounded-full mx-auto flex opacity-0 translate-y-10">
      <SheildIcon/>
      À propos de KΛLIVΛ
    </Badge>

    <h1
        ref="headline"
        class="text-[80px] text-center mx-auto leading-[80px] mt-12 opacity-0 translate-y-10 min-h-[160px]"
    >
      <BlurText
          v-if="showHeadline"
          text="chez KΛLIVΛ, nous pensons que l’immobilier mérite mieux."
          :delay="200"
          class-name="text-[80px] font-semibold text-center justify-center"
          animate-by="words"
          direction="top"
          :threshold="0.1"
          root-margin="0px"
          :step-duration="0.35"
      />
    </h1>

    <div ref="cardsContainer" class="flex justify-between mt-20 opacity-0 w-full">
      <div
          v-for="(card, index) in cards"
          :key="index"
          class="text-[40px] opacity-0 translate-y-10"
          :ref="el => cardsRefs[index] = el"
          :class="{ '-mr-5' : index ===2 }"
      >
        <h1 class="font-tertiary text-[80px] text-[#CECECE] leading-[70px]">
          0{{ index + 1 }}
        </h1>
        <h1 class="mt-15 leading-[50px] w-fit max-w-[390px]">
          <SplitText
              :text="`mieux ${card}`"
              :delay="0.3"
              :duration="0.3"
              ease="power3.out"
              split-type="chars"
              :from="{ opacity: 0, y: 40 }"
              :to="{ opacity: 1, y: 0 }"
              :threshold="0.1"
              root-margin="-100px"
              text-align="left"
          />
        </h1>
      </div>
    </div>

  </section>
  <section ref="bgSection" class="min-h-screen container flex items-center justify-center">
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
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SheildIcon from "~/components/icons/SheildIcon.vue";
import BlurText from "~/components/BlurText/BlurText.vue";
import SplitText from "~/components/SplitText/SplitText.vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const badge = ref(null);
const headline = ref(null);
const cardsContainer = ref(null);
const cardsRefs = ref([]);
const bgSection = ref(null);
const aboutTextRef = ref(null);
const showHeadline = ref(false)

const cards = ref([
  "qu’un système opaque, long, et coûteux.",
  "qu’une commission calculée sur votre succès.",
  "qu’une simple vitrine digitale sans sélection.",
]);

onMounted(() => {
  // Main section animation
  const tl = gsap.timeline({
    scrollTrigger: {
      pinnedContainer: section.value,
      trigger: section.value,
      start: "top top",
      end: "+=2000",
      scrub: true,
      pin: true,
      pinSpacing: true,
      pinSpacer: true,
      pinType: "transform",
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
          {
            y: 0, opacity: 1, duration: 0.6, ease: "power2.out", onStart: () => (showHeadline.value = true),
            onReverseComplete: () => (showHeadline.value = false),
          },
      )
      .to(cardsContainer.value, {opacity: 1, duration: 0.1})
      .to(
          cardsRefs.value,
          {
            y: 0,
            opacity: 1,
            stagger: 0.6,
            duration: 1.2,
            ease: "power2.out",
          },
      ).to(cardsRefs.value, {duration: 4,},)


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
              anticipatePin: 1,
              pinType: "transform",
              pinSpacing: true,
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
