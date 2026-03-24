<template>
  <section ref="sectionRef" class="section-1 font-secondary overflow-clip relative ">
    <div class="branding-block">
      <div class="branding-bg-wrap">
        <div class="branding-head bg-gray-100">
          <div class="pt-24 text-center relative z-20">
            <h1 class="max-w-6xl text-center mx-auto pt-10">
              <BlurText
                  text="les meilleures opportunités sont invisibles."
                  :delay="200"
                  class-name="text-[80px] leading-[80px] font-semibold text-center justify-center"
                  animate-by="words"
                  direction="top"
                  :threshold="0.1"
                  root-margin="0px"
                  :step-duration="0.35"
              />
            </h1>
            <div class="mt-6">
              <BlurText
                  text="KΛLIVΛ est le cercle privé qui vous donne accès au"
                  :delay="200"
                  class-name="text-3xl font-semibold text-center justify-center"
                  animate-by="words"
                  direction="top"
                  :threshold="0.1"
                  root-margin="0px"
                  :step-duration="0.35"
              />
              <BlurText
                  text="marché immobilier caché."
                  :delay="200"
                  class-name="text-3xl font-semibold text-center justify-center"
                  animate-by="words"
                  direction="top"
                  :threshold="0.1"
                  root-margin="0px"
                  :step-duration="0.35"
              />

            </div>
            <div class="mt-6">
              <GsapButton
                  variant="outlined"
                  class="!rounded-full h-16 px-10 !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black">
                rejoindre KΛLIVΛ
              </GsapButton>
            </div>
          </div>
        </div>
      </div>
      <div class="flex border-[10px] border-black rounded-[46px] w-[900px] h-[640px] overflow-hidden mx-auto">
        <img
            ref="ipadImg"
            src="/homepage/Ipad.png"
            class="z-20 w-full object-cover flex-shrink-0"
            alt="ipad"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {onMounted, ref} from "vue";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import BlurText from '@/components/BlurText/BlurText.vue'
import GsapButton from "~/components/common/GsapButton.vue";
import CircularText from "~/components/CircularText/CircularText.vue";

if (process.client) gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref<HTMLElement | null>(null);

onMounted(() => {
  gsap
      .timeline({
        scrollTrigger: {
          trigger: '.branding-block',
          start: "top top",
          end: "80% bottom",
          scrub: 1,
        },
      })
      .fromTo(".branding-head", {scale: 0.8,}, {scale: 1,})
});
</script>

<style>
.branding-block {
  height: 250svh;
}

.branding-bg-wrap {
  width: 100%;
  height: 100svh;
  position: sticky;
  top: 0;
}

.branding-head {
  z-index: 2;
  width: 100%;
  height: 100svh;
  position: absolute;
  top: 0;
}
</style>
