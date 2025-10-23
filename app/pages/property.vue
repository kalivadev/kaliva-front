<template>
  <ClientOnly>
    <ThePreloader @loaded="startAnimation"/>

    <div class="bg-white text-black">
      <header class="flex items-center justify-between container py-8 border-b border-black">
        <div :ref="el => elements[0] = el" class="scale-0 opacity-0 cursor-target px-2 py-1 -ml-2">
          <NuxtLink to="/">
            <Logo/>
          </NuxtLink>
        </div>

        <nav :ref="el => elements[1] = el" class="text-2xl font-bold space-x-2 scale-0 opacity-0 hidden md:block"
             @mouseleave="resetAll">
          <ul class="flex gap-2">
            <li ref="navLinksRef" @mouseenter="handleHover(index)" v-for="(link, index) in headerLinks" :key="index"
                class="cursor-target">
              <NuxtLink class="px-4 hover:text-black" :to="link.url">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
        <!--        <div :ref="el => elements[2] = el" class="scale-0 opacity-0">-->
        <!--&lt;!&ndash;          <NuxtLink to="/signup">&ndash;&gt;-->
        <!--&lt;!&ndash;            <GsapButton variant="outlined"&ndash;&gt;-->
        <!--&lt;!&ndash;                        class="!rounded-[10px] text-xl font-bold h-14 !border border-black bg-gradient-to-b from-black to-[#333] w-full hover:text-black"&ndash;&gt;-->
        <!--&lt;!&ndash;                        type="submit">&ndash;&gt;-->
        <!--&lt;!&ndash;              rejoindre KΛLIVΛ&ndash;&gt;-->
        <!--&lt;!&ndash;            </GsapButton>&ndash;&gt;-->
        <!--&lt;!&ndash;          </NuxtLink>&ndash;&gt;-->
        <!--        </div>-->
      </header>

      <section :ref="el => elements[3] = el" class=" container px-0 md:mt-16 scale-0 opacity-0">

        <div
            class="bg-[url('/property-img.png')] h-[calc(100vh-240px)] min-h-[700px] bg-cover bg-center md:rounded-[30px] flex flex-col items-center justify-between relative">

          <div>
            <div class="h-60"></div>
          </div>

          <div ref="heroRef">

            <GlassSurface
                :width="width > 768 ? 700 : width - 40"
                :height="260"
                :border-radius="24"
            >
              <h1
                  class="relative text-3xl md:text-6xl text-white font-bold text-center drop-shadow-xl drop-shadow-black">
                trouvez l’espace <br> qui vous ressemble
              </h1>
            </GlassSurface>
          </div>
          <div class="relative w-full">


            <div class="md:flex justify-between items-end">
              <div class="basis-2/12"></div>
              <p class="text-center text-white text-xl font-semibold max-w-md relative flex-1 pb-10 drop-shadow-sm drop-shadow-black">
                appartements
                modernes,
                maisons
                familiales ou
                bureaux professionnels. nous KΛLIVΛ vous aidons à trouver le lieu idéal pour vivre ou investir</p>
              <div class="basis-2/12 relative cornor-btn">
                <div class="bg-white p-4 pr-2 pb-1.5  rounded-[20px] rounded-tr-none rounded-br-none rounded-bl-none">
                  <GsapButton variant="outlined"
                              class="ring-2 ring-offset-4 ring-gray-300 z-50 relative !rounded-[10px] text-xl font-bold h-14 !border border-black bg-gradient-to-b from-black to-[#333] w-full hover:text-black"
                              type="submit">
                    explorer nos biens
                  </GsapButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="my-20">
        <p class="text-5xl max-w-4xl leading-[64px] text-center mx-auto ">
          <BlurText
              text="découvrez une large sélection de biens immobiliers en location, adaptés à vos besoins et à votre style de vie."
              :delay="200"
              animate-by="words"
              direction="top"
              :threshold="0.1"
              root-margin="0px"
              :step-duration="0.35"
              class-name="justify-center"
          />
        </p>
      </section>

      <!-- stack group-->
      <div>
        <section :ref="el => allSections[1] = el"
                 class="h-screen relative overflow-hidden flex flex-col items-center justify-between">
          <div
              class="h-screen bg-[url('/property-2.png')] bg-no-repeat bg-cover bg-center absolute top-0 left-0 w-full blur"></div>
          <div
              class="max-h-[calc(100vh-80px)] h-full rounded-[20px] border-8 border-white bg-white relative mt-[40px] flex flex-col overflow-hidden w-full px-0 container property-image">
            <div class="bg-white p-6 text-3xl anim-item">
              <h1><span class="mr-3 font-tertiary">01</span> appartement - suite</h1>
            </div>
            <div
                class="h-full bg-[url('/property-2.png')] bg-no-repeat bg-cover rounded-[20px] flex flex-col justify-end p-2 md:p-10 relative overflow-hidden">
              <div class="overflow-hidden ">
                <GlassSurface
                    class-name="anim-item"
                    :width="width > 768 ? 520 : width - 40 "
                    :height="120"
                    :border-radius="24"
                >
                  <h1 class="relative text-2xl text-white font-bold px-5 drop-shadow-xl drop-shadow-black ">
                    expérimentez cette luxueuse suite au confort moderne et raffiné
                  </h1>
                </GlassSurface>

                <div class="flex justify-end anim-item">
                  <GsapButton @click="showDetails =true" variant="filled"
                              class="!rounded-[10px] w-full md:w-auto h-20 md:px-20 mt-4 md:mt-0 font-bold !text-3xl !ml-auto border-0"
                              flair-class="bg-black" type="submit">
                    détails de la suite
                  </GsapButton>
                </div>
              </div>
            </div>
          </div>
        </section>
        <!--      section 2-->
        <section :ref="el => allSections[2] = el"
                 class="h-screen relative overflow-hidden flex flex-col items-center justify-between">
          <div
              class="h-screen bg-[url('/properties/2.jpg')] bg-no-repeat bg-cover bg-center absolute top-0 left-0 w-full blur"></div>
          <div
              class="max-h-[calc(100vh-80px)] h-full rounded-[20px] border-8 border-white bg-white relative mt-[40px] flex flex-col overflow-hidden w-full px-0 container property-image">
            <div class="bg-white p-6 text-3xl anim-item">
              <h1><span class="mr-3 font-tertiary">02</span> appartement - suite</h1>
            </div>
            <div
                class="h-full bg-[url('/properties/2.jpg')] bg-no-repeat bg-cover rounded-[20px] flex flex-col justify-end p-2 md:p-10 relative overflow-hidden">
              <div class="overflow-hidden ">
                <GlassSurface
                    class-name="anim-item"
                    :width="width > 768 ? 520 : width - 40 "
                    :height="120"
                    :border-radius="24"
                >
                  <h1 class="relative text-2xl text-white font-bold px-5 drop-shadow-xl drop-shadow-black ">
                    expérimentez cette luxueuse suite au confort moderne et raffiné
                  </h1>
                </GlassSurface>

                <div class="flex justify-end anim-item">
                  <GsapButton @click="showDetails =true" variant="filled"
                              class="!rounded-[10px] w-full md:w-auto h-20 md:px-20 mt-4 md:mt-0 font-bold !text-3xl !ml-auto border-0"
                              flair-class="bg-black" type="submit">
                    détails de la suite
                  </GsapButton>
                </div>
              </div>
            </div>
          </div>
        </section>
        <!--      section 3-->
        <section :ref="el => allSections[3] = el"
                 class="h-screen relative overflow-hidden flex flex-col items-center justify-between">
          <div
              class="h-screen bg-[url('/properties/6.jpg')] bg-no-repeat bg-cover bg-center absolute top-0 left-0 w-full blur"></div>
          <div
              class="max-h-[calc(100vh-80px)] h-full rounded-[20px] border-8 border-white bg-white relative mt-[40px] flex flex-col overflow-hidden w-full px-0 container property-image">
            <div class="bg-white p-6 text-3xl anim-item">
              <h1><span class="mr-3 font-tertiary">03</span> appartement - suite</h1>
            </div>
            <div
                class="h-full bg-[url('/properties/6.jpg')] bg-no-repeat bg-cover rounded-[20px] flex flex-col justify-end p-2 md:p-10 relative overflow-hidden">
              <div class="overflow-hidden ">
                <GlassSurface
                    class-name="anim-item"
                    :width="width > 768 ? 520 : width - 40 "
                    :height="120"
                    :border-radius="24"
                >
                  <h1 class="relative text-2xl text-white font-bold px-5 drop-shadow-xl drop-shadow-black ">
                    expérimentez cette luxueuse suite au confort moderne et raffiné
                  </h1>
                </GlassSurface>

                <div class="flex justify-end anim-item">
                  <GsapButton @click="showDetails =true" variant="filled"
                              class="!rounded-[10px] w-full md:w-auto h-20 md:px-20 mt-4 md:mt-0 font-bold !text-3xl !ml-auto border-0"
                              flair-class="bg-black" type="submit">
                    détails de la suite
                  </GsapButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div class="relative">
        <Footer ref="footerRef" class="h-screen bg-gradient-to-r from-black to-[#333] !mt-0"/>
      </div>


      <Dialog v-model:open="showDetails">
        <DialogContent hideClose
                       class="flex h-full flex-col w-screen max-w-screen sm:max-w-screen bg-white text-black overflow-y-auto">
          <DialogHeader class="hidden md:flex md:flex-row md:justify-between items-center">
            <DialogTitle class="md:text-3xl font-medium max-w-[450px]">Villa Moderne avec une Piscine Éblouissante,
              Lausane
            </DialogTitle>
            <GsapButton @click="offerDialog = true" variant="outlined"
                        class="!rounded-full h-15 px-16 !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black"
                        type="submit">
              Faire une offre
            </GsapButton>


            <div class="flex gap-2 font-secondary ">
              <h6 @click="api.scrollPrev()">Offre Précédante</h6>
              <p class="font-bold flex items-center justify-center"
                 :class="[current   === x ? 'bg-black text-white px-1 rounded' : '']"
                 v-for="x in totalCount"
                 :key="x">{{ x }}</p>
              <h6 @click="api.scrollNext()">Offre Suivante</h6>
            </div>
            <DialogDescription class="md:text-3xl">

              <X class="cursor-target" :size="48" @click="showDetails = false"/>
            </DialogDescription>
          </DialogHeader>
          <DialogHeader class="md:hidden flex flex-md:justify-between items-center">

            <DialogTitle class="md:text-3xl !text-start font-medium max-w-[450px] flex justify-between items-start">
              <h6>

                Villa Moderne avec une Piscine
                Éblouissante,
                Lausane
              </h6>
              <X class="cursor-target" :size="48" @click="showDetails = false"/>
            </DialogTitle>
            <DialogDescription class="md:text-3xl w-full">

              <div class="flex items-center justify-between w-full">
                <GsapButton @click="offerDialog = true" variant="outlined"
                            class="!rounded-full h-10 !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black"
                            type="submit">
                  Faire une offre
                </GsapButton>


                <div class="flex gap-2 font-secondary ">
                  <h6 @click="api.scrollPrev()">
                    <ArrowLeft/>
                  </h6>
                  <p class="font-bold flex items-center justify-center"
                     :class="[current   === x ? 'bg-black text-white px-1 rounded' : '']"
                     v-for="x in totalCount"
                     :key="x">{{ x }}</p>
                  <h6 @click="api.scrollNext()">
                    <ArrowRight/>
                  </h6>
                </div>
              </div>

            </DialogDescription>


          </DialogHeader>

          <div class="flex flex-col md:flex-row gap-6 h-full relative mt-6">

            <div class="md:basis-5/12 md:h-full rounded-3xl shadow-2xl p-6 md:p-10 border border-gray-200">
              <div class=" ">
                <Tabs default-value="account" class="w-full  ">
                  <TabsList class="hidden md:grid w-full grid-cols-2 bg-[#E5E7EB] rounded-4xl h-14 px-2 ">
                    <TabsTrigger value="account"
                                 class="rounded-4xl h-11 font-semibold text-xs md:text-md cursor-target">
                      informations sur la suite
                    </TabsTrigger>
                    <TabsTrigger value="password"
                                 class="rounded-4xl h-11 font-semibold text-xs md:text-md cursor-target">
                      les documents à télécharger
                    </TabsTrigger>
                  </TabsList>
                </Tabs>

                <div class="mt-6">
                  <div class="rounded-3xl bg-gray-200 p-6">
                    <h1 class="text-xl font-semibold">entertraining suite – 1er étage</h1>

                    <p class="mt-4">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab amet beatae dolor
                      dolores eligendi
                      enim
                      expedita laboriosam laborum officia, quam quod repellat repellendus similique temporibus, tenetur
                      velit voluptatem! Asperiores, ratione?</p>
                  </div>
                </div>

                <div class="mt-6">
                  <div class="rounded-3xl bg-gray-200 p-6">
                    <h1 class="text-xl font-semibold">entertraining suite – 1er étage</h1>

                    <p class="mt-4">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab amet beatae dolor
                      dolores eligendi
                      enim
                      expedita laboriosam laborum officia, quam quod repellat repellendus similique temporibus, tenetur
                      velit voluptatem! Asperiores, ratione?</p>
                  </div>
                </div>

                <div class="mx-auto mt-6">
                  <GsapButton @click="offerDialog = true" variant="outlined"
                              class="!rounded-full h-15 px-16 w-full !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black"
                              type="submit">
                    Faire une offre
                  </GsapButton>
                </div>
              </div>
            </div>
            <div
                class="md:flex-1 rounded-3xl overflow-hidden relative min-h-[600px] h-[600px] md:h-auto order-first md:order-last border shadow-2xl">

              <Carousel
                  class="w-full absolute top-0 left-0 h-full"
                  :opts="{align: 'start',loop: true,}"
                  :plugins="[Autoplay({delay: 3000,})]"
                  @init-api="setApi"
              >
                <CarouselContent class="min-h-screen h-full w-full ml-0">
                  <CarouselItem class="bg-[url('/properties/1.jpg')] bg-cover bg-center w-full pl-0"></CarouselItem>
                  <CarouselItem class="bg-[url('/properties/2.jpg')] bg-cover bg-center w-full pl-0"></CarouselItem>
                  <CarouselItem class="bg-[url('/properties/3.jpg')] bg-cover bg-center w-full pl-0"></CarouselItem>
                  <CarouselItem class="bg-[url('/properties/3.jpg')] bg-cover bg-center w-full pl-0"></CarouselItem>
                  <CarouselItem class="bg-[url('/properties/6.jpg')] bg-cover bg-center w-full pl-0"></CarouselItem>
                </CarouselContent>


              </Carousel>

              <Button @click="api.scrollNext()" class="absolute right-4 top-1/2 -translate-y-1/2 rounded-full">
                <ArrowRight/>
              </Button>
              <Button @click="api.scrollPrev()" class="absolute left-4 top-1/2 -translate-y-1/2 rounded-full">
                <ArrowLeft/>
              </Button>


              <div class="absolute top-4 md:bottom-4 flex w-full left-0 h-4 px-4 gap-4">
                <div class="h-3 w-full rounded-3xl border border-transparent"
                     :class="[current  === x ? 'bg-black border-white' : 'bg-secondary/80']"
                     v-for="x in totalCount" :key="x"></div>
              </div>
            </div>
          </div>

        </DialogContent>
      </Dialog>
      <Dialog v-model:open="offerDialog">
        <DialogContent class="bg-neutral-100 text-black rounded-2xl">
          <DialogHeader>
            <DialogTitle>Faites votre meilleure offre</DialogTitle>
            <DialogDescription>Faites une offre qui sera comparée aux autres, et vous serez informé si votre proposition
              est retenue.
            </DialogDescription>
          </DialogHeader>

          <div>
            <Label class="mb-2 font-semibold">Votre Prix *</Label>
            <Input class="bg-white !rounded-[10px] !ring-1 !ring-black" placeholder="Ex: 1 000 000 CHF" type="text"/>
          </div>
          <div>
            <Label class="mb-2 font-semibold">Une remarque ?</Label>
            <Textarea class="bg-white !rounded-[10px] !ring-1 !ring-black" placeholder="Votre réponse..."></Textarea>
          </div>

          <Button class="w-full rounded-full">Faire une offre
            <SendHorizontal/>
          </Button>

        </DialogContent>
      </Dialog>


    </div>
  </ClientOnly>
</template>
<script setup>
import Logo from '@/components/icons/Logo.vue'
import Footer from "~/components/homepage/Footer.vue";
import GsapButton from "~/components/common/GsapButton.vue";
import GlassSurface from '~/components/GlassSurface/GlassSurface.vue'
import BlurText from "~/components/BlurText/BlurText.vue";
import gsap from 'gsap'
import { useWindowSize } from '@vueuse/core'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "~/components/ui/tabs/index.js";
import { X, ArrowRight, ArrowLeft, SendHorizontal } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext
} from "~/components/ui/carousel/index.js";
import CForm from "~/components/common/form/CForm.vue";
import CField from "~/components/common/form/CField.vue";
import CInput from "~/components/common/form/CInput.vue";


const pageLoaderVisible = useState('pageLoaderVisible')
const elements = ref([])
const heroRef = ref(null)
const section1 = ref(null)
const section2 = ref(null)
const section3 = ref(null)
const allSections = ref([])
const showDetails = ref(false)
const offerDialog = ref(false)
const {width, height} = useWindowSize()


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


onMounted(async () => {


  const mm = gsap.matchMedia();

  await nextTick()

  mm.add("(min-width: 768px)", () => {


    gsap.to(heroRef.value, {
      yPercent: -80,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.value,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    })
    // Pinning effect for sections
    const sections = gsap.utils.toArray(allSections.value)

    sections.forEach((section, index) => {
      const isLast = index === sections.length - 1
      let properImg = Array.from(section.querySelectorAll('.property-image'))
      let innerElements = Array.from(section.querySelectorAll('.anim-item'))

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=4000px',
          scrub: 1,
          pin: true
        }
      }).fromTo(
          properImg, {opacity: 0, scale: 0.5}, {opacity: 1, scale: 1, duration: 3,}
      ).fromTo(innerElements, {opacity: 0, scale: 0.98},
          {
            opacity: 1,
            scale: 1,
            stagger: 0.25,
            duration: 3,
            ease: "power2.out"
          })
          .to(section, {duration: 3})
          .to(section, {
            ease: 'none',
            startAt: {filter: 'brightness(100%) blur(0px)'},
            filter: isLast ? 'none' : 'brightness(50%) blur(10px)',
            scale: 0.7,
            borderRadius: 40,
            duration: 3
          })
    })

  })

})

const startAnimation = () => {
  gsap.to(elements.value, {
    scale: 1,
    opacity: 1,
    duration: 1,
    stagger: 0.3,
    ease: "power2.out"
  })

}


const navLinksRef = ref(null)
const headerLinks = ref([
  {label: 'à propos', url: '#à propos'},
  {label: 'investisseurs', url: '#investisseurs'},
  {label: 'proprietaire', url: '#proprietaire'},
  {label: 'contact', url: '#contact'},
])

let navTimeline = null
const handleHover = (itemIndex) => {
  if (navTimeline) navTimeline.kill()
  navTimeline = gsap.timeline()
  navLinksRef.value.forEach((item, index) => {
    const distance = Math.abs(index - itemIndex)
    let scale = 1
    let filter = 'blur(1.5px)'

    if (distance === 0) {
      scale = 1.2
      filter = 'blur(0px)'
    }

    navTimeline.to(item, {
      scale,
      filter,
      duration: 0.3,
      // color: '#737373',
      ease: "back.out(1.7)",
    }, 0)
  })
}

const resetAll = () => {
  if (navTimeline) navTimeline.kill()
  navTimeline = gsap.timeline()
  navLinksRef.value.forEach((item) => {
    navTimeline.to(item, {
      scale: 1,
      duration: 0.1,
      color: 'black',
      filter: 'blur(0)',
      ease: "power2.out",
    }, 0)
  })
}


</script>
<style>
.cornor-btn::before {
  position: absolute;
  content: "";
  top: -52px;
  right: 0px;
  background: transparent;
  width: 50px;
  height: 52px;
  border-bottom-right-radius: 20px;
  box-shadow: 8px 8px 0 8px white;
}

.cornor-btn::after {
  position: absolute;
  content: "";
  bottom: 0;
  left: -50px;
  background: transparent;
  width: 50px;
  height: 52px;
  border-bottom-right-radius: 20px;
  box-shadow: 8px 8px 0 8px white;
}
</style>
