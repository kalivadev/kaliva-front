<template>
  <ClientOnly>
    <div
      class="md:flex-1 rounded-3xl overflow-hidden relative min-h-[600px] h-[600px] md:h-auto order-first md:order-last border">

      <Carousel class="w-full absolute top-0 left-0 h-full" :opts="{ align: 'start', loop: true, }"
        :plugins="[Autoplay({ delay: 3000, })]" @init-api="setApi">
        <CarouselContent class="min-h-screen h-full w-full ml-0">
          <CarouselItem class="bg-[url('/properties/2.jpg')] bg-cover bg-center w-full pl-0"></CarouselItem>
          <CarouselItem class="bg-[url('/properties/4.jpg')] bg-cover bg-center w-full pl-0"></CarouselItem>
          <CarouselItem class="bg-[url('/properties/3.jpg')] bg-cover bg-center w-full pl-0"></CarouselItem>
          <CarouselItem class="bg-[url('/properties/2.jpg')] bg-cover bg-center w-full pl-0"></CarouselItem>
          <CarouselItem class="bg-[url('/properties/6.jpg')] bg-cover bg-center w-full pl-0"></CarouselItem>
        </CarouselContent>


      </Carousel>

      <Button @click="api.scrollNext()" class="absolute right-4 top-1/2 -translate-y-1/2 rounded-full">
        <ArrowRight />
      </Button>
      <Button @click="api.scrollPrev()" class="absolute left-4 top-1/2 -translate-y-1/2 rounded-full">
        <ArrowLeft />
      </Button>


      <div class="absolute top-4 md:top-auto md:bottom-4 flex w-full left-0 h-4 px-4 gap-4">
        <div class="h-3 w-full rounded-3xl border border-transparent cursor-target"
          :class="[current === x ? 'bg-black border-white' : 'bg-secondary/80']" @click="onThumbClick(x - 1)"
          v-for="x in totalCount" :key="x"></div>
      </div>
    </div>
  </ClientOnly>
</template>
<script setup>
import { useWindowSize } from '@vueuse/core'
import { X, ArrowRight, ArrowLeft, SendHorizontal } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "~/components/ui/carousel/index.js";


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

</script>
