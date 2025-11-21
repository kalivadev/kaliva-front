<template>
  <section ref="section" class="container py-10 font-secondary md:h-screen flex flex-col items-center justify-center">
    <Badge ref="badge" class="rounded-full mx-auto flex md:translate-y-10 mt-10 md:mt-0 text-2xl">
      <!-- <SheildIcon /> -->
      à propos de KΛLIVΛ
    </Badge>

    <h1 ref="headline"
      class="text-3xl md:text-[80px] font-semibold text-center mx-auto md:leading-[80px] mt-12 md:opacity-0 md:translate-y-10 min-h-[160px]">
      <BlurText v-if="width > 768 ? showHeadline : true" text="chez KΛLIVΛ, nous pensons que l’immobilier mérite mieux."
        :delay="200" class-name="justify-center" animate-by="words" direction="top" :threshold="0.1" root-margin="0px"
        :step-duration="0.35" />
    </h1>

    

    <div class="w-full flex-1 relative min-h-[600px] md:min-h-0">
      <ScrollStack :item-distance="80" :item-scale="0.05" :item-stack-distance="20">
        <ScrollStackItem v-for="(card, index) in cards" :key="index"
          item-class-name="bg-[#111] border border-white/10 flex flex-col justify-center items-start !h-[400px]">
          <h1 class="font-tertiary text-[80px] text-[#CECECE] leading-[70px]">
            0{{ index + 1 }}
          </h1>

          <h1 class="mt-10 leading-[50px] w-fit max-w-[500px] break-normal text-3xl md:text-4xl text-white">
            mieux {{ card }}
          </h1>
        </ScrollStackItem>
      </ScrollStack>
    </div>

  </section>
  <section ref="bgSection" class="md:min-h-screen md:container flex items-center justify-center">
    <div
      class="mt-10 md:mt-[140px] m-2 md:mx-0 rounded-3xl w-full bg-[url('/homepage/section3-bg.png')] bg-cover bg-no-repeat h-full py-20 md:py-0 md:h-[618px] flex items-center justify-center md:scale-95">
      <h1 ref="aboutTextRef"
        class="text-muted-foreground text-2xl px-2 md:text-5xl max-w-6xl text-center md:leading-[60px]">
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
import ScrollStack, { ScrollStackItem } from "~/components/ScrollStack/ScrollStack.vue";
import { useWindowSize } from '@vueuse/core'

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const badge = ref(null);
const headline = ref(null);
const bgSection = ref(null);
const aboutTextRef = ref(null);
const showHeadline = ref(false)
const { width, height } = useWindowSize()

const cards = ref([
  "qu’un système opaque, long et coûteux.",
  "qu’une commission calculée sur votre succès.",
  "qu’une simple vitrine digitale sans sélection.",
]);

onMounted(() => {
  // Main section animation

  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {


    const tl = gsap.timeline({
      scrollTrigger: {
        pinnedContainer: section.value,
        trigger: section.value,
        start: "top top",
        end: "+=3000",
        scrub: true,
        pin: true,
      },
    });

    // Separate animation for Badge and Headline (No Scrub)
    const introTl = gsap.timeline({
      scrollTrigger: {
        trigger: section.value,
        start: "top 60%", // Starts when section is partially visible
        toggleActions: "play none none reverse",
      }
    });

    introTl.to(badge.value?.$el, {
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
      "-=0.4"
    );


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
        gsap.set(letters, { opacity: 0.2 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: bgSection.value,
              start: "top 50%",
              end: "bottom 80%",
              scrub: 1,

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

  })
});
</script>
