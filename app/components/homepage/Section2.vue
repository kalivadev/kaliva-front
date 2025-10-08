<template>
  <section class="h-screen" ref="section">

    <div ref="imageContainerRef"
         class="absolute flex opacity-0 mt-20 border-[10px] border-black rounded-[46px] w-[60%] h-[70%] left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 overflow-hidden">
      <img
          ref="ipadImg"
          src="/homepage/Ipad.png"
          class="z-20 w-full object-cover snap-center flex-shrink-0"
          alt="ipad"
      />

      <div ref="textWrapper" class="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2  opacity-0  z-20">
        <CircularText
            v-if="showKalivaText"
            text="KALIVA * KALIVA * KALIVA * "
            :spin-duration="20"
            on-hover="speedUp"
            className="!text-6xl !font-bold !text-black w-[400px] h-[400px] font-tertiary"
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
  startAnimation()
});

const startAnimation = () => {


  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=400%",
      pin: true,
      scrub: true,
    },
  });

  tl.to(imageContainerRef.value, {
    duration: 0.3,
    opacity: 1,
    margin: 0,
  }).to(textWrapper.value, {
    opacity: 1,
    duration: 0.4,
    onStart: () => (showKalivaText.value = true),
    onReverseComplete: () => (showKalivaText.value = false),
  }).to(imageContainerRef.value, {
    width: '100%',
    height: '100%',
    border: '0',
    borderRadius: '0',
  })


};
</script>
