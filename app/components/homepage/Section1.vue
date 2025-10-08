<template>
  <section ref="section"
           class="pt-20 pb-14 font-secondary relative bg-white text-black h-screen flex flex-col items-center justify-center">
    <h1 class="text-[80px] max-w-5xl text-center mx-auto leading-[80px] mt-10">
        <span ref="headline1" class="opacity-0 translate-y-10">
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
    <div ref="ctaBtn" class="opacity-0 translate-y-10 mt-10">
      <NuxtLink to="/signup">
        <GsapButton variant="outlined"
                    class="!rounded-full h-16 px-10 !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] w-full hover:text-black"
                    type="submit">
          rejoindre KΛLIVΛ
        </GsapButton>
      </NuxtLink>
    </div>


  </section>
</template>

<script setup>
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BlurText from "~/components/BlurText/BlurText.vue";
import GsapButton from "~/components/common/GsapButton.vue";


if (process.client) {
  gsap.registerPlugin(ScrollTrigger);

}

const section = ref(null);
const showHeading = ref(false)
const headline1 = ref(null);
const headline2 = ref(null);
const headline2b = ref(null);
const ctaBtn = ref(null);


onMounted(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=160%",
      scrub: 2,
      markers: true,
      pin: true
    },
  });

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
      .to(ctaBtn.value, {duration: 1})

});


</script>
