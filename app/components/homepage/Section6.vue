<template>
  <section class="container mt-40 py-20 bg-white text-black font-secondary">
    <Badge class="rounded-full mx-auto flex">
      <BankIcon class="!w-4 !h-4"/>
      vous êtes investisseur ?
    </Badge>
    <div class="flex max-w-4xl mx-auto mt-20">
      <h1 class="text-[90px] mx-auto leading-[80px]">
        Accédez à l’immobilier <span class="font-bold">autrement.</span>
      </h1>
      <div class="flex justify-between flex-col">
        <h5 class="text-lg">
          Chez KΛLIVΛ, nous supprimons les barrières inutiles entre vous et les opportunités réelles.
        </h5>

        <NuxtLink to="/signup">
          <Button
              variant="outline"
              class=" rounded-full h-16  px-10 bg-gradient-to-b from-black to-[#333] mt-15 text-3xl mx-auto flex"
          >
            rejoindre KΛLIVΛ
          </Button>
        </NuxtLink>
      </div>
    </div>


    <div
        class="mt-[140px] rounded-3xl bg-[url('/homepage/section3-bg.png')] bg-cover bg-no-repeat py-20 px-20">
      <h5 class="text-center text-white text-[60px] font-bold">
        Pourquoi rejoindre KΛLIVΛ ?
      </h5>
      <div class="grid grid-cols-3 rounded-3xl text-white mt-20 rounded-2xl border-8 border-white">
        <div class="p-14 border-r-8 border-white">
          <div class="size-20 bg-white rounded-2xl flex items-center justify-center">
            <Shape1/>
          </div>
          <h3 class="text-4xl font-bold mt-6">des biens hors marché</h3>
          <p class="mt-4 text-lg">
            Découvrez des biens qui ne sont pas publiés sur les plateformes usuelles.
          </p>
        </div>
        <div class="p-14 border-r-8 border-white">
          <div class="size-20 bg-white rounded-2xl flex items-center justify-center">
            <Shape2/>
          </div>
          <h3 class="text-4xl font-bold mt-6">aucun intermédiaire</h3>
          <p class="mt-4 text-lg">
            Vous traitez directement avec le propriétaire. Sans frais d’agence ni pourcentage prélevé sur votre
            acquisition. Votre inscription forfaitaire de CHF 2’500 TTC par année vous donne un libre accès à tous les
            biens de la plateforme KΛLIVΛ.
          </p>
        </div>
        <div class="p-14">
          <div class="size-20 bg-white rounded-2xl flex items-center justify-center">
            <Shape3/>
          </div>
          <h3 class="text-4xl font-bold mt-6">gain de temps et efficacité</h3>
          <p class="mt-4 text-lg">
            Chaque annonce est vérifiée. Minutieusement préparée, vous ne perdrez plus de temps sur des biens non
            adaptés ou déjà vendus.

          </p>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import BankIcon from "~/components/icons/BankIcon.vue";
import Shape1 from "~/components/icons/Shape1.vue";
import Shape2 from "~/components/icons/Shape2.vue";
import Shape3 from "~/components/icons/Shape3.vue";
</script>
