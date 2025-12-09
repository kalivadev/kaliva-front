<template>
  <section ref="section" class="md:container md:mt-20 py-20 font-secondary">
    <div class="grid md:grid-cols-2 max-w-7xl mx-auto">
      <!-- LEFT (Pinned) -->
      <div
          ref="leftPanel"
          class="border-8 md:border-r-0 border-[#e3e3e3] rounded-4xl md:rounded-tr-none md:rounded-br-none p-10 h-[560px] flex flex-col justify-between bg-white"
      >
        <h1 class="text-4xl text-reveal-container">
          <span class="inline-block whitespace-nowrap">
             <span v-for="(char, i) in splitText('investir,')" :key="'l1'+i" class="char-reveal-2 inline-block whitespace-pre will-change-transform">{{ char }}</span>
          </span>
          <br/>
          <span class="inline-block whitespace-nowrap">
            <span v-for="(char, i) in splitText(`ce n'est pas négocier !`)" :key="'l2'+i" class="char-reveal-2 inline-block whitespace-pre will-change-transform">{{ char }}</span>
          </span>
          <br/>
          <span class="font-bold inline-block whitespace-nowrap">
             <span v-for="(char, i) in splitText(`c'est décider.`)" :key="'l3'+i" class="char-reveal-2 inline-block whitespace-pre will-change-transform">{{ char }}</span>
          </span>
        </h1>
        <h5 class="text-[20px] text-reveal-container">
           <span class="inline-block whitespace-nowrap">
             <span v-for="(char, i) in splitText('avec ')" :key="'l4'+i" class="char-reveal-2 inline-block whitespace-pre will-change-transform">{{ char }}</span>
           </span>
           <span class="font-dancuq inline-block whitespace-nowrap">
             <span v-for="(char, i) in splitText('KALIVA,')" :key="'l5'+i" class="char-reveal-2 inline-block whitespace-pre will-change-transform">{{ char }}</span>
           </span>
           <br/>
           <span class="inline-block whitespace-nowrap">
             <span v-for="(char, i) in splitText('concentrez-vous sur')" :key="'l6'+i" class="char-reveal-2 inline-block whitespace-pre will-change-transform">{{ char }}</span>
           </span>
           <br/>
           <span class="inline-block whitespace-nowrap">
             <span v-for="(char, i) in splitText('ce qui compte :')" :key="'l7'+i" class="char-reveal-2 inline-block whitespace-pre will-change-transform">{{ char }}</span>
           </span>
        </h5>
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
            <span v-for="(char, k) in splitText(step.num)" :key="'num'+k" class="char-reveal-2 inline-block whitespace-pre will-change-transform">{{ char }}</span>
          </h1>
          <h6 class="md:text-6xl text-4xl text-center md:text-start">
            <template v-for="(word, w) in splitTextWords(step.title)" :key="'title-w'+w">
              <span class="inline-block whitespace-nowrap">
                <span v-for="(char, k) in splitText(word)" :key="'title-c'+w+k" class="char-reveal-2 inline-block whitespace-pre will-change-transform">{{ char }}</span>
              </span>
              <span v-if="w < splitTextWords(step.title).length - 1" class="char-reveal-2 inline-block whitespace-pre will-change-transform">{{ ' ' }}</span>
            </template>
          </h6>


          <NuxtLink to="/signup" v-if="i === 2">
            <GsapButton variant="outlined"
                        :ref="(el) => updateCtaRef(el)"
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
const ctaRef = ref(null);

// Helper for ref update in v-for
const updateCtaRef = (el) => {
  if (el) ctaRef.value = el.$el || el;
};

const steps = [
  {num: "01", title: "détectez la bonne opportunité"},
  {num: "02", title: "décidez avec toutes les cartes en mains"},
  {num: "03", title: "optimisez vos rendements"},
];

const splitText = (text) => {
  return text.split("");
};

const splitTextWords = (text) => {
  return text.split(" ");
};

onMounted(async () => {
  await nextTick();

  const mm = gsap.matchMedia();

  // --- REVEAL ANIMATION (Global for the section) ---
  const charElements2 = section.value?.querySelectorAll('.char-reveal-2');
  
  if (charElements2 && charElements2.length > 0) {
      const revealTl = gsap.timeline({ 
        paused: true,
        scrollTrigger: {
            trigger: section.value,
            start: "top 75%",
            toggleActions: "play none none reverse" 
        }
      });
      // 2. REVEAL ANIMATION (Content inside Card - adapted for section)
      
      // Note: labelRef logic excluded as we use charElements2 for all text as requested "tous les textes"
      
      if (charElements2) {
          revealTl.fromTo(charElements2,
            { y: 80, opacity: 0, rotate: 2, filter: 'blur(10px)' },
            { y: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', stagger: 0.02, duration: 1.2, ease: "power4.out" },
            // Removed offset "-=0.6" as it's the start of the timeline
          );
      }

      // underlineRef logic excluded as generic underlines not present/targeted explicitly
      
      if (ctaRef.value) {
          revealTl.fromTo(ctaRef.value,
            { scale: 0.8, opacity: 0, y: 20 },
            { scale: 1, opacity: 1, y: 0, duration: 1, ease: "elastic.out(1, 0.75)" },
            "-=0.8"
          );
      }
  }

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
