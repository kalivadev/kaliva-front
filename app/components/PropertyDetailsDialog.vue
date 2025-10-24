<template>
  <ClientOnly>



    <DefineTemplate>
      <div class="md:block md:basis-5/12 md:h-full rounded-3xl p-6 md:p-10 border border-gray-200 h-[1000px] relative">
        <Minus v-if="width < 768" class="absolute right-4 top-4" @click="detailsPanel = false" />
        <div class=" ">
          <Tabs default-value="account" class="w-full  ">
            <TabsList class="hidden md:grid w-full grid-cols-2 bg-[#E5E7EB] rounded-4xl h-14 px-2 ">
              <TabsTrigger value="account" class="rounded-4xl h-11 font-semibold text-xs md:text-md cursor-target">
                informations sur la suite
              </TabsTrigger>
              <TabsTrigger value="password" class="rounded-4xl h-11 font-semibold text-xs md:text-md cursor-target">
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
                expedita laboriosam laborum officia, quam quod repellat repellendus similique temporibus,
                tenetur
                velit voluptatem! Asperiores, ratione?</p>
            </div>
          </div>

          <div class="mt-6">
            <div class="rounded-3xl bg-gray-200 p-6">
              <h1 class="text-xl font-semibold">entertraining suite – 1er étage</h1>

              <p class="mt-4">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab amet beatae dolor
                dolores eligendi
                enim
                expedita laboriosam laborum officia, quam quod repellat repellendus similique temporibus,
                tenetur
                velit voluptatem! Asperiores, ratione?</p>
            </div>
          </div>

          <div class="mx-auto mt-6">
            <GsapButton @click="showOfferDialog" variant="outlined"
              class="!rounded-full h-15 px-16 w-full !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black"
              type="submit">
              Faire une offre
            </GsapButton>
          </div>
        </div>
      </div>
    </DefineTemplate>


    <Dialog class="dialog-main" v-model:open="showDetails">
      <DialogContent hideClose
        class="flex dialog-content flex-col w-screen max-w-screen sm:max-w-screen bg-white text-black h-full overflow-y-auto">
        <section class="flex overflow-x-hidden relative overflow-y-auto w-full property-slider h-full">
          <div class="min-w-full property-slide h-full flex flex-col" v-for="(property, index) in properties"
            :key="index">
            <DialogHeader class="hidden md:flex md:flex-row md:justify-between items-center">
              <DialogTitle class="md:text-3xl font-medium w-full max-w-[450px]">
                {{ activeProperty.title }}
              </DialogTitle>
              <GsapButton @click="showOfferDialog" variant="outlined"
                class="!rounded-full h-15 px-16 !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black"
                type="submit">
                Faire une offre
              </GsapButton>
              <div class="flex gap-2 font-secondary ">
                <h6 class="cursor-target" @click="showPrevProperty()">Offre Précédante</h6>
                <p class="font-bold flex items-center justify-center"
                  :class="[activePropertyIndex + 1 === x ? 'bg-black text-white px-1 rounded' : '']" v-for="x in 5"
                  @click="slideToProperty(x - 1)" :key="x">{{ x }}</p>
                <h6 class="cursor-target" @click="showNextProperty()">Offre Suivante</h6>
              </div>
              <DialogDescription class="md:text-3xl">
                <X class="cursor-target" :size="48" @click="closeDialog" />
              </DialogDescription>
            </DialogHeader>
            <DialogHeader class="md:hidden flex flex-md:justify-between items-center">
              <DialogTitle
                class="md:text-3xl !text-start font-medium w-full max-w-[450px] flex justify-between items-start">
                <h6> {{ activeProperty.title }} </h6>
                <X class="cursor-target" :size="48" @click="closeDialog" />
              </DialogTitle>
              <DialogDescription class="md:text-3xl w-full">
                <div class="flex items-center justify-between w-full">
                  <GsapButton @click="showOfferDialog" variant="outlined"
                    class="!rounded-full h-10 !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black"
                    type="submit">
                    Faire une offre
                  </GsapButton>
                  <div class="flex gap-2 font-secondary ">
                    <h6 class="cursor-target" @click="showPrevProperty()">
                      <ArrowLeft />
                    </h6>
                    <p class="font-bold flex items-center justify-center"
                      :class="[activePropertyIndex + 1 === x ? 'bg-black text-white px-1 rounded' : '']" v-for="x in 5"
                      :key="x" @click="slideToProperty(x - 1)">{{ x }}</p>
                    <h6 class="cursor-target" @click="showNextProperty()">
                      <ArrowRight />
                    </h6>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>

            <div
              class="flex flex-col md:flex-row gap-6 mt-6 rounded-3xl overflow-hidden relative h-full overflow-y-auto">
              <ReuseTemplate v-if="width < 768 ? detailsPanel : true" />
              <PropertyCarousel v-if="width < 768 ? !detailsPanel : true" />

              <div v-if="!detailsPanel" @click="showDetailsPanel"
                class="bg-white p-4 flex items-center justify-between absolute top-[520px] w-[calc(100%-32px)] left-4 rounded-2xl md:hidden">
                <div class="w-full flex justify-between items-center">
                  <h6>Details de l’offre</h6>
                  <Plus />
                </div>
              </div>
            </div>
          </div>
        </section>
      </DialogContent>
    </Dialog>
    <Dialog v-model:open="offerDialog">
      <DialogContent class="bg-neutral-100 offer-dialog text-black rounded-2xl max-h-[400px] overflow-auto">
        <DialogHeader>
          <DialogTitle>Faites votre meilleure offre</DialogTitle>
          <DialogDescription>Faites une offre qui sera comparée aux autres, et vous serez informé si votre proposition
            est retenue.
          </DialogDescription>
        </DialogHeader>

        <div>
          <Label class="mb-2 font-semibold">Votre Prix *</Label>
          <Input class="bg-white !rounded-[10px] !ring-1 !ring-black" placeholder="Ex: 1 000 000 CHF" type="text" />
        </div>
        <div>
          <Label class="mb-2 font-semibold">Une remarque ?</Label>
          <Textarea class="bg-white !rounded-[10px] !ring-1 !ring-black" placeholder="Votre réponse..."></Textarea>
        </div>

        <Button class="w-full rounded-full">Faire une offre
          <SendHorizontal />
        </Button>

      </DialogContent>
    </Dialog>
  </ClientOnly>
</template>
<script setup>
import gsap from 'gsap'
import GsapButton from "~/components/common/GsapButton.vue";
import { useWindowSize } from '@vueuse/core'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "~/components/ui/tabs/index.js";
import { X, ArrowRight, ArrowLeft, SendHorizontal, Plus, Minus } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import PropertyCarousel from './PropertyCarousel.vue';
import { createReusableTemplate } from '@vueuse/core'

const [DefineTemplate, ReuseTemplate] = createReusableTemplate()
const showDetails = ref(false)
const offerDialog = ref(false)
const detailsPanel = ref(false)
const activeProperty = ref({})
const activePropertyIndex = ref(0)
const { width, height } = useWindowSize()


const properties = ref([
  {
    title: 'Appartement Moderne à Lausanne',
    description: 'Un appartement spacieux avec vue sur le lac Léman.',
    image: '/properties/1.jpg',
    images: [
      '/properties/1.jpg',
      '/properties/2.jpg',
      '/properties/3.jpg',
      '/properties/4.jpg',
      '/properties/5.jpg',
    ]
  },
  {
    title: 'Maison Familiale à Genève',
    description: 'Une maison confortable dans un quartier calme.',
    image: '/properties/2.jpg',
    images: [
      '/properties/1.jpg',
      '/properties/2.jpg',
      '/properties/3.jpg',
      '/properties/4.jpg',
      '/properties/5.jpg',
    ]
  },
  {
    title: 'Bureau Professionnel à Zurich',
    description: 'Un espace de travail moderne au cœur de la ville.',
    image: '/properties/3.jpg',
    images: [
      '/properties/1.jpg',
      '/properties/2.jpg',
      '/properties/3.jpg',
      '/properties/4.jpg',
      '/properties/5.jpg',
    ]
  },
  {
    title: 'Bureau Professionnel à Zurich',
    description: 'Un espace de travail moderne au cœur de la ville.',
    image: '/properties/4.jpg',
    images: [
      '/properties/1.jpg',
      '/properties/2.jpg',
      '/properties/3.jpg',
      '/properties/4.jpg',
      '/properties/5.jpg',
    ]
  },
  {
    title: 'Bureau Professionnel à Zurich',
    description: 'Un espace de travail moderne au cœur de la ville.',
    image: '/properties/5.jpg',
    images: [
      '/properties/1.jpg',
      '/properties/2.jpg',
      '/properties/3.jpg',
      '/properties/4.jpg',
      '/properties/5.jpg',
    ]
  },
])


const slideToProperty = (index) => {
  const direction = index > activePropertyIndex.value ? 1 : -1
  activeProperty.value = properties.value[index]

  gsap.to('.property-slide', {
    xPercent: -index * 100,
    duration: 0.8,
    ease: 'power2.inOut'
  })

  activePropertyIndex.value = index
}

const showPrevProperty = () => {
  let prevIndex = activePropertyIndex.value - 1
  if (prevIndex < 0) {
    prevIndex = properties.value.length - 1
  }
  slideToProperty(prevIndex)
}

const showNextProperty = () => {
  let nextIndex = activePropertyIndex.value + 1
  if (nextIndex >= properties.value.length) {
    nextIndex = 0
  }
  slideToProperty(nextIndex)
}

const show = (index) => {
  showDetails.value = true
  nextTick(() => {
    slideToProperty(index)
    gsap.timeline().fromTo(
      '.dialog-content',
      { yPercent: 100, top: '100%', opacity: 0 },
      { yPercent: 0, top: 0, left: 0, opacity: 1, ease: 'none' }
    )
  })
}

const showOfferDialog = () => {
  offerDialog.value = true
  nextTick(() => {
    gsap.timeline().fromTo(
      '.offer-dialog',
      { yPercent: 100, top: '100%', opacity: 0, left: '50%', translateX: "-50%" },
      { yPercent: 0, top: '50%', left: '50%', translateX: "-50%", translateY: '-50%', opacity: 1, ease: 'none' }
    )
  })
}

const closeDialog = () => {
  gsap.to('.dialog-content', {
    yPercent: 100,
    opacity: 0,
    ease: 'none',
    duration: 0.3,
    onComplete: () => {
      showDetails.value = false
    }
  })
}


const showDetailsPanel = () => {
  detailsPanel.value = true
}


defineExpose({
  show
});

</script>
