<template>
  <section class="container mt-40 py-20 font-secondary">
    <h1 class="text-center text-5xl">
      comment ça fonctionne ?
    </h1>
    <!--    a section is missing here-->
    <div
        class="mt-[140px] rounded-3xl bg-[url('/homepage/bg-graphic.png')] bg-cover bg-no-repeat h-[618px] p-10 flex flex-col justify-between">
      <h1 class="text-[70px] text-center mx-auto leading-[70px]  text-black font-bold">
        Votre bien. Votre prix. Votre décision
      </h1>
      <div class="grid grid-cols-2 text-4xl">
        <h1 class="max-w-md">
          chez KALIVA, vous vendez librement, rapidement et sans perte de valeur en commission.
        </h1>
        <h1 class="max-w-md font-bold text-right ml-auto">parce que vous êtes celui qui a investi, vous êtes celui qui
          décide.</h1>
      </div>
      <NuxtLink to="/signup">
        <Button
            variant="outline"
            class=" rounded-full h-16 px-10 bg-gradient-to-b from-black to-[#333] mt-6 text-3xl mx-auto flex"
        >
          rejoindre KΛLIVΛ
        </Button>
      </NuxtLink>
    </div>
  </section>
</template>
<script setup lang="ts">
import SheildIcon from "~/components/icons/SheildIcon.vue";

const cards = ref([
  'qu’un système opaque, long, et coûteux.',
  'qu’une commission calculée sur votre succès.',
  'qu’une simple vitrine digitale sans sélection.',
])
</script>
