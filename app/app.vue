<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useTransitionComposable } from '~/composables/transition-composable.js';
import { Toaster } from "@/components/ui/sonner";
import gsap from 'gsap';
import "vue-sonner/style.css";

const route = useRoute();
const router = useRouter();
const nuxtApp = useNuxtApp()
const title = computed(() =>
    route.meta.title ? `${route.meta.title} | Kaliva` : "Kaliva"
);


if (process.client) {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
}

const {toggleTransitionComplete} = useTransitionComposable();


// Initialize the smooth scroll plugin
onBeforeMount(() => {
  ScrollSmoother.create({
    smooth: 2,
    effects: true,
    normalizeScroll: true
  })
})

onMounted(async () => {
  ScrollSmoother.refresh()
  toggleTransitionComplete(true);
})

nuxtApp.hook('page:finish', () => {
  ScrollTrigger.refresh()
  ScrollSmoother.refresh()
})

router.beforeEach(() => {
  ScrollSmoother.refresh()
  for (const i of ScrollTrigger.getAll()) i.kill()
})


// const {progress, isLoading, start, finish, clear} = useLoadingIndicator({
//   duration: 2000,
//   throttle: 200,
//   // This is how progress is calculated by default
//   estimatedProgress: (duration, elapsed) => (2 / Math.PI * 100) * Math.atan(elapsed / duration * 100 / 50)
// })

</script>

<template>
  <Html>
  <Head>
    <Title>{{ title }}</Title>
    <Meta content="Kaliva app" name="description"/>
  </Head>
  <Body>
  <NuxtLoadingIndicator/>
  <Toaster richColors position="top-right"/>
  <NuxtLayout>
    <NuxtPage/>
  </NuxtLayout>
  </Body>
  </Html>
</template>

<style>
body {
  font-family: Manrope, sans-serif;
}
</style>
