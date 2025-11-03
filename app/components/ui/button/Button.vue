<script setup lang="ts">
import type {PrimitiveProps} from "reka-ui"
import type {HTMLAttributes} from "vue"
import type {ButtonVariants} from "."
import {Primitive} from "reka-ui"
import {cn} from "@/lib/utils"
import {buttonVariants} from "."
import Spinner from '~/components/common/Spinner.vue'

interface Props extends PrimitiveProps {
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
  class?: HTMLAttributes["class"]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  as: "button",
})
</script>

<template>
  <Primitive
      data-slot="button"
      :as="as"
      :as-child="asChild"
      :class="cn(buttonVariants({ variant, size }), props.class)"
      data-cursor="true"

  >
    <Spinner v-if="loading" class="w-4 h-4 mx-auto"/>
    <slot v-else/>
  </Primitive>
</template>
