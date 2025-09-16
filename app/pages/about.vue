<template>
  <div class="h-screen"></div>
  <div class="bg-foreground text-background">
    <section ref="section" class="container py-20 font-secondary">
      <Badge ref="badgeRef" class="rounded-full mx-auto flex opacity-0">
        <SheildIcon/>
        À propos de KΛLIVΛ
      </Badge>

      <h1 ref="titleRef" class="text-[80px] text-center mx-auto leading-[80px] mt-12 opacity-0">
        chez KΛLIVΛ, nous pensons <br> que l’immobilier <span class="font-bold">mérite mieux.</span>
      </h1>


      <div class="grid grid-cols-3 gap-15 mt-20">
        <div v-for="(card, index) in cards " :key="index" class="text-[40px]">
          <h1 class="font-tertiary text-[80px] text-[#CECECE] leading-[70px]">0{{ index + 1 }}</h1>
          <h1 class="mt-15 leading-[50px]">
            <span class="font-bold">mieux</span> {{ card }}
          </h1>
        </div>
      </div>

      <div
          class="mt-[140px] rounded-3xl bg-[url('/homepage/section3-bg.png')] bg-cover bg-no-repeat h-[618px] flex items-center justify-center">
        <h1 class="text-muted-foreground text-5xl max-w-6xl text-center leading-[60px]">
          <span class="font-bold">KΛLIVΛ</span> est né d’une idée simple : connecter directement les propriétaires et
          les
          investisseurs sérieux, sans intermédiaire, sans pourcentage, et sans perte de valeur.
        </h1>
      </div>
    </section>
  </div>
  <div class="h-screen"></div>
</template>
<script setup lang="ts">
import gsap from "gsap";
import SheildIcon from "~/components/icons/SheildIcon.vue";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {onMounted} from "vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const cards = ref([
  'qu’un système opaque, long, et coûteux.',
  'qu’une commission calculée sur votre succès.',
  'qu’une simple vitrine digitale sans sélection.',
])

const section = ref(null)
const badgeRef = ref(null)
const titleRef = ref(null)


onMounted(() => {
  gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=100%",
      pin: true,
      scrub: true,
    }
  })
      .to(badgeRef.value.$el, {y: 0, opacity: 1, duration: 0.5, ease: "power3.out"})
      .to(titleRef.value, {y: 0, opacity: 1, duration: 0.5, ease: "power3.out"}, "-=0.4")

})

</script>
