<template>
  <section class="container py-20 font-secondary">
    <Badge class="rounded-full mx-auto flex">
      <InfoIcon class="w-[18px] h-[18px]"/>
      propos de KΛLIVΛ
    </Badge>
    <h1 class="text-[42px] max-w-lg text-center mx-auto leading-[48px] font-bold mt-12">
      Un réseau exclusif pour investisseurs qualifiés
    </h1>

    <p class="max-w-2xl mx-auto text-center mt-6 text-lg">
      Notre plateforme propose un réseau réservé aux membres qualifiés, avec un processus clair et rapide : chaque
      annonce est validée, chaque investisseur est filtré, chaque transaction est directe.</p>

    <div class="grid grid-cols-3 gap-15 mt-20">
      <div class="text-center border-8 border-muted-foreground/20 rounded-2xl p-6">
        <div
            class="bg-gradient-to-b from-black to-[#333] size-10 flex items-center justify-center rounded-[14px] mx-auto">
          <DoubleTick/>
        </div>
        <h1 class="text-xl font-bold mt-4">Annonces Validées</h1>
        <p class="mt-3">
          Chaque opportunité d'investissement est rigoureusement vérifiée par notre équipe d'experts avant publication.
        </p>
        <h1 class="mt-6 font-sm font-bold">
          100% Vérifiées
        </h1>
      </div>

      <div class="text-center border-8 border-muted-foreground/20 rounded-2xl p-6">
        <div
            class="bg-gradient-to-b from-black to-[#333] size-10 flex items-center justify-center rounded-[14px] mx-auto">
          <UserSheild/>
        </div>
        <h1 class="text-xl font-bold mt-4">Investisseurs Filtrés</h1>
        <p class="mt-3">
          Accès exclusif aux investisseurs qualifiés et vérifiés, garantissant des interactions de haute qualité.
        </p>
        <h1 class="mt-6 font-sm font-bold">
          Réseau Qualifié
        </h1>
      </div>

      <div class="text-center border-8 border-muted-foreground/20 rounded-2xl p-6">
        <div
            class="bg-gradient-to-b from-black to-[#333] size-10 flex items-center justify-center rounded-[14px] mx-auto">
          <HandshakeIcon/>
        </div>
        <h1 class="text-xl font-bold mt-4">Transactions Directes</h1>
        <p class="mt-3">
          Processus simplifié et transparent pour des transactions rapides et sécurisées entre parties.
        </p>
        <h1 class="mt-6 font-sm font-bold">
          Contact Direct
        </h1>
      </div>
    </div>
    <div class="grid grid-cols-3 border-y-8 text-center border-muted-foreground/20 mt-10 py-10">
      <div>
        <h3 class="font-bold text-3xl">98%</h3>
        <h3 class="text-sm text-secondary-foreground mt-1">Taux de validation</h3>
      </div>
      <div>
        <h3 class="font-bold text-3xl">24h</h3>
        <h3 class="text-sm text-secondary-foreground mt-1">Délai moyen</h3>
      </div>
      <div>
        <h3 class="font-bold text-3xl">100%</h3>
        <h3 class="text-sm text-secondary-foreground mt-1">Transactions sécurisées</h3>
      </div>
    </div>


    <div class="grid grid-cols-2 gap-10 mt-20">
      <div>
        <section class="border-8 border-muted-foreground/20 rounded-2xl p-10">
          <div class="flex items-center gap-10 border-b pb-10 mb-10">
            <div>
              <div
                  class="bg-gradient-to-b from-black to-[#333] size-[88px] flex items-center justify-center rounded-[14px] mx-auto">
                <BullsEye/>
              </div>
            </div>
            <h1 class="text-5xl font-bold">notre <br> mission</h1>
          </div>
          <p class="text-2xl">Redonner aux propriétaires le contrôle total de leur vente, et offrir aux investisseurs un
            accès confidentiel
            à des biens sélectionnés, hors marché.</p>
        </section>
        <section class="border-8 border-muted-foreground/20 rounded-2xl p-10 mt-10">
          <div class="flex items-center gap-10 border-b pb-10 mb-10">
            <div>
              <div
                  class="bg-gradient-to-b from-black to-[#333] size-[88px] flex items-center justify-center rounded-[14px] mx-auto">
                <BullsEye/>
              </div>
            </div>
            <h1 class="text-5xl font-bold">nos <br> valeurs</h1>
          </div>
          <p class="text-2xl">Redonner aux propriétaires le contrôle total de leur vente, et offrir aux investisseurs un
            accès confidentiel
            à des biens sélectionnés, hors marché.</p>
        </section>
      </div>
      <section class="border-8 border-muted-foreground/20 rounded-2xl p-10 pt-20">
        <div class="flex items-center gap-10 border-b pb-10 mb-10">
          <div>
            <div
                class="bg-gradient-to-b from-black to-[#333] size-[88px] flex items-center justify-center rounded-[14px] mx-auto">
              <BullsEye/>
            </div>
          </div>
          <h1 class="text-5xl font-bold">nos <br> valeurs</h1>
        </div>
        <p class="text-2xl">
          <span class="font-bold">transparence:</span> <br> Aucune commission superflue, aucun frais imprévu : une
          transparence totale.
        </p>
        <p class="text-2xl mt-15">
          <span class="font-bold">discrétion:</span> <br> Vos informations et transactions sont soigneusement protégées,
        </p>
        <p class="text-2xl mt-15">
          <span class="font-bold">performance:</span> <br> Un processus soigneusement élaboré pour garantir une rapidité
          optimale,
        </p>
      </section>
    </div>

    <NuxtLink to="/signup">
      <Button
          variant="outline"
          class=" rounded-full h-16  px-10 bg-gradient-to-b from-black to-[#333] mt-15 text-3xl mx-auto flex"
      >
        rejoindre KΛLIVΛ
      </Button>
    </NuxtLink>

  </section>
</template>
<script setup lang="ts">
import InfoIcon from "~/components/icons/InfoIcon.vue";
import DoubleTick from "~/components/icons/DoubleTick.vue";
import HandshakeIcon from "~/components/icons/HandshakeIcon.vue";
import UserSheild from "~/components/icons/UserSheild.vue";
import BullsEye from "~/components/icons/BullsEye.vue";

</script>
