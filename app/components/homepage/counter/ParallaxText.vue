<template>
  <div class="parallax overflow-hidden m-0 flex flex-nowrap whitespace-nowrap select-none">
    <div 
      ref="scrollerRef"
      class="scroller flex flex-nowrap gap-12 md:gap-20 items-center"
      :style="{ transform: `translateX(${x}%)` }"
    >
      <span class="block"><slot /></span>
      <span class="block"><slot /></span>
      <span class="block"><slot /></span>
      <span class="block"><slot /></span>
    </div>
  </div>
</template>

<script setup>
import { useRafFn } from '@vueuse/core'

const props = defineProps({
  baseVelocity: {
    type: Number,
    default: 100
  }
})

const baseX = ref(0)
const x = ref(0)
let lastTime = Date.now()

const wrapValue = (min, max, v) => {
  const rangeSize = max - min
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min
}

useRafFn(() => {
  const now = Date.now()
  const delta = now - lastTime
  lastTime = now
  
  // Constant velocity
  const moveBy = props.baseVelocity * (delta / 1000)
  baseX.value = baseX.value + moveBy
  
  x.value = wrapValue(-20, -45, baseX.value)
})
</script>
