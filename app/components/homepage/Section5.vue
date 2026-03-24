<template>
  <section ref="container" class="h-screen overflow-hidden relative flex">
    <div
        v-for="(img, i) in images"
        :key="i"
        class="panel w-screen h-screen flex items-center justify-center flex-shrink-0 object-cover rounded-3xl relative overflow-hidden"
    >
      <img
          :src="img"
          class="w-[calc(100%-80px)] h-[calc(100%-80px)] object-cover mx-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-3xl blur-3xl"
          alt="property"
      />
      <div class="z-20">
        <RotatingText :text="(i + 1).toString()"/>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RotatingText from "~/components/RotatingText.client.vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const container = ref(null);

const images = [
  "/properties/1.jpg",
  "/properties/2.jpg",
  "/properties/3.jpg",
  "/properties/4.jpg",
  "/properties/6.jpg",
];

onMounted(() => {
  const panels = gsap.utils.toArray(".panel");

  // master timeline with one pin
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container.value,
      start: "top top",
      end: "+=" + (panels.length * 1000), // fullscreen + horizontal
      scrub: true,
      pin: true,
    },
  });


  // Phase 2: horizontal scroll of all panels
  tl.to(
      panels,
      {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        duration: panels.length, // spread over panels
      },
      ">+=0.5" // start just after fullscreen
  );
});
</script>
