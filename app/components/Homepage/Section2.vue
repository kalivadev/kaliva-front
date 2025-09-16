<template>
  <section ref="section" class="min-h-screen py-20 font-secondary">
    <h1 ref="headline1" class="opacity-0 translate-y-10 text-[80px] max-w-5xl text-center mx-auto leading-[80px]">
      les meilleures opportunités sont
      <span class="font-bold">invisibles.</span>
    </h1>

    <h1 ref="headline2" class="opacity-0 translate-y-10 mx-auto mt-10 text-[32px] max-w-3xl text-center">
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

    <img
        ref="ipadImg"
        src="/homepage/Ipad.png"
        class="z-20 opacity-0 absolute bottom-0 left-1/2 -translate-x-1/2 mx-auto border-[10px] border-b-0 rounded-br-none rounded-bl-none border-black overflow-hidden rounded-[46px] mt-[116px]"
        alt="ipad"
    />

    <div
        ref="bgBox"
        class="absolute opacity-0 container left-1/2 -translate-x-1/2 bottom-0 w-full bg-[#E9E9E9] h-[362px] rounded-3xl z-10"
    ></div>
    <CircleArrowDown stroke-width="1px" size="68px" class="absolute animate-bounce right-12 bottom-6"/>
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CircleArrowDown } from "lucide-vue-next";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const headline1 = ref(null);
const headline2 = ref(null);
const ctaBtn = ref(null);
const ipadImg = ref(null)
const bgBox = ref(null)


onMounted(() => {
  gsap.set([ipadImg.value, bgBox.value], {opacity: 0})

  gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=120%",
      pin: true,
      scrub: true,
    }
  })
      .to(headline1.value, {y: 0, opacity: 1, duration: 0.5, ease: "power3.out"})
      .to(headline2.value, {y: 0, opacity: 1, duration: 0.5, ease: "power3.out"}, "-=0.4")
      .to(ctaBtn.value.$el, {y: 0, opacity: 1, duration: 0.2, ease: "power3.out"}, "-=0.3")
      .to(ipadImg.value, {y: 0, opacity: 1, duration: 0.2, ease: "power3.out"}, "-=0.3")
      .to(bgBox.value, {y: 0, opacity: 1, duration: 0.2, ease: "power3.out"}, "-=0.3")
      .to(ipadImg.value, {
        scale: 2.1,
        z: 350,
        transformOrigin: "bottom center",
        ease: "power1.inOut"
      }).to({}, {duration: 0.3})
})


</script>
