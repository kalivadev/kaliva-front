<template>
  <section class="container mt-40 py-20 font-secondary">
    <div class="grid grid-cols-2 max-w-7xl mx-auto">
      <div
          class="border-8 border-r-0 border-[#e3e3e3] rounded-4xl rounded-tr-none rounded-br-none p-10 h-[560px] flex flex-col justify-between">
        <h1 class="text-4xl">
          Investir, <br>
          ce n'est pas <br> <span class="font-bold">négocier.
          C'est décider.</span>
        </h1>

        <h5>Avec Kaliva, <br> concentrez-vous sur <br> ce qui compte :</h5>
      </div>
      <section>
        <div
            class="border-8 border-[#e3e3e3] rounded-4xl rounded-tl-none rounded-bl-none p-10 h-[560px] flex flex-col justify-between">
          <h1 class="text-[150px] leading-[150px] text-[#E5E7EB] font-tertiray">
            01
          </h1>
          <h6 class="text-6xl">
            détecter la bonne opportunité
          </h6>
          <NuxtLink to="/signup">
            <Button
                variant="outline"
                class=" rounded-full h-16 px-10 bg-gradient-to-b from-black to-[#333] mt-6 text-3xl flex"
            >
              rejoindre KΛLIVΛ
            </Button>
          </NuxtLink>
        </div>
        <div
            class="border-8 border-[#e3e3e3] rounded-4xl rounded-tl-none rounded-bl-none p-10 h-[560px] flex flex-col justify-between -mt-2">
          <h1 class="text-[150px] leading-[150px] text-[#E5E7EB] font-tertiray">
            02
          </h1>
          <h6 class="text-6xl">
            décider avec toutes les cartes en mains
          </h6>
          <NuxtLink to="/signup">
            <Button
                variant="outline"
                class=" rounded-full h-16 px-10 bg-gradient-to-b from-black to-[#333] mt-6 text-3xl flex"
            >
              rejoindre KΛLIVΛ
            </Button>
          </NuxtLink>
        </div>
        <div
            class="border-8 border-[#e3e3e3] rounded-4xl rounded-tl-none rounded-bl-none p-10 h-[560px] flex flex-col justify-between -mt-2">
          <h1 class="text-[150px] leading-[150px] text-[#E5E7EB] font-tertiray">
            03
          </h1>
          <h6 class="text-6xl">
            optimiser vos rendements
          </h6>
          <NuxtLink to="/signup">
            <Button
                variant="outline"
                class=" rounded-full h-16 px-10 bg-gradient-to-b from-black to-[#333] mt-6 text-3xl flex"
            >
              rejoindre KΛLIVΛ
            </Button>
          </NuxtLink>
        </div>
      </section>
    </div>
  </section>
</template>
<script setup lang="ts">
import BankIcon from "~/components/icons/BankIcon.vue";
import Shape1 from "~/components/icons/Shape1.vue";
import Shape2 from "~/components/icons/Shape2.vue";
import Shape3 from "~/components/icons/Shape3.vue";
</script>
