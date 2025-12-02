<template>
  <section class="md:min-h-screen md:container mx-6 md:mx-auto py-10 flex flex-col justify-center items-center" ref="section2">
    <div
        ref="featuresWrapper"
        class="rounded-3xl bg-[url('/homepage/section3-bg.png')] bg-center bg-cover bg-no-repeat px-3 py-20 md:px-20 w-full"
    >
      <h5 ref="featuresTitle" class="text-center text-white text-3xl md:text-[60px] font-bold">
        <BlurText
            text="pourquoi rejoindre KALIVA ?"
            :delay="200"
            animate-by="words"
            direction="top"
            :threshold="0.1"
            root-margin="0px"
            :step-duration="0.35"
            class-name="justify-center font-dancuq"
        />
      </h5>
      <div class="hidden md:grid md:grid-cols-3 rounded-3xl text-white mt-20 border-8 border-white">
        <div class="border-r-8 border-white last:border-r-0" v-for="(card, i) in featureCards"
             :key="i">
          <div
              class="p-14 md:opacity-0 md:translate-y-10"
              :ref="el => cardsRefs[i] = el"
          >
            <div :ref="el => iconRefs[i] = el"
                 class="size-20 bg-white rounded-2xl flex items-center justify-center md:opacity-0 md:translate-y-10">
              <component :is="card.icon"/>
            </div>
            <h3 :ref="el => titleRefs[i] = el" class="text-4xl font-bold mt-6 md:opacity-0 md:translate-y-10">{{
                card.title
              }}</h3>
            <p :ref="el => descRefs[i] = el" class="mt-4 text-lg md:opacity-0 md:translate-y-10" v-html="card.text"></p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {ref, onMounted} from "vue";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Shape4 from "~/components/icons/Shape4.vue";
import BlurText from "~/components/BlurText/BlurText.vue";
import {useWindowSize} from '@vueuse/core'

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

// refs
const section2 = ref(null);
const featuresWrapper = ref(null);
const featuresTitle = ref(null);
const cardsRefs = ref([]);
const showHeading2 = ref(false)
const iconRefs = ref([]);
const titleRefs = ref([]);
const descRefs = ref([]);
const {width} = useWindowSize()

// feature data
const featureCards = [
  {
    icon: Shape4,
    title: "des biens hors marché",
    text: "découvrez des biens qui ne sont pas publiés sur les plateformes usuelles."
  },
  {
    icon: Shape4,
    title: "aucun intermédiaire",
    text: "vous traitez directement avec le propriétaire. sans frais d'agence ni pourcentage prélevé sur votre acquisition. votre inscription forfaitaire de CHF 2'500 TTC par année vous donne un libre accès à tous les biens de la plateforme <span class='font-dancuq'>KALIVA</span>."
  },
  {
    icon: Shape4,
    title: "gain de temps et efficacité",
    text: "chaque annonce est vérifiée. minutieusement préparée, vous ne perdrez plus de temps sur des biens non adaptés ou déjà vendus.\n"
  }
];

onMounted(() => {
  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: section2.value,
        start: "top top",
        end: "+=2500",
        scrub: true,
        pin: true
      },
    });

    tl2
        .to(featuresWrapper.value, {
          opacity: 1, duration: 0.6,
          onStart: () => (showHeading2.value = true),
          onReverseComplete: () => (showHeading2.value = false),
        })
        .to(featuresTitle.value, {y: 0, opacity: 1, duration: 0.8, ease: "power2.out"})
        .to(cardsRefs.value, {y: 0, opacity: 1, stagger: 0.3, duration: 1, ease: "power2.out"},);


    cardsRefs.value.forEach((card, i) => {
      if (!card) return;
      tl2.to([iconRefs.value[i], titleRefs.value[i], descRefs.value[i]], {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out"
      }, `-=${1.5 - (i * 0.2)}`);
    });

  })
});
</script>
