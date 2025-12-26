<template>
  <div :class="className">
    <span 
      v-for="(word, wIndex) in words" 
      :key="wIndex" 
      :class="['inline-block whitespace-nowrap', wordClassName]"
    >
      <span 
        v-for="(char, cIndex) in word.split('')" 
        :key="cIndex" 
        :class="['char-reveal inline-block whitespace-pre will-change-transform', charClassName]"
      >
        {{ char }}
      </span>
      <!-- Add space after word if it's not the last one -->
      <span 
        v-if="wIndex < words.length - 1" 
        :class="['char-reveal inline-block whitespace-pre will-change-transform', charClassName]"
      >
        {{ ' ' }}
      </span>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  text: {
    type: String,
    required: true
  },
  className: {
    type: String,
    default: ""
  },
  wordClassName: {
    type: String,
    default: ""
  },
  charClassName: {
    type: String,
    default: ""
  }
});

const words = computed(() => props.text.split(" "));
</script>
