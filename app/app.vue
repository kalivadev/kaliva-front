<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { useTransitionComposable } from '~/composables/transition-composable.js';
import { Toaster } from "@/components/ui/sonner";
import gsap from 'gsap';
import Lenis from 'lenis';
import "vue-sonner/style.css";
import TargetCursor from "~/components/TargetCursor/TargetCursor.vue";

const route = useRoute();
const title = computed(() =>
    route.meta.title ? `${route.meta.title} | Kaliva` : "Kaliva"
);

if (process.client) {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
}

const {toggleTransitionComplete} = useTransitionComposable();

onBeforeMount(() => {
  const lenis = new Lenis({lerp: 0.2});
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => {
    lenis.raf(time * 500);
  });
  gsap.ticker.lagSmoothing(0);
})

onMounted(async () => {
  toggleTransitionComplete(true);

})


</script>

<template>
  <Html>
  <Head>
    <Title>{{ title }}</Title>
    <Meta content="Kaliva app" name="description"/>
  </Head>
  <Body>
  <div id="wrapper">
    <div id="content">
      <NuxtLoadingIndicator/>
      <Toaster richColors position="top-right"/>
      <NuxtLayout>
        <NuxtPage/>
      </NuxtLayout>

      <TargetCursor :spinDuration="10"/>
    </div>
  </div>
  </Body>
  </Html>
</template>

<style>
body {
  font-family: Manrope, sans-serif;
}
</style>
