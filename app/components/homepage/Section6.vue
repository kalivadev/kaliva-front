<template>
  <section ref="section" class="container font-secondary md:h-screen flex flex-col justify-center items-center">

    <Badge ref="badge" class="rounded-full mx-auto flex md:h-16 px-10 md:!text-3xl text-2xl">
      <!-- <BankIcon class="!w-4 !h-4"/> -->
      vous êtes investisseur ?
    </Badge>

    <div class="md:flex max-w-4xl mx-auto mt-20">
      <h1 ref="headline"
          class="text-3xl md:text-[90px] mx-auto md:leading-[80px] font-light md:opacity-0 md:translate-y-10">
        <BlurText
            v-if="width >  768  ? showHeading : true"
            text="accédez à l'immobilier autrement."
            :delay="200"
            animate-by="words"
            direction="top"
            :threshold="0.1"
            root-margin="0px"
            :step-duration="0.35"
            class-name="justify-center md:justify-start"
        />
      </h1>
      <div class="flex justify-between flex-col mt-10 md:mt-0 pl-20">
        <h5 ref="description" class="text-3xl text-center mx-auto md:mx-0 md:opacity-0 md:translate-y-10">
          <div class="md:w-[400px]">

            <div v-if="width > 768 ? showHeading : true" class="md:text-left">
              <DecryptedText
                  text="chez "
                  :speed="100"
                  :max-iterations="10"
                  :sequential="false"
                  reveal-direction="start"
                  :use-original-chars-only="false"
                  animate-on="view"
                  parent-className="!inline"
              />
              <DecryptedText
                  text="KALIVA"
                  :speed="100"
                  :max-iterations="10"
                  :sequential="false"
                  reveal-direction="start"
                  :use-original-chars-only="false"
                  animate-on="view"
                  parent-className="!inline font-dancuq"
              />
              <DecryptedText
                  text=", nous supprimons les barrières inutiles entre vous et les opportunités réelles."
                  :speed="100"
                  :max-iterations="10"
                  :sequential="false"
                  reveal-direction="start"
                  :use-original-chars-only="false"
                  animate-on="view"
                  parent-className="!inline"
              />
            </div>
          </div>

        </h5>
        <div ref="ctaBtn" class="md:opacity-0 md:translate-y-10 mt-10 md:mt-0">
          <NuxtLink to="/signup">
            <GsapButton variant="outlined"
                        class="!rounded-full h-16 px-10 !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] w-full hover:text-black"
                        type="submit">
              rejoindre <span class="font-dancuq">KALIVA</span>
            </GsapButton>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {ref, onMounted} from "vue";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

import BankIcon from "~/components/icons/BankIcon.vue";
import BlurText from "~/components/BlurText/BlurText.vue";
import DecryptedText from "~/components/DecryptedText/DecryptedText.vue";
import GsapButton from "~/components/common/GsapButton.vue";
import {useWindowSize} from '@vueuse/core'

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

// refs
const section = ref(null);
const badge = ref(null);
const headline = ref(null);
const description = ref(null);
const ctaBtn = ref(null);
const showHeading = ref(false)
const {width, height} = useWindowSize()


onMounted(() => {
  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {


    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section.value,
        start: "top top",
        end: "+=500",
        scrub: true,
        pin: true
      },
    });

    gsap
        .timeline({
          scrollTrigger: {
            trigger: section.value, start: "top 50%", end: "bottom 90%", scrub: 1,
          },
        }).to(badge.value?.$el || badge.value, {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"})
        .to(headline.value, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          onStart: () => (showHeading.value = true),
          onReverseComplete: () => (showHeading.value = false),
        },)
        .to(description.value, {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"},)
        .to(ctaBtn.value, {y: 0, opacity: 1, duration: 0.6, ease: "power2.out"},)

  })
});
</script>
