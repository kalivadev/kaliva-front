<template>
  <div class="bg-white text-black">

    <header class="flex items-center justify-between container py-8 border-b border-black">

      <Logo />

      <nav class="text-2xl font-bold space-x-6">
        <NuxtLink to="#">à propos</NuxtLink>
        <NuxtLink to="#">investisseurs</NuxtLink>
        <NuxtLink to="#">proprietaire</NuxtLink>
        <NuxtLink to="#">contact</NuxtLink>
      </nav>

      <Button class="rounded-[10px] text-xl font-bold h-14">rejoindre KALIVA</Button>
    </header>


    <section class="container px-0 mt-16">
      <div
        class="bg-[url('/property-img.png')] h-[calc(100vh-240px)] bg-cover bg-center rounded-[30px] flex flex-col items-center justify-between">
        <div>

          <div class="h-20 w-20 border blur-3xl"></div>
        </div>
        <div class="border border-white bg-white/10 rounded-[30px] p-10 px-20 relative overflow-hidden mb-20 glass">
          <!--          <div class="absolute bg-black/20 blur-3xl h-full w-full left-0 top-0"></div>-->
          <h1 class="text-6xl font-bold text-white text-center relative">trouvez l’espace <br> qui vous ressemble</h1>
        </div>
        <div class="relative w-full">
          <!--          <div class="absolute bg-black/20 blur-3xl h-full w-full left-0 top-0"></div>-->

          <div class="flex justify-between items-end">
            <div class="basis-2/12"></div>
            <p class="text-center text-white text-xl font-semibold max-w-md relative flex-1 pb-10">appartements
              modernes,
              maisons
              familiales ou
              bureaux professionnels. nous KΛLIVΛ vous aidons à trouver le lieu idéal pour vivre ou investir</p>
            <div class="basis-2/12 relative cornor-btn">
              <div class="bg-white p-4 pr-2 pb-1.5  rounded-[20px] rounded-tr-none rounded-br-none rounded-bl-none">

                <Button
                  class="rounded-[10px] text-xl font-bold h-14 w-full flex ring-2 ring-offset-4 ring-gray-300 z-50 relative">
                  explorer nos biens
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="my-20">
      <p class="text-5xl max-w-4xl leading-[64px] text-center mx-auto">
        découvrez une large sélection de <span class="font-bold">biens</span> <span class="font-bold">immobiliers</span>
        en location, adaptés à vos besoins et à votre style de vie.
      </p>
    </section>

    <section class="h-screen relative overflow-hidden flex flex-col items-center justify-between">
      <div
        class="h-screen bg-[url('/property-2.png')] bg-no-repeat bg-cover bg-center absolute top-0 left-0 w-full blur">
      </div>
      <div
        class="max-h-[calc(100vh-180px)] h-full rounded-[20px] border-8 border-white bg-white relative mt-[90px] flex flex-col overflow-hidden w-full px-0 container">
        <div class="bg-white p-6 text-3xl">
          <h1><span class="mr-3 font-tertiary">01</span> appartement - suite</h1>
        </div>
        <div
          class="h-full bg-[url('/property-2.png')] bg-no-repeat bg-cover rounded-[20px] flex flex-col justify-end p-10 relative overflow-hidden">
          <div class="overflow-hidden">
            <div
              class="relative max-w-lg text-2xl p-6 rounded-[10px] overflow-hidden text-white border border-white glass">
              <!--              <div class="bg-black/30 blur-[100px] absolute top-0 left-0 w-full h-full"></div>-->
              <h1 class="relative">
                expérimentez cette luxueuse suite au confort moderne et raffiné
              </h1>
            </div>
            <Button
              class="text-3xl bg-white text-black rounded-[10px] hover:text-white h-20 px-20 font-bold ml-auto flex">
              détails de la suite
            </Button>
          </div>

        </div>
      </div>
    </section>
    <Footer class="bg-gradient-to-r from-black to-[#333] !mt-0" />
  </div>
</template>
<script setup>
import { requireInvestorSession } from '@/lib/authGate.ts'
import { onMounted } from 'vue'
import Logo from '@/components/icons/Logo.vue'
import Footer from "~/components/homepage/Footer.vue";

// onMounted(async () => {
//   const ok = await requireInvestorSession()
//   if (ok) loading.value = false
// })
</script>
<style>
.cornor-btn::before {
  position: absolute;
  content: "";
  top: -52px;
  right: 0px;
  background: transparent;
  width: 50px;
  height: 52px;
  border-bottom-right-radius: 20px;
  box-shadow: 8px 8px 0 8px white;
}

.cornor-btn::after {
  position: absolute;
  content: "";
  bottom: 0;
  left: -50px;
  background: transparent;
  width: 50px;
  height: 52px;
  border-bottom-right-radius: 20px;
  box-shadow: 8px 8px 0 8px white;
}

.glass {
  position: relative;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(2px) saturate(180%);
  border: 0.0625rem solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.2), inset 0 4px 20px rgba(255, 255, 255, 0.3);
}

.glass::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(1px);
  box-shadow: inset -10px -8px 0px -11px rgba(255, 255, 255, 1),
    inset 0px -9px 0px -8px rgba(255, 255, 255, 1);
  opacity: 0.6;
  z-index: -1;
  filter: blur(1px) drop-shadow(10px 4px 6px black) brightness(115%);
  pointer-events: none;
}
</style>