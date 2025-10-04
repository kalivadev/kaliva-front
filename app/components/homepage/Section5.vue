<template>
  <section ref="container" class="  overflow-hidden relative flex">
    <!-- Each image is a "panel" -->
    <div
        v-for="(img, i) in images"
        :key="i"
        class="panel w-screen h-screen flex items-center justify-center flex-shrink-0 object-cover"
    >
      <img
          :src="img"
          class="w-auto h-[96%] object-cover mx-auto"
          alt="property"
      />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const container = ref(null);

const images = [
  "/properties/6.jpg",
  "/properties/6.jpg",
  "/properties/6.jpg",
  "/properties/6.jpg",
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
      markers: true, // remove in production
      anticipatePin: 1,
      pinType: "transform",
      pinSpacing: true,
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
