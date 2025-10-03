<template>
  <section ref="section" class="pt-40 pb-14 font-secondary relative bg-white text-black">
    <h1 class="text-[80px] max-w-5xl text-center mx-auto leading-[80px] mt-10">
      <span ref="headline1">

      <BlurText
          v-if="showHeading"
          text="les meilleures opportunités sont invisibles."
          :delay="200"
          class-name="text-[80px] font-semibold text-center justify-center"
          animate-by="words"
          direction="top"
          :threshold="0.1"
          root-margin="0px"
          :step-duration="0.35"
      />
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


    <div ref="ipadRef"
         class="flex items-center justify-center border-[10px] border-black rounded-[46px] mt-20 w-[60%] h-[800px] mx-auto overflow-hidden opacity-0 translate-y-10 bg-[url('/homepage/Ipad.png')] bg-cover bg-no-repeat">

      <h1 ref="kalivaRef" class="text-9xl font-bold text-black translate-y-10 opacity-0">
        <CircularText
            v-if="showKalivaText"
            text="KALIVA * KALIVA * KALIVA * "
            :spin-duration="20"
            on-hover="goBonkers"
            className="!text-6xl !font-bold !text-black w-[400px] h-[400px] font-tertiary"
        />

      </h1>
    </div>


  </section>
</template>

<script setup>
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "~/components/SplitText/SplitText.vue";
import CircularText from "~/components/CircularText/CircularText.vue";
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
const ipadRef = ref(null);
const showHeading = ref(false);
const section2 = ref(false);
const kalivaRef = ref(null)
const showKalivaText = ref(false)

onMounted(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top 80%",
      end: "+=80%",
      scrub: 2,
      markers: true,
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
      .to(headline2.value, {y: 0, opacity: 1, ease: "power2.out"})
      .to(headline2b.value, {y: 0, opacity: 1, ease: "power2.out"})
      .to(ctaBtn.value, {y: 0, opacity: 1, ease: "power2.out"})
      .to(ipadRef.value, {y: 0, opacity: 1, ease: "power2.out"})
  // .to(ipadRef.value, {scale: 1.1, delay: 1, ease: "power2.out"})

  startSection2()
});


const startSection2 = () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ipadRef.value,
      start: "top top",
      end: "+=200%",
      pin: true,
      anticipatePin: 1,
      pinType: "transform",
      markers: true,
      pinSpacing: true,
      scrub: true,
    },
  });

  tl.to(ipadRef.value, {
    scale: 1.1,
    margin: 0,
    duration: 0.8,
  }).to(kalivaRef.value, {
    opacity: 1,
    duration: 0.7,
    y: 0,
    onStart: () => (showKalivaText.value = true),
    onReverseComplete: () => (showKalivaText.value = false),
  }).to({}, {duration: 0.5})


};


</script>
