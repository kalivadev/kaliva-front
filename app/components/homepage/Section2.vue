<template>
  <section class="md:h-screen pb-10 md:pb-0" ref="section">
    <div ref="imageContainerRef"
         class="flex border-4 md:border-[10px] border-black rounded-2xl md:rounded-[46px] md:w-[800px] md:h-[600px] md:mx-auto overflow-hidden relative mx-6 ">
      <img
          ref="ipadImg"
          src="/homepage/Ipad.png"
          class="z-20 w-full object-cover snap-center flex-shrink-0"
          alt="ipad"
      />

      <div ref="textWrapper" class="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2  opacity-0  z-20">
        <CircularText
            v-if="showKalivaText"
            text="KΛLIVΛ * KΛLIVΛ * KΛLIVΛ * "
            :spin-duration="20"
            on-hover="speedUp"
            className="!text-5xl !font-bold !text-black w-[400px] h-[400px] font-tertiary text-circ-fonts"
        />
      </div>

    </div>
  </section>
</template>
<script setup>
import { onMounted, ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CircularText from "~/components/CircularText/CircularText.vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const imageContainerRef = ref(null);
const ipadImg = ref(null)
const section = ref(null)
const textWrapper = ref(false)
const showKalivaText = ref(false)

onMounted(() => {
  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    startAnimation()
  })
});

const startAnimation = () => {


  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "bottom top",
      scrub: true,
      pin: true
    },
  });

  tl.to(textWrapper.value, {
    opacity: 1,
    onStart: () => (showKalivaText.value = true),
    onReverseComplete: () => (showKalivaText.value = false),
  })

  gsap
      .timeline({
        scrollTrigger: {
          trigger: section.value, start: "top 50%", end: "bottom 90%", scrub: 1,
        },
      }).to(imageContainerRef.value, {
    width: '100%',
    height: '100%',
    border: '0',
    borderRadius: '0',
    duration: 10
  })


};
</script>
<style scoped>
.text-circ-fonts {
  font-family: 'Quicksand', sans-serif;
  font-weight: 700;
}
</style>