<template>
  <section class="container mt-40 py-20 font-secondary">
    <Badge class="rounded-full mx-auto flex">
      <HandGive class="!w-4 !h-4"/>
      vous êtes propriétaire ?
    </Badge>
    <h1 class="text-[80px] mx-auto leading-[80px] text-center max-w-7xl mt-20">
      Vendre un bien immobilier ne <span class="font-bold">devrait pas être</span> complexe, long ou coûteux.
    </h1>
    <p class="mt-8 text-4xl text-center">
      chez KΛLIVΛ, nous vous redonnons le contrôle.
    </p>

    <section class="mt-40 grid grid-cols-3 items-center gap-8 max-w-7xl mx-auto">
      <div class="flex flex-col justify-between h-full gap-1">
        <div class="border text-center rounded-[24px] px-6   py-4">
          <TickIcon stroke-width="3px" size="30px" class="mx-auto"/>
          <h1 class="text-2xl font-bold">zéro commission</h1>
          <p class="mt-5">vous payez un forfait fixe chaque mois. Ce que vous vendez reste à vous, sans aucune
            restriction.</p>
        </div>
        <div class="border text-center rounded-[24px] px-6   py-4">
          <TickIcon stroke-width="3px" size="30px" class="mx-auto"/>
          <h1 class="text-2xl font-bold">accès direct aux investisseurs</h1>
          <p class="mt-5">votre bien est présenté à un réseau privé d’investisseurs qualifiés, sans vitrine publique
            inutile.
          </p>
        </div>
      </div>
      <div>
        <img src="/homepage/ka.png" alt="ka" class="w-full">
      </div>
      <div class="flex flex-col justify-between h-full gap-1">
        <div class="border text-center rounded-[24px] px-6   py-4">
          <TickIcon stroke-width="3px" size="30px" class="mx-auto"/>
          <h1 class="text-2xl font-bold">discrétion & efficacité</h1>
          <p class="mt-5">chaque annonce est diffusée en toute confidentialité. Vous recevez des offres fermes
            d’acheteurs sérieux en un délai limité.
          </p>
        </div>
        <div class="border text-center rounded-[24px] px-6   py-4">
          <TickIcon stroke-width="3px" size="30px" class="mx-auto"/>
          <h1 class="text-2xl font-bold">prix de réserve</h1>
          <p class="mt-5">un prix de réserve est fixé entre vous et KΛLIVΛ. Si atteint, la vente se réalise. Sinon, vous
            décidez d’accepter ou non.</p>
        </div>
      </div>
    </section>
  </section>
</template>
<script setup lang="ts">
import HandGive from "~/components/icons/HandGive.vue";
import {Check as TickIcon} from "lucide-vue-next";
</script>
