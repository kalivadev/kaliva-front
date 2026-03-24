<script setup>
import { onMounted, onUnmounted, ref, computed } from 'vue';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { useTransitionComposable } from '~/composables/transition-composable.js';
import { Toaster } from "@/components/ui/sonner";
import gsap from 'gsap';
import Lenis from 'lenis';
import "vue-sonner/style.css";
import CursorKaliva from "~/components/CursorKaliva.vue";
import Cursor from "~/components/common/Cursor.vue";
import StaggeredMenu from "~/components/StaggeredMenu/StaggeredMenu.vue";
import { useBreakpoints, breakpointsTailwind } from "@vueuse/core"


const breakpoints = useBreakpoints(breakpointsTailwind)
const isMobileOrTablet = breakpoints.smaller("lg") // < lg = mobile + tablet

const route = useRoute();
const title = computed(() =>
    route.meta.title ? `${route.meta.title} | Kaliva` : "Kaliva"
);

// Navigation menu - only on homepage
const staggeredMenuRef = ref(null)
const isHomepage = computed(() => route.path === '/')
const menuItems = [
  { label: 'notre ADN', ariaLabel: 'notre ADN', link: '#about' },
  { label: 'investisseurs', ariaLabel: 'investisseurs', link: '#investors' },
  { label: 'propriétaires', ariaLabel: 'propriétaires', link: '#owners' },
  { label: 'contact', ariaLabel: 'contact', link: '#contact' }
]

if (process.client) {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
}

const {toggleTransitionComplete} = useTransitionComposable();

onMounted(() => {
  if (!process.client) return;
  const lenis = new Lenis({lerp: 0.2, allowNestedScroll: true});
  lenis.on('scroll', ScrollTrigger.update);

  // Use Lenis's own rAF loop instead of GSAP ticker
  // This avoids forcing GSAP to tick at 60fps even when idle
  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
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
      <!-- Cursor removed: CursorKaliva already handles custom cursor -->
      <CursorKaliva v-if="!isMobileOrTablet"/>

      <!-- Global Nav: StaggeredMenu (only on homepage, outside NuxtPage to avoid GSAP interference) -->
      <template v-if="isHomepage">
        <div class="fixed inset-0 z-50 pointer-events-none overflow-hidden">
          <StaggeredMenu
            ref="staggeredMenuRef"
            position="right"
            :items="menuItems"
            :display-item-numbering="true"
            menu-button-color="#000"
            open-menu-button-color="#000"
            :change-menu-color-on-open="true"
            :colors="['#333333', '#333333']"
            accent-color="#333333"
          />
        </div>

        <!-- Hamburger button: fixed, outside NuxtPage, immune to page animations -->
        <button
          :aria-label="staggeredMenuRef?.open ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="staggeredMenuRef?.toggleMenu()"
          type="button"
          style="
            position: fixed;
            top: 16px;
            right: 16px;
            z-index: 99999;
            width: 44px;
            height: 44px;
            border-radius: 50%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 6px;
            cursor: pointer;
            border: none;
            box-shadow: 0 2px 12px rgba(0,0,0,0.25);
            transition: background 0.3s;
          "
          :style="{ background: staggeredMenuRef?.open ? '#111' : '#ffffff' }"
        >
          <span :style="{
            display: 'block', width: '20px', height: '2px', borderRadius: '2px',
            background: staggeredMenuRef?.open ? '#fff' : '#111',
            transition: 'transform 0.3s, background 0.3s',
            transform: staggeredMenuRef?.open ? 'rotate(45deg) translateY(8px)' : 'none',
          }"/>
          <span :style="{
            display: 'block', width: '20px', height: '2px', borderRadius: '2px',
            background: staggeredMenuRef?.open ? '#fff' : '#111',
            transition: 'opacity 0.3s, background 0.3s',
            opacity: staggeredMenuRef?.open ? 0 : 1,
          }"/>
          <span :style="{
            display: 'block', width: '20px', height: '2px', borderRadius: '2px',
            background: staggeredMenuRef?.open ? '#fff' : '#111',
            transition: 'transform 0.3s, background 0.3s',
            transform: staggeredMenuRef?.open ? 'rotate(-45deg) translateY(-8px)' : 'none',
          }"/>
        </button>
      </template>
    </div>
  </div>
  </Body>
  </Html>
</template>

<style>
html, body {
  overflow-x: hidden;
  width: 100%;
}
body {
  font-family: Quicksand, sans-serif;
}
</style>
