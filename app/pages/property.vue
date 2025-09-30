<template>
  <div class="bg-white text-black min-h-screen p-8 pt-0">

    <header class="flex items-center justify-between container py-8 border-b border-black">

      <Logo/>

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
        <div class="border border-white bg-white/10 rounded-[30px] p-10 px-20 relative overflow-hidden mb-20">
          <div class="absolute bg-black/20 blur-3xl h-full w-full left-0 top-0"></div>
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
  </div>
</template>
<script setup>
import Logo from '@/components/icons/Logo.vue'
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
</style>