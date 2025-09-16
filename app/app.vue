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
  const wrapper = document.querySelector('#wrapper');
  const content = document.querySelector('#content');
  ScrollSmoother.create({
    wrapper: wrapper,
    content: content,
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


</script>

<template>
  <Html>
  <Head>
    <Title>{{ title }}</Title>
    <Meta content="Kaliva app" name="description"/>
  </Head>
  <Body>
  <div id="wrapper">
    <div id="content" class="snap-y snap-mandatory">
      <!--    <NuxtLoadingIndicator/>-->
      <Toaster richColors position="top-right"/>
      <NuxtLayout>
        <NuxtPage/>
      </NuxtLayout>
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
