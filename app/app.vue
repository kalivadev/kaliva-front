<script setup>
import { Toaster } from "@/components/ui/sonner";
import "vue-sonner/style.css";

const route = useRoute();
const title = computed(() =>
    route.meta.title ? `${route.meta.title} | Kaliva` : "Kaliva"
);
</script>

<template>
  <Html>
  <Head>
    <Title>{{ title }}</Title>
    <Meta content="Kaliva app" name="description"/>
  </Head>
  <Body>
  <NuxtLoadingIndicator/>
  <NuxtRouteAnnouncer/>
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
