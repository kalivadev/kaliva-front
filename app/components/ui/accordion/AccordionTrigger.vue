<script setup>
import { cn } from '@/lib/utils'
import { Plus } from 'lucide-vue-next'
import { AccordionHeader, AccordionTrigger } from 'reka-ui'
import { computed } from 'vue'

const props = defineProps({
  asChild: { type: Boolean, required: false },
  as: { type: null, required: false },
  class: { type: null, required: false }
})

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props

  return delegated
})
</script>

<template>
  <AccordionHeader class="flex">
    <AccordionTrigger
      v-bind="delegatedProps"
      :class="
        cn(
          'flex flex-1 items-center justify-between text-xl font-bold font-secondary transition-all [&[data-state=open]>svg]:rotate-45 text-left px-5 py-5 rounded-lg',
          props.class
        )
      "
    >
      <slot />
      <slot name="icon">
        <Plus strokeWidth="3px" class="shrink-0 transition-transform duration-200" />
      </slot>
    </AccordionTrigger>
  </AccordionHeader>
</template>
