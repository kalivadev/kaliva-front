<template>
  <section ref="section" class="font-secondary flex flex-col justify-center relative overflow-hidden bg-white">
    <BackgroundPattern />
    
    <div ref="missionValues" class="md:grid md:grid-cols-2 gap-10 container mt-20 mb-20 relative z-10">
      <div class="space-y-10 md:space-y-6">
        <div class=" md:opacity-0 md:translate-y-10" v-for="(block, i) in missionBlocks" :key="i"
             :ref="el => missionRefs[i] = el">
          <TiltedCard
              :rotate-amplitude="14"
              :scale-on-hover="1.1"
              :show-mobile-warning="true"
              :show-tooltip="true"
              :display-overlay-content="false"
          >
            <SpotlightCard class-name="!p-0 border-0" spotlight-color="rgba(51, 51, 51, 0.45)">
              <div
                  class="border-8 border-muted-foreground/20 rounded-3xl p-10 bg-white"
              >
                <div class="flex items-center gap-10 border-b pb-10 mb-10">
                  <div>
                    <div
                        class="bg-gradient-to-b from-black to-[#333] size-[88px] flex items-center justify-center rounded-[14px] mx-auto">
                      <Shape4/>
                    </div>
                  </div>
                  <h1 class="text-5xl font-bold" v-html="block.title"></h1>
                </div>
                <p class="text-2xl">{{ block.text }}</p>
              </div>
            </SpotlightCard>
          </TiltedCard>
        </div>
      </div>
      <div class="md:opacity-0 md:translate-y-10 h-full mt-10 md:mt-0" :ref="el => missionRefs[2] = el">
        <TiltedCard
            :rotate-amplitude="14"
            :scale-on-hover="1.1"
            :show-mobile-warning="true"
            :show-tooltip="true"
            :display-overlay-content="false"
        >
          <SpotlightCard class-name="!p-0 border-0 !h-full" spotlight-color="rgba(51, 51, 51, 0.45)">
            <section class="border-8 h-full border-muted-foreground/20 rounded-3xl p-10 bg-white"
            >
              <div class="flex items-center gap-10 border-b pb-10 mb-10">
                <div>
                  <div
                      class="bg-gradient-to-b from-black to-[#333] size-[88px] flex items-center justify-center rounded-[14px] mx-auto">
                    <Shape4/>
                  </div>
                </div>
                <h1 class="text-5xl font-bold">nos <br> valeurs</h1></div>
              <p class="text-2xl"><span class="font-bold">transparence</span> <br> une clarté absolue. aucune commission cachée ni frais imprévu : nous vous offrons une visibilité totale pour une relation de confiance sans compromis. </p>
              <p class="text-2xl mt-15"><span class="font-bold">discrétion</span> <br> votre vie privée est sacrée. nous protégeons rigoureusement vos données et vos échanges pour vous garantir une confidentialité et une sérénité totales. </p>
              <p class="text-2xl mt-15"><span class="font-bold">performance</span> <br> l'efficacité avant tout. chaque étape de notre processus est optimisée pour éliminer les frictions et garantir une rapidité d'exécution exceptionnelle. </p>
            </section>
          </SpotlightCard>
        </TiltedCard>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltedCard from "~/components/TiltedCard/TiltedCard.vue";
import SpotlightCard from "~/components/SpotlightCard/SpotlightCard.vue";
import Shape4 from "~/components/icons/Shape4.vue";
import BackgroundPattern from "~/components/homepage/BackgroundPattern.vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const missionValues = ref(null);
const missionRefs = ref([]);

const missionBlocks = [
  {
    title: "notre <br> mission",
    text: "redonner aux propriétaires le contrôle total de leur vente, et offrir aux investisseurs un accès confidentiel à des biens sélectionnés, hors marché."
  },
  {
    title: "notre <br> vision",
    text: "créer un nouveau standard immobilier où la technologie sert la simplicité, et où la valeur reste entre les mains de ceux qui la créent."
  },
];

onMounted(() => {
  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section.value,
        start: "top top",
        end: "+=1000", // extended scroll range for smoother motion
        scrub: 1.5, // makes scrub smoother and more elastic,
        pin: true,
        pinSpacing: true,
        pinSpacer: true,
        pinType: "transform",
      },
    });

    gsap.timeline({
        scrollTrigger: {
          trigger: section.value, start: "top bottom", end: "bottom 90%", scrub: 1,
        },
      }).to(missionValues.value, {opacity: 1, duration: 1})
      .to(missionRefs.value, {y: 0, opacity: 1, stagger: 0.4, duration: 1.5, ease: "power2.out"},)
  })
});
</script>
