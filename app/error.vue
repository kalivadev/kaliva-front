<script setup lang="ts">
import type {NuxtError} from "#app";

const {error} = defineProps<{ error: NuxtError }>();
const {statusCode} = error;

useHead({
  title: statusCode.toString(),
});
</script>

<template>
  <main class="h-screen flex justify-center items-center flex-col container">
    <h1 class="text-4xl font-extrabold mb-5">{{ statusCode }}</h1>
    <DevOnly>
      {{ error }}
    </DevOnly>
  </main>
</template>
