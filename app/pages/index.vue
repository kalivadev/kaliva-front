<template>
  <div ref="root" class="bg-foreground text-background min-h-screen">
    <!-- page loader-->
    <div v-if="isPageLoading" class="fixed inset-0 z-[9999] flex items-center justify-center bg-foreground">
      <Logo v-show="showLogo" ref="animatedLogo" class="cursor-target" />
    </div>
    <!--page loader ends-->
    <!--HeroSection -->
    <section class="flex flex-col md:flex-row h-[100svh] md:h-auto md:min-h-screen relative hero-section">
      <aside class="px-4 py-5 w-full md:w-[190px] flex flex-col justify-between">

        <Logo class="cursor-target cursor-pointer" ref="headerLogo" />

        <div v-if="width <= 768" @click.stop="toggleMenu($event)">
          <div ref="menuIconRef"
            class="cursor-pointer group p-6 z-40 cursor-target active:scale-75 absolute right-0 top-0"
            :class="[showMenu ? '' : 'hover:bg-white']">

            <!-- MenuTopBar -->
            <div class="h-0.5 w-10 transition-all ease-in-out origin-center rounded-full bg-black "
              :class="[showMenu ? 'rotate-45 translate-y-[9px] group-hover:' : 'bg-black rotate-0 translate-y-0 group-hover:[#555]']">
            </div>

            <!-- MenuBottomBar -->
            <div class="h-0.5 w-10 transition-all ease-in-out origin-center rounded-full mt-4 bg-black"
              :class="[showMenu ? '-rotate-45 -translate-y-[9px] group-hover:' : 'bg-black rotate-0 translate-y-0 group-hover:[#555]']">
            </div>
          </div>
        </div>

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
                <GsapButton variant="outlined"
                  class="!rounded !border border-black bg-gradient-to-b from-black to-[#333] w-full mt-6 hover:text-black"
                  type="submit">
                  rejoindre KΛLIVΛ
                </GsapButton>
              </NuxtLink>
            </div>

            <div class="anime-elements">
              <NuxtLink href="https://app.kaliva.ch/login">
                <GsapButton variant="filled" class="!rounded w-full mt-2" flair-class="bg-black" type="submit">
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

          <span class="block mt-2">
            KΛLIVΛ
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

          <div v-if="width >= 768" class="hidden md:block" @click.stop="toggleMenu($event)">
            <div ref="menuIconRef"
              class="absolute  top-6 right-16 cursor-pointer group p-6 z-40 cursor-target active:scale-75 "
              :class="[showMenu ? '' : 'hover:bg-white']">

              <!-- MenuTopBar -->
              <div class="h-0.5 w-20 transition-all ease-in-out origin-center rounded-full "
                :class="[showMenu ? 'bg-white rotate-45 translate-y-3.5 group-hover:bg-white' : 'bg-black rotate-0 translate-y-0 group-hover:[#555]']">
              </div>

              <!-- MenuBottomBar -->
              <div class="h-0.5 w-20 transition-all ease-in-out origin-center rounded-full mt-7"
                :class="[showMenu ? 'bg-white -rotate-45 -translate-y-3.5 group-hover:bg-white' : 'bg-black rotate-0 translate-y-0 group-hover:[#555]']">
              </div>
            </div>
          </div>
          <div @click.stop ref="menuOverlay"
            class="flex items-center justify-center bg-black absolute top-0 left-0 w-full h-full z-30 cursor-auto opacity-0 pointer-events-none">
            <div v-if="showMenu" class="h-screen w-full absolute top-0 left-0 -z-10">
              <DarkVeil :hue-shift="200" :noise-intensity="0" :scanline-intensity="3" :speed="2"
                :scanline-frequency="10" :warp-amount="5" :resolution-scale="1" />
            </div>
            <HeroMenu v-if="showMenu" />
          </div>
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

    <ComponentsWrapper v-if="!isPageLoading" />
  </div>

</template>

<script setup>
import Logo from '~/components/icons/Logo.vue'
import gsap from 'gsap'
import HeroDescription from '~/components/icons/HeroDescription.vue'
import EyeLock from '~/components/icons/EyeLock.vue'
import HeroMenu from '~/components/HeroMenu.vue'
import BlurText from '~/components/BlurText/BlurText.vue'
import AnimatedContent from "~/components/AnimatedContent/AnimatedContent.vue";
import FadeContent from "~/components/FadeContent/FadeContent.vue";
import ComponentsWrapper from "~/components/homepage/ComponentsWrapper.vue";
import RotatingText from "~/components/RotatingText.vue";
import DarkVeil from "~/components/DarkVeil/DarkVeil.vue";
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


const router = useRouter()
const isPageLoading = useState('isPageLoading', () => true)
const animatedLogo = ref(null)
const headerLogo = ref(null)
const showLogo = ref(false)
const heroSection = ref(null);
const menuIconRef = ref(null)
const showMenu = ref(false)
const menuOverlay = ref(null)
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

              const deltaX = toRect.left - fromRect.left
              const deltaY = toRect.top - fromRect.top
              const scale = toRect.width / fromRect.width

              gsap.to(animatedEl, {
                x: deltaX,
                y: deltaY,
                scale,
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


const createCircularAnimation = (centerX, centerY, isOpening = true) => {
  const { top, left, width, height } = document.documentElement.getBoundingClientRect();

  const right = window.innerWidth - left;
  const bottom = window.innerHeight - top;
  const maxRadius = Math.hypot(
    Math.max(left, right),
    Math.max(top, bottom),
  );

  const clipPath = isOpening
    ? [
      `circle(0px at ${centerX}px ${centerY}px)`,
      `circle(${maxRadius}px at ${centerX}px ${centerY}px)`,
    ]
    : [
      `circle(${maxRadius}px at ${centerX}px ${centerY}px)`,
      `circle(0px at ${centerX}px ${centerY}px)`,
    ];

  return menuOverlay.value.animate(
    { clipPath },
    {
      duration: 600,
      easing: 'ease-in-out',
      fill: 'forwards'
    }
  );
};

const toggleMenu = () => {
  // Get the center point of the menu icon
  const iconRect = menuIconRef.value.getBoundingClientRect();
  const centerX = (iconRect.left - 150) + iconRect.width / 2;
  const centerY = iconRect.top + iconRect.height / 2;

  if (!showMenu.value) {
    // Show menu with circular reveal animation from menu icon center
    showMenu.value = true;
    menuOverlay.value.style.pointerEvents = "auto";
    menuOverlay.value.style.opacity = "1";

    createCircularAnimation(centerX, centerY, true);

  } else {
    // Hide menu with circular collapse animation to menu icon center
    const animation = createCircularAnimation(centerX, centerY, false);

    animation.addEventListener('finish', () => {
      menuOverlay.value.style.pointerEvents = "none";
      menuOverlay.value.style.opacity = "0";
      showMenu.value = false;
    });
  }
};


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
