<template>
  <section ref="section" class="py-20 pb-14 font-secondary">
    <h1 class="text-[80px] max-w-5xl text-center mx-auto leading-[80px]">
        <span ref="headline1" class="block">
           <SplitText
               v-if="showHeading"
               text="les meilleures opportunités"
               :delay="20"
               :duration="0.3"
               ease="power3.out"
               split-type="chars"
               :from="{ opacity: 0, y: 40 }"
               :to="{ opacity: 1, y: 0 }"
               :threshold="0.1"
               root-margin="-100px"
               text-align="center"
           />
        </span>
      <span ref="headline1b" class="block  opacity-0 translate-y-10">
          sont
        <span class="font-bold">
          invisibles.
        </span>
        </span>
    </h1>

    <h1 ref="headline2" class="opacity-0 translate-y-10 mx-auto mt-6 text-[32px] max-w-3xl text-center">
      KΛLIVΛ est le cercle privé qui vous donne accès au
    </h1>
    <h1 ref="headline2b" class="opacity-0 translate-y-10 mx-auto text-[32px] text-center">
      marché immobilier caché.
    </h1>
    <div ref="ctaBtn" class="opacity-0 translate-y-10">
      <NuxtLink to="/signup">
        <Button
            variant="outline"
            class="rounded-full h-16 px-10 bg-gradient-to-b from-black to-[#333] mt-6 text-3xl mx-auto flex cursor-target hover:text-white"
        >
          rejoindre KΛLIVΛ
        </Button>
      </NuxtLink>
    </div>
  </section>

</template>

<script setup>
import { onMounted, ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedContent from "~/components/AnimatedContent/AnimatedContent.vue";
import SplitText from "~/components/SplitText/SplitText.vue";
import BlurText from "~/components/BlurText/BlurText.vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const headline1 = ref(null);
const headline1b = ref(null);
const headline2 = ref(null);
const headline2b = ref(null);
const ctaBtn = ref(null);
const imagesContainerRef = ref(null);
const ipadImg = ref(null);
const section2 = ref(null);
const kalivaRef = ref(null);
const showKalivaText = ref(false);
const showHeading = ref(false);

onMounted(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top 70%",
      end: "+=70%",
      scrub: 2,
    },
  });

  // Animate first line, then second line, then headline2
  tl.to(headline1.value, {
    y: 0,
    opacity: 1,
    ease: "power2.out",
    onStart: () => (showHeading.value = true),
    onReverseComplete: () => (showHeading.value = false),
  })
      .to(headline1b.value, {y: 0, opacity: 1, ease: "power2.out"})
      .to(headline2.value, {y: 0, opacity: 1, ease: "power2.out"})
      .to(headline2b.value, {y: 0, opacity: 1, ease: "power2.out"})
      .to(ctaBtn.value, {y: 0, opacity: 1, ease: "power2.out"})
});


</script>
