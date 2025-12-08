<template>
  <div ref="root" class="bg-foreground text-background min-h-screen">
    <!-- page loader-->
    <div v-if="isPageLoading" class="fixed inset-0 z-[9999] flex items-center justify-center bg-foreground">
      <FullLogo v-show="showLogo" ref="animatedLogo" class="cursor-target" />
    </div>
    <!--page loader ends-->
    <!--HeroSection -->
    <section class="flex flex-col md:flex-row h-[100svh] md:h-auto md:min-h-screen relative hero-section">
      <aside class="px-4 py-5 w-full md:w-[190px] flex flex-col justify-between">

        <Logo class="cursor-target cursor-pointer h-[40px] w-[155px]" ref="headerLogo" />



        <div class="md:block hidden">
          <template v-if="!isPageLoading">
            <!-- <h1 class="text-2xl anime-elements">
              accédez à un réseau exclusif !
            </h1> -->
            <!-- <span class="exclusif-text anime-elements">accédez à un réseau exclusif !
            </span> -->
            <h1 class="anime-elements text-left leading-tight text-2xl sm:text-2xl md:text-3xl">
              accédez à<br>
              un réseau<br>
              <span class="font-semibold">exclusif&nbsp;!</span>
            </h1>
            <div class="anime-elements">
              <NuxtLink href="https://app.kaliva.ch/register">
                <!-- <EventHorizon class="mt-6" /> -->
                 <GsapButton variant="outlined"
                        class="!rounded-full h-10 px-10 !text-[14px] mt-6 !border border-black bg-gradient-to-b from-black to-[#333] w-full hover:text-black font-dancuq"
                        type="submit">
              rejoindre KALIVA
            </GsapButton>
              </NuxtLink>
            </div>

            <div class="anime-elements">
              <NuxtLink href="https://app.kaliva.ch/login">
                <GsapButton variant="filled" class="!rounded-full h-10 px-10 !text-[14px] !border border-black w-full hover:text-white font-dancuq mt-2" flair-class="bg-black" type="submit">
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
          <!-- <span>
            KALIVA
            -
            {{ new Date().getFullYear() }} <br>
          </span>
          
          <span class="gap-6">tous droits réservés</span> -->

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
      <FadeContent v-if="!isPageLoading" class-name="w-full flex-1 md:min-h-screen">
        <div
          class="h-full bg-cover flex-1 relative rounded-tl-2xl gap-6 rounded-bl-2xl overflow-hidden flex flex-col items-center justify-between select-none"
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
            <div class="anime-elements">
              <RotatingText text="5" />
            </div>

            <div class="anime-elements">
              <h1 class="text-6xl font-secondary">opportunités</h1>
            </div>
            <div class="anime-elements">
              <h1 class="text-6xl font-secondary font-bold">off market</h1>
            </div>
            <div class="anime-elements">
              <EyeLock class="mx-auto mt-6" />
            </div>
          </div>
          <div class="anime-elements">
            <HeroDescription class="mb-6 w-full px-6 relative" />
          </div>
        </div>
      </FadeContent>

      <div class="absolute  top-0 h-full w-full hero-overlay opacity-0 inset-0 pointer-events-none"></div>

    </section>

<!-- Staggered Menu System -->
    <div class="fixed inset-0 z-50 pointer-events-none">
       <StaggeredMenu
         position="right"
         :items="menuItems"
         :display-item-numbering="true"
         menu-button-color="#000"
         open-menu-button-color="#000"
         :change-menu-color-on-open="true"
         :colors="['#333333', '#333333']"
         accent-color="#333333"
         @menu-open="handleMenuOpen"
         @menu-close="handleMenuClose"
       />
    </div>

    <ComponentsWrapper v-if="!isPageLoading" />
  </div>

</template>

<script setup>
import Logo from '~/components/icons/Logo.vue'
import FullLogo from '~/components/icons/FullLogo.vue'
import EventHorizon from '~/components/buttons/EventHorizon.vue'
import gsap from 'gsap'
import HeroDescription from '~/components/icons/HeroDescription.vue'
import EyeLock from '~/components/icons/EyeLock.vue'
import StaggeredMenu from '~/components/StaggeredMenu/StaggeredMenu.vue'
import BlurText from '~/components/BlurText/BlurText.vue'
import AnimatedContent from "~/components/AnimatedContent/AnimatedContent.vue";
import FadeContent from "~/components/FadeContent/FadeContent.vue";
import ComponentsWrapper from "~/components/homepage/ComponentsWrapper.vue";
import RotatingText from "~/components/RotatingText.vue";
import GsapButton from "~/components/common/GsapButton.vue";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'
import { useWindowSize } from '@vueuse/core'

const menuItems = [
  { label: 'notre ADN', ariaLabel: 'notre ADN', link: '#about' },
  { label: 'investisseurs', ariaLabel: 'investisseurs', link: '#investors' },
  { label: 'propriétés', ariaLabel: 'propriétés', link: '/property' },
  { label: 'contact', ariaLabel: 'contact', link: '#contact' }
]

const socialItems = [
  { label: 'Twitter', link: '#' },
  { label: 'GitHub', link: '#' },
  { label: 'LinkedIn', link: '#' }
]

const handleMenuOpen = () => console.log('Menu opened')
const handleMenuClose = () => console.log('Menu closed')

const router = useRouter()
const isPageLoading = useState('isPageLoading', () => true)
const animatedLogo = ref(null)
const headerLogo = ref(null)
const showLogo = ref(false)
const heroSection = ref(null);
const root = ref(null)
const { width, height } = useWindowSize()

// Page Load Animation
onMounted(() => {
  if (isPageLoading.value) {
    startLoadingAnimation()
  }
})

const api = ref()
const totalCount = ref(0)
const current = ref(0)


const setApi = (val) => {
  api.value = val
}

const onThumbClick = (index) => {
  if (!api.value)
    return
  api.value.scrollTo(index)
}

watchOnce(api, (api) => {
  if (!api)
    return

  totalCount.value = api.scrollSnapList().length
  current.value = api.selectedScrollSnap() + 1

  api.on("select", () => {
    current.value = api.selectedScrollSnap() + 1
  })
})

const startLoadingAnimation = async () => {
  showLogo.value = true
  await nextTick()
  if (isPageLoading.value && animatedLogo.value && headerLogo.value) {
    const animatedEl = animatedLogo.value.$el || animatedLogo.value
    const headerEl = headerLogo.value.$el || headerLogo.value
    // Bounce In
    gsap.fromTo(
      animatedEl,
      {
        opacity: 0,
        scale: 0,
        translateY: -100,
        transformOrigin: 'center center',
      },
      {
        opacity: 1,
        scale: 1,
        translateY: 0,
        duration: 1,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.to(animatedEl, {
            rotationY: 360,
            duration: 1,
            ease: 'power2.inOut',
            onComplete: () => {
              const fromRect = animatedEl.getBoundingClientRect()
              const toRect = headerEl.getBoundingClientRect()

              // Calculate centers to ensure precise alignment
              const fromCX = fromRect.left + fromRect.width / 2
              const fromCY = fromRect.top + fromRect.height / 2
              const toCX = toRect.left + toRect.width / 2
              const toCY = toRect.top + toRect.height / 2

              const deltaX = toCX - fromCX
              const deltaY = toCY - fromCY

              gsap.to(animatedEl, {
                x: deltaX,
                y: deltaY,
                width: toRect.width,
                height: toRect.height,
                scale: 1, // Ensure scale is reset or explicitly handled if needed, though width/height handles resizing
                duration: 1,
                ease: 'power2.inOut',
                onComplete: async () => {
                  isPageLoading.value = false
                  await nextTick()
                  animateHeroElements()
                },
              })
            },
          })
        },
      }
    )
  }
}

const animateHeroElements = () => {
  let animeElements = Array.from(root.value.querySelectorAll('.anime-elements'))
  gsap.fromTo(animeElements, {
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


  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".section.is-branding", start: "top bottom", end: "bottom top", scrub: 1,
      },
    })
    .to(".hero-overlay", { opacity: 0.5 });
}


const cities = [
  'LAUSANNE',
  'Payerne',
  'Villars-le-Terroir',
  'Anzère',
  'Poliez-Pittet'
]

const itemRefs = ref([])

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





</script>

<style scoped>
.exclusif-text {
  width: 195px;
  height: 119.5px;
  margin: 246.9px 16.7px 36px 11px;
  font-family: Quicksand;
  font-size: 40.9px;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1;
  letter-spacing: normal;
  text-align: left;
  color: #000;
}
</style>
