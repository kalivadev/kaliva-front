<template>
  <section ref="container" class="flex flex-col md:flex-row h-[100svh] md:h-auto md:min-h-screen relative hero-section">
    <aside class="px-4 py-5 w-full md:w-[190px] flex flex-col justify-between">

      <Logo class="cursor-target cursor-pointer h-[40px] w-[155px]" ref="headerLogo" />

      <div class="md:block hidden">
        <template v-if="!isPageLoading">
          <h1 class="anime-elements text-left leading-tight text-2xl sm:text-2xl md:text-3xl">
            accédez à<br>
            un réseau<br>
            <span class="font-semibold">exclusif&nbsp;!</span>
          </h1>
          <div class="anime-elements">
            <NuxtLink href="https://app.kaliva.ch/register">
              <GsapButton variant="outlined"
                class="!rounded-full h-10 px-10 !text-[14px] mt-6 !border border-black bg-gradient-to-b from-black to-[#333] w-full hover:text-black font-dancuq"
                type="submit">
                rejoindre KALIVA
              </GsapButton>
            </NuxtLink>
          </div>

          <div class="anime-elements">
            <NuxtLink href="https://app.kaliva.ch/login">
              <GsapButton variant="filled"
                class="!rounded-full h-10 px-10 !text-[14px] !border border-black w-full hover:text-white font-dancuq mt-2"
                flair-class="bg-black" type="submit">
                se connecter
              </GsapButton>
            </NuxtLink>
          </div>


          <nav class="anime-elements">
            <ul class="list-disc pl-5 mt-[120px] lowercase text-muted-foreground space-y-2" @mouseleave="resetAll">
              <li v-for="(city, index) in cities" :key="city" ref="itemRefs"
                class="cursor-pointer hover:text-black cursor-target w-fit text-nowrap leading-tight transition"
                :class="{ 'text-black scale-[1.1] font-semibold': current === index + 1 }"
                @mouseenter="handleHover(index)" @click="onThumbClick(index)">
                {{ city }}
              </li>
            </ul>
          </nav>

        </template>
      </div>

      <p v-if="!isPageLoading" class="hidden md:block border-t pt-1.5 text-sm leading-[14px] anime-elements">
        <span class="block mt-2 font-dancuq">
          KALIVA
          -
          {{ new Date().getFullYear() }} <br>
        </span>

        <span class="block mt-1 text-sm">
          tous droits réservés
        </span>
      </p>

    </aside>
    <!-- HeroContent -->
    <FadeContent 
      v-if="!isPageLoading" 
      class-name="w-full flex-1 md:min-h-screen"
      @mouseenter="setVariant('project')" 
      @mouseleave="setVariant('default')"
    >
      <div
        class="h-full bg-cover flex-1 relative rounded-tl-2xl gap-2 md:gap-6 rounded-bl-2xl overflow-hidden flex flex-col items-center justify-between select-none"
        ref="heroSection">
        <Carousel class="w-full absolute top-0 left-0 h-full" :opts="{ align: 'start', loop: true, }"
          :plugins="[Autoplay({ delay: 3000, })]" @init-api="setApi">
          <CarouselContent class="h-full w-full ml-0 md:min-h-screen">
            <CarouselItem class="bg-[url('/hero/heroBackground.png')] blur-3xl  bg-cover w-full pl-0"></CarouselItem>
            <CarouselItem class="bg-[url('/property-2.png')] blur-3xl  bg-cover  w-full pl-0"></CarouselItem>
            <CarouselItem class="bg-[url('/hero/heroBackground.png')] blur-3xl bg-cover  w-full pl-0"></CarouselItem>
            <CarouselItem class="bg-[url('/property-2.png')] blur-3xl  bg-cover  w-full pl-0"></CarouselItem>
            <CarouselItem class="bg-[url('/hero/heroBackground.png')] blur-3xl bg-cover  w-full pl-0"></CarouselItem>
          </CarouselContent>

        </Carousel>


        <div class="text-center">
          <div class="anime-elements hero-rotating-text">
            <RotatingText text="5" :width="isMobile ? 350 : 400" :height="isMobile ? 350 : 400" :size="isMobile ? 80 : 80" />
          </div>

          <div class="anime-elements hero-text-block">
            <h1 class="text-4xl md:text-6xl font-secondary">opportunités</h1>
          </div>
          <div class="anime-elements">
            <h1 class="text-4xl md:text-6xl font-secondary font-bold">off-market</h1>
          </div>
          <div class="anime-elements">
            <EyeLock class="mx-auto mt-2 md:mt-6 w-[60px] h-[47px] md:w-[114px] md:h-[89px]" />
          </div>
        </div>

        <!-- Mobile-only CTA section -->
        <div class="md:hidden flex flex-col items-center w-full px-6 gap-2 anime-elements">
          <h2 class="text-lg text-center leading-tight">
            accédez à un réseau <span class="font-semibold">exclusif&nbsp;!</span>
          </h2>
          <NuxtLink href="https://app.kaliva.ch/register" class="w-full max-w-[320px]">
            <GsapButton variant="outlined"
              class="!rounded-full h-10 px-10 !text-[14px] !border border-black bg-gradient-to-b from-black to-[#333] w-full hover:text-black font-dancuq"
              type="submit">
              rejoindre KALIVA
            </GsapButton>
          </NuxtLink>
          <NuxtLink href="https://app.kaliva.ch/login" class="w-full max-w-[320px]">
            <GsapButton variant="filled"
              class="!rounded-full h-10 px-10 !text-[14px] !border border-black w-full hover:text-white font-dancuq"
              flair-class="bg-black" type="submit">
              se connecter
            </GsapButton>
          </NuxtLink>
        </div>

        <div class="anime-elements">
          <HeroDescription class="mb-6 w-full px-6 relative" />
        </div>
      </div>
    </FadeContent>

    <div class="absolute  top-0 h-full w-full hero-overlay opacity-0 inset-0 pointer-events-none"></div>

  </section>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { watchOnce } from '@vueuse/core'
import Autoplay from 'embla-carousel-autoplay'
import { useCursor } from '~/composables/useCursor'

import Logo from '~/components/icons/Logo.vue'
import GsapButton from "~/components/common/GsapButton.vue"
import HeroDescription from '~/components/icons/HeroDescription.vue'
import EyeLock from '~/components/icons/EyeLock.vue'
import RotatingText from "~/components/RotatingText.client.vue"
import FadeContent from "~/components/FadeContent/FadeContent.vue"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel'

// Register ScrollTrigger
if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const props = defineProps({
  isPageLoading: {
    type: Boolean,
    default: false
  }
})

const container = ref(null)
const headerLogo = ref(null)
const heroSection = ref(null)
const itemRefs = ref([])
const isMobile = ref(false)

const { setVariant } = useCursor()

// Detect mobile for responsive RotatingText sizing
const checkMobile = () => {
  isMobile.value = window.innerWidth < 768
}

if (process.client) {
  checkMobile()
  window.addEventListener('resize', checkMobile)
}

// Cities Logic
const cities = [
  'LAUSANNE',
  'Payerne',
  'Villars-le-Terroir',
  'Anzère',
  'Poliez-Pittet'
]

// Carousel Logic
const api = ref()
const totalCount = ref(0)
const current = ref(0)

const setApi = (val) => {
  api.value = val
}

const onThumbClick = (index) => {
  if (!api.value) return
  api.value.scrollTo(index)
}

watchOnce(api, (api) => {
  if (!api) return

  totalCount.value = api.scrollSnapList().length
  current.value = api.selectedScrollSnap() + 1

  api.on("select", () => {
    current.value = api.selectedScrollSnap() + 1
  })
})

// Timeline Logic for Hover
let timeline = null

const handleHover = (hoveredIndex) => {
  if (timeline) timeline.kill()

  timeline = gsap.timeline()

  itemRefs.value.forEach((item, index) => {
    const distance = Math.abs(index - hoveredIndex)
    let scale = 1

    if (distance === 0) {
      scale = 1.1 // Hovered item
    }

    timeline.to(item, {
      scale,
      duration: 0.1,
      ease: "back.out(1.7)",
    }, 0)
  })
}

const resetAll = () => {
  if (timeline) timeline.kill()

  timeline = gsap.timeline()

  itemRefs.value.forEach((item) => {
    timeline.to(item, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    }, 0)
  })
}

// Animation Method to be called by parent
const animateHeroElements = () => {
  if (!container.value) return;
  
  const elements = container.value.querySelectorAll('.anime-elements');
  
  gsap.fromTo(elements, {
    scale: 0,
    opacity: 0,
  },
    {
      scale: 1,
      opacity: 1,
      duration: 1,
      stagger: 0.1,
      ease: "power2.out"
    })
    
  // ...



  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".hero-section", // Changed from .section.is-branding since that class isn't here
        start: "top bottom", 
        end: "bottom top", 
        scrub: 1,
      },
    })
    .to(".hero-overlay", { opacity: 0.5 });
}

// Expose ref and method to parent
defineExpose({
  headerLogo,
  animateHeroElements
})

onUnmounted(() => {
  if (process.client) {
    window.removeEventListener('resize', checkMobile)
  }
})

</script>

<style scoped>
/* Mobile: pull "opportunités" text closer to the 3D "5" */
@media (max-width: 767px) {
  .hero-rotating-text {
    margin-bottom: -40px;
  }
  .hero-text-block {
    margin-top: -10px;
  }
}
</style>
