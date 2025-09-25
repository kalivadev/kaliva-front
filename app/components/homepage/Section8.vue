<template>
  <section ref="section" class="container mt-40 py-20 font-secondary">
    <div class="grid grid-cols-2 max-w-7xl mx-auto">
      <!-- LEFT (Pinned) -->
      <div
          ref="leftPanel"
          class="border-8 border-r-0 border-[#e3e3e3] rounded-4xl rounded-tr-none rounded-br-none p-10 h-[560px] flex flex-col justify-between bg-white"
      >
        <h1 class="text-4xl">
          Investir, <br/>
          ce n'est pas <br/>
          <span class="font-bold">négocier. C'est décider.</span>
        </h1>
        <h5>Avec Kaliva, <br/>concentrez-vous sur <br/>ce qui compte :</h5>
      </div>

      <!-- RIGHT (Scroll content) -->
      <section ref="rightPanel">
        <div
            v-for="(step, i) in steps"
            :key="i"
            class="border-8 border-[#e3e3e3] rounded-4xl rounded-tl-none rounded-bl-none p-10 h-[560px] flex flex-col justify-between   bg-white"
        >
          <h1 class="text-[150px] leading-[150px] text-[#E5E7EB] font-tertiray">
            {{ step.num }}
          </h1>
          <h6 class="text-6xl">
            {{ step.title }}
          </h6>
          <NuxtLink to="/signup">
            <Button
                variant="outline"
                class="rounded-full h-16 px-10 bg-gradient-to-b from-black to-[#333] mt-6 text-3xl flex"
            >
              rejoindre KΛLIVΛ
            </Button>
          </NuxtLink>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup lang="ts">
import {onMounted, ref} from "vue";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}


const section = ref<HTMLElement | null>(null);
const leftPanel = ref<HTMLElement | null>(null);
const rightPanel = ref<HTMLElement | null>(null);

const steps = [
  {num: "01", title: "détecter la bonne opportunité"},
  {num: "02", title: "décider avec toutes les cartes en mains"},
  {num: "03", title: "optimiser vos rendements"},
];

onMounted(() => {
  if (!section.value || !leftPanel.value || !rightPanel.value) return;

  // Pin left panel while right content scrolls
  ScrollTrigger.create({
    trigger: section.value,
    start: "top top",
    end: () =>
        `+=${rightPanel.value!.scrollHeight - leftPanel.value!.offsetHeight}`,
    pin: leftPanel.value,
    pinSpacing: false, // prevent extra space after pin
    scrub: false,
  });
});
</script>
