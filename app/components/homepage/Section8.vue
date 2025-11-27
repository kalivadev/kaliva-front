<template>
  <section ref="section" class="md:container md:mt-20 py-20 font-secondary">
    <div class="grid md:grid-cols-2 max-w-7xl mx-auto">
      <!-- LEFT (Pinned) -->
      <div
          ref="leftPanel"
          class="border-8 md:border-r-0 border-[#e3e3e3] rounded-4xl md:rounded-tr-none md:rounded-br-none p-10 h-[560px] flex flex-col justify-between bg-white"
      >
        <h1 class="text-4xl">
          investir, <br/>
          ce n'est pas négocier !<br/>
          <span class="font-bold">c'est décider.</span>
        </h1>
        <h5 class="text-[20px]">avec <span class="font-dancuq">KΛLIVΛ</span>, <br/>concentrez-vous sur <br/>ce qui compte :</h5>
      </div>

      <!-- RIGHT (Scroll content) -->
      <div ref="rightPanel">
        <div
            v-for="(step, i) in steps"
            :key="i"
            class="border-8 border-[#e3e3e3] rounded-4xl md:rounded-tl-none md:rounded-bl-none p-10 h-[560px] flex flex-col justify-between bg-white mt-10 md:mt-0 "
        >
          <h1
              class="text-[150px] leading-[150px] text-[#E5E7EB] font-tertiray text-center md:text-start"
          >
            {{ step.num }}
          </h1>
          <h6 class="md:text-6xl text-4xl text-center md:text-start">
            {{ step.title }}
          </h6>


          <NuxtLink to="/signup" v-if="i === 2">
            <GsapButton variant="outlined"
                        class="!rounded-full h-16 px-10 !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black"
                        type="submit">
              rejoindre <span class="font-dancuq">KALIVA</span>
            </GsapButton>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import GsapButton from '@/components/common/GsapButton.vue'


// ✅ Register plugins (CSSPlugin + ScrollTrigger)
if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const leftPanel = ref(null);
const rightPanel = ref(null);

const steps = [
  {num: "01", title: "détectez la bonne opportunité"},
  {num: "02", title: "décidez avec toutes les cartes en mains"},
  {num: "03", title: "optimisez vos rendements"},
];

onMounted(async () => {
  await nextTick();

  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {


    if (!section.value || !leftPanel.value || !rightPanel.value) return;

    // Pin left panel while right content scrolls
    ScrollTrigger.create({
      trigger: section.value,
      start: "top top",
      end: () =>
          `+=${rightPanel.value.scrollHeight - leftPanel.value.offsetHeight}`,
      pin: leftPanel.value,
      pinSpacing: false,
      scrub: false,
    });
  })
});
</script>
