<template>
  <div>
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
    <section class="h-screen" ref="section2">
      <div
          ref="imagesContainerRef"
          class="absolute flex border-[10px] border-black rounded-[46px] w-[60%] h-[80%] left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 overflow-hidden"
      >
        <img
            ref="ipadImg"
            src="/homepage/Ipad.png"
            class="z-20 w-full object-cover snap-center flex-shrink-0"
            alt="ipad"
        />
        <h1
            ref="kalivaRef"
            class="text-9xl font-bold absolute top-[40%] left-1/2 -translate-1/2 z-20"
        >

          <BlurText
              v-if="showKalivaText"
              text="KΛLIVΛ"
              :delay="200"
              class-name="text-9xl font-bold  text-center"
              animate-by="letters"
              direction="top"
              :threshold="0.1"
              root-margin="0px"
              :step-duration="0.35"

          />
        </h1>
      </div>
    </section>
  </div>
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

  startSection2();
});

const startSection2 = () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section2.value,
      start: "top top",
      end: "+=200%",
      pin: true,
      scrub: true,
      markers: true
    },
  });

  tl.to(imagesContainerRef.value, {
    y: 0, opacity: 1, ease: "power2.out",
    margin: 0,
    width: "100%",
    height: "100%",
    border: "0",
    borderRadius: "0",
    duration: 0.8,
  })
      .to(kalivaRef.value, {
        onStart: () => (showKalivaText.value = true),
        onReverseComplete: () => (showKalivaText.value = false),
      })
      .to({}, {duration: 0.5});
};

</script>
