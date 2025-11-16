<template>
  <ClientOnly>
    <div
      class="md:flex-1 rounded-3xl overflow-hidden relative min-h-[600px] h-[600px] md:h-auto order-first md:order-last border"
    >
      <Carousel
        class="w-full absolute top-0 left-0 h-full"
        :opts="{ align: 'start', loop: true }"
        :plugins="[Autoplay({ delay: 3000 })]"
        @init-api="setApi"
      >
        <CarouselContent class="min-h-screen h-full w-full ml-0">
          <CarouselItem
            v-for="(img, index) in slides"
            :key="index"
            class="bg-cover bg-center w-full pl-0"
            :style="{ backgroundImage: `url(${img.url})` }"
          />
        </CarouselContent>
      </Carousel>

      <!-- Flèches navigation -->
      <Button
        @click="scrollNext"
        class="absolute right-4 top-1/2 -translate-y-1/2 rounded-full"
        type="button"
      >
        <ArrowRight />
      </Button>

      <Button
        @click="scrollPrev"
        class="absolute left-4 top-1/2 -translate-y-1/2 rounded-full"
        type="button"
      >
        <ArrowLeft />
      </Button>

      <!-- Bullets / progress bar -->
      <div class="absolute top-4 md:top-auto md:bottom-4 flex w-full left-0 h-4 px-4 gap-4">
        <div
          v-for="x in totalCount"
          :key="x"
          class="h-3 w-full rounded-3xl border border-transparent cursor-target"
          :class="current === x ? 'bg-black border-white' : 'bg-secondary/80'"
          @click="onThumbClick(x - 1)"
        ></div>
      </div>
    </div>
  </ClientOnly>
</template>

<script setup>
import { ref, computed } from 'vue'
import { watchOnce } from '@vueuse/core'
import Autoplay from 'embla-carousel-autoplay'
import { ArrowRight, ArrowLeft } from 'lucide-vue-next'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '~/components/ui/carousel/index.js'

import { Button } from '@/components/ui/button'

// Images passées par le parent (ex: activeProperty.images)
const props = defineProps({
  images: {
    type: Array,
    default: () => [],
  },
})

// Fallback si aucune image n'est fournie
const fallbackImages = [
  '/properties/2.jpg',
  '/properties/4.jpg',
  '/properties/3.jpg',
  '/properties/2.jpg',
  '/properties/6.jpg',
]

const slides = computed(() => {
  return props.images && props.images.length ? props.images : fallbackImages
})

const api = ref(null)
const totalCount = ref(0)
const current = ref(1)

const setApi = (val) => {
  api.value = val
}

const onThumbClick = (index) => {
  if (!api.value) return
  api.value.scrollTo(index)
}

const scrollNext = () => {
  if (!api.value) return
  api.value.scrollNext()
}

const scrollPrev = () => {
  if (!api.value) return
  api.value.scrollPrev()
}

watchOnce(api, (carouselApi) => {
  if (!carouselApi) return

  totalCount.value = carouselApi.scrollSnapList().length
  current.value = carouselApi.selectedScrollSnap() + 1

  carouselApi.on('select', () => {
    current.value = carouselApi.selectedScrollSnap() + 1
  })
})
</script>
