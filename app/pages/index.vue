<template>
  <div ref="root" class="bg-foreground text-background min-h-screen">
    <!-- page loader-->
    <div v-if="isPageLoading" class="fixed inset-0 z-[9999] flex items-center justify-center bg-foreground">
      <FullLogo v-show="showLogo" ref="animatedLogo" class="cursor-target" />
    </div>
    <!--page loader ends-->

    <!--HeroSection -->
    <Hero ref="heroRef" :isPageLoading="isPageLoading" />

    <!-- Staggered Menu System -->
    <div class="fixed inset-0 z-50 pointer-events-none">
       <StaggeredMenu
         position="right"
         :items="menuItems"
         :display-item-numbering="true"
         menu-button-color="#000"
         open-menu-button-color="#000"
         :change-menu-color-on-open="true"
         :colors="['#333333', '#333333']"
         accent-color="#333333"
         @menu-open="handleMenuOpen"
         @menu-close="handleMenuClose"
       />
    </div>

    <!-- Scroll Indicator -->
    <ScrollIndicator :is-bottom="isBottom" @scroll-to-top="scrollToTop" />

    <ComponentsWrapper v-if="!isPageLoading" />
  </div>

</template>

<script setup>
import FullLogo from '~/components/icons/FullLogo.vue'
import Hero from '~/components/homepage/Hero.vue'
import StaggeredMenu from '~/components/StaggeredMenu/StaggeredMenu.vue'
import ComponentsWrapper from "~/components/homepage/ComponentsWrapper.vue";
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ref, onMounted, nextTick, watch } from 'vue'
import { useRouter, useState } from '#imports'
import ScrollIndicator from '~/components/common/ScrollIndicator.vue';

gsap.registerPlugin(ScrollTrigger)

const menuItems = [
  { label: 'notre ADN', ariaLabel: 'notre ADN', link: '#about' },
  { label: 'investisseurs', ariaLabel: 'investisseurs', link: '#investors' },
  { label: 'propriétaires', ariaLabel: 'propriétaires', link: '#owners' },
  { label: 'contact', ariaLabel: 'contact', link: '#contact' }
]

const socialItems = [
  { label: 'Twitter', link: '#' },
  { label: 'GitHub', link: '#' },
  { label: 'LinkedIn', link: '#' }
]

const handleMenuOpen = () => console.log('Menu opened')
const handleMenuClose = () => console.log('Menu closed')

const router = useRouter()
const isPageLoading = useState('isPageLoading', () => true)
const animatedLogo = ref(null)
const heroRef = ref(null)
const showLogo = ref(false)
const root = ref(null)
const isBottom = ref(false)

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Setup ScrollTrigger for Section 12 and Global Scroll
const setupScrollTrigger = () => {
  // 1. Monitor Section 12 visibility
  const sec12Trigger = ScrollTrigger.create({
    trigger: '#section12',
    start: 'top bottom', 
    end: 'bottom top',
  })

  // 2. Monitor Global Scroll Direction
  ScrollTrigger.create({
    trigger: 'body',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const isSec12 = sec12Trigger.isActive
      const scrollTop = self.scroll()
      
      // Logic priority:
      // 1. At Section 12 -> Show BackToTop (isBottom = true)
      // 2. At Top (< 100px) -> Show Scroll (isBottom = false)
      // 3. Scroll Up -> Show BackToTop
      // 4. Scroll Down -> Show Scroll
      
      if (isSec12) {
        if (!isBottom.value) isBottom.value = true
      } else if (scrollTop < 100) {
        if (isBottom.value) isBottom.value = false
      } else if (self.direction === -1) {
        if (!isBottom.value) isBottom.value = true
      } else if (self.direction === 1) {
        if (isBottom.value) isBottom.value = false
      }
    }
  })
}

watch(isPageLoading, async (newVal) => {
  if (!newVal) {
    await nextTick()
    // Give a slight delay for DOM to settle
    setTimeout(() => {
        setupScrollTrigger()
    }, 500)
  }
})

// Page Load Animation
onMounted(() => {
  if (isPageLoading.value) {
    startLoadingAnimation()
  } else {
    // If not loading (e.g. returning to page), setup trigger
     nextTick(() => setupScrollTrigger())
  }
})

const startLoadingAnimation = async () => {
  showLogo.value = true
  await nextTick()
  
  // Access headerLogo from the Hero component
  const headerLogoRef = heroRef.value?.headerLogo
  
  if (isPageLoading.value && animatedLogo.value && headerLogoRef) {
    const animatedEl = animatedLogo.value.$el || animatedLogo.value
    const headerEl = headerLogoRef.$el || headerLogoRef
    
    // Bounce In
    gsap.fromTo(
      animatedEl,
      {
        opacity: 0,
        scale: 0,
        translateY: -100,
        transformOrigin: 'center center',
      },
      {
        opacity: 1,
        scale: 1,
        translateY: 0,
        duration: 1,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.to(animatedEl, {
            rotationY: 360,
            duration: 1,
            ease: 'power2.inOut',
            onComplete: () => {
              const fromRect = animatedEl.getBoundingClientRect()
              const toRect = headerEl.getBoundingClientRect()

              // Calculate centers to ensure precise alignment
              const fromCX = fromRect.left + fromRect.width / 2
              const fromCY = fromRect.top + fromRect.height / 2
              const toCX = toRect.left + toRect.width / 2
              const toCY = toRect.top + toRect.height / 2

              const deltaX = toCX - fromCX
              const deltaY = toCY - fromCY

              gsap.to(animatedEl, {
                x: deltaX,
                y: deltaY,
                width: toRect.width,
                height: toRect.height,
                scale: 1, 
                duration: 1,
                ease: 'power2.inOut',
                onComplete: async () => {
                  isPageLoading.value = false
                  await nextTick()
                  // Trigger Hero Animation
                  if (heroRef.value) heroRef.value.animateHeroElements()
                },
              })
            },
          })
        },
      }
    )
  }
}
</script>

<style scoped>
</style>
