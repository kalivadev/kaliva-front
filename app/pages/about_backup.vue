<template>
  <div class="bg-foreground text-background">
    <div class="min-h-screen bg-black"></div>
    <section ref="section" class="min-h-screen py-20 font-secondary">
      <h1 ref="headline1" class="opacity-0 translate-y-10 text-[80px] max-w-5xl text-center mx-auto leading-[80px]">
        les meilleures opportunités sont
        <span class="font-bold">invisibles.</span>
      </h1>

      <h1 ref="headline2" class="opacity-0 translate-y-10 mx-auto mt-6 text-[32px] max-w-3xl text-center">
        KΛLIVΛ est le cercle privé qui vous donne accès au marché immobilier caché.
      </h1>

      <NuxtLink to="/signup">
        <Button
            ref="ctaBtn"
            variant="outline"
            class="opacity-0 translate-y-10 rounded-full h-16 px-10 bg-gradient-to-b from-black to-[#333] mt-6 text-3xl mx-auto flex"
        >
          rejoindre KΛLIVΛ
        </Button>
      </NuxtLink>
      <div ref="imagesContainerRef"
           class="absolute flex opacity-0 border-[10px] border-black rounded-[46px] overflow-hidden mt-[116px] w-[60%] left-1/2 -translate-x-1/2  snap-mandatory snap-x">
        <img
            ref="ipadImg"
            src="/homepage/Ipad.png"
            class="z-20 w-full h-full object-cover snap-center"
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
const ipadImg = ref([])

onMounted(() => {
  const images = imagesContainerRef.value.querySelectorAll("img");

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=900%", // longer to fit horizontal scroll
      pin: true,
      scrub: true,
      markers: true,
    },
  });

  // Intro animations
  tl.to(headline1.value, {y: 0, opacity: 1, delay: 0.1, duration: 1, ease: "power3.out"}, '0.1')
      .to(headline2.value, {y: 0, opacity: 1, delay: 0.2, duration: 1, ease: "power3.out"}, '0.2')
      .to(ctaBtn.value.$el, {y: 0, opacity: 1, delay: 0.3, duration: 1, ease: "power3.out"}, '0.3')
      .to(imagesContainerRef.value, {y: 0, opacity: 1, delay: 0.4, duration: 0.3, ease: "power3.out"}, "0.3")
      .to(imagesContainerRef.value, {
        delay: 1,
        margin: 0,
        top: '50%',
        translateY: '-50%',
        width: '90%',
        height: '90%',
        duration: 1,
        ease: "power3.out"
      }, "0.7")
      .to([headline1.value, headline2.value, ctaBtn.value.$el], {
        opacity: 0,
        delay: 1,
        duration: 0.5,
        ease: "power3.out"
      }, '0.8');

  // Horizontal scrolling effect (after intro is done)
  const totalWidth = (images.length - 1) * images[0].offsetWidth;

  tl.to(imagesContainerRef.value, {
    x: -totalWidth,
    ease: "none",
    duration: 3, // stretch it across more scroll
  });
});
</script>
