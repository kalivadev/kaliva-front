<template>
  <div>

    <section ref="section" class="min-h-screen py-20 font-secondary">
      <h1 ref="headline1" class="opacity-0 translate-y-10 text-[80px] max-w-5xl text-center mx-auto leading-[80px]">
        les meilleures opportunités sont
        <span class="font-bold">invisibles.</span>
      </h1>

      <h1 ref="headline2" class="opacity-0 translate-y-10 mx-auto mt-6 text-[32px] max-w-3xl text-center">
        KΛLIVΛ est le cercle privé qui vous donne accès au marché immobilier caché.
      </h1>
      <div ref="ctaBtn" class="opacity-0 translate-y-10">
        <NuxtLink to="/signup">
          <Button
              variant="outline"
              class=" rounded-full h-16 px-10 bg-gradient-to-b from-black to-[#333] mt-6 text-3xl mx-auto flex"
          >
            rejoindre KΛLIVΛ
          </Button>
        </NuxtLink>
      </div>
    </section>
    <section class="-mt-[calc(100vh-40vh)] h-screen" ref="section2">
      <div ref="imagesContainerRef"
           class="absolute flex opacity-0 border-[10px] border-black rounded-[46px] overflow-y-hidden overflow-x-auto scrollbar-hide mt-[116px] w-[60%] h-[800px] snap-mandatory snap-x">
        <img
            ref="ipadImg"
            src="/homepage/Ipad.png"
            class="z-20 w-full object-cover snap-center flex-shrink-0"
            alt="ipad"
        />

      </div>
    </section>
  </div>
</template>
<script setup>
import { onMounted, ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const headline1 = ref(null);
const headline2 = ref(null);
const ctaBtn = ref(null);
const imagesContainerRef = ref(null);
const ipadImg = ref(null)
const section2 = ref(null)

onMounted(() => {
  gsap.set(imagesContainerRef.value, {left: '50%', translateX: '-50%',})

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=150%",
      pin: true,
      scrub: 2,

    },
  });

  // Intro animations
  tl.to(headline1.value, {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"}, '0.1')
      .to(headline2.value, {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"}, '0.2')
      .to(ctaBtn.value, {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"}, '0.3')
      .to(imagesContainerRef.value, {y: 0, opacity: 1, delay: 0.4, duration: 0.3, ease: "power2.out"}, "0.4")

  startSection2()
});

const startSection2 = () => {


  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section2.value,
      start: "top top",
      end: "+=250%",
      pin: true,
      scrub: true,

    },
  });

  // 🔹 Phase 1: Grow the container
  tl.to(imagesContainerRef.value, {
    margin: 0,
    top: '50%',
    translateY: '-50%',
    left: '50%',
    translateX: '-50%',
    width: '100%',
    height: '100%',
    border: '0',
    borderRadius: '0',
    duration: 0.3,
    ease: "power2.out"
  });


};
</script>
