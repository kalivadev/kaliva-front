<template>
  <section class="md:mt-40 mt-10 pt-10 md:pt-20 font-secondary text-white border-t border-white/15">
    <div class="md:container px-4 md:px-0 md:py-[112px]">
      <div class="md:grid grid-cols-3 space-y-10 md:space-y-0">
        <h1 class="text-lg max-w-lg">Kaliva a été créé pour une raison simple : rendre l'immobilier plus juste, rapide
          et transparent. Nous
          connectons directement les propriétaires et les investisseurs, en supprimant les intermédiaires et les
          commissions inutiles.</h1>
        <div class="mx-auto">
          <h1 class="font-bold text-lg">navigation</h1>
          <div class="mt-8 ">
            <ul class="mt-4 space-y-2">
              <li>
                <NuxtLink to="/" class="hover:underline">Accueil</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/about" class="hover:underline">À propos</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/#" class="hover:underline">investisseurs</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/#" class="hover:underline">Propriétaires</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/#" class="hover:underline">Contact</NuxtLink>
              </li>
            </ul>
          </div>
        </div>
        <div class="mx-auto">
          <h1 class="font-bold text-lg">Contact</h1>
          <div class="mt-8">
            <h5>+xx xxxx xxxxx</h5>
            <h5>hello@kaliva.com</h5>
          </div>
          <div class="mt-8">
            <h5 class="text-lg">Suivez nous</h5>
            <div class="flex items-center gap-4 mt-2">
              <InstagramIcon/>
              <XIcon/>
              <YoutubeIcon/>
            </div>
          </div>
        </div>
      </div>
    </div>
    <FooterText class="w-full h-auto px-6 mt-10 md:mt-0"/>
  </section>
</template>

<script setup lang="ts">
import InstagramIcon from "~/components/icons/InstagramIcon.vue";
import XIcon from "~/components/icons/XIcon.vue";
import YoutubeIcon from "~/components/icons/YoutubeIcon.vue";
import FooterText from "~/components/icons/FooterText.vue";
</script>
