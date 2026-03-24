<template>
  <div class="w-full bg-white relative overflow-hidden">
    <BackgroundPattern />

    <!--
      Unique section — même animation scroll-stack (pin + scrub GSAP)
      sur mobile ET desktop. Le layout interne de chaque carte s'adapte
      via les classes responsive.
    -->
    <section
      ref="section"
      class="font-secondary h-screen flex flex-col items-center justify-center relative z-10"
    >
      <div class="w-full flex-1 relative h-full flex items-center justify-center">
        <ScrollStack
          ref="scrollStackRef"
          :controlled="true"
          :item-distance="300"
          :item-scale="0.05"
          :item-stack-distance="40"
          :rotation-amount="0"
        >
          <ScrollStackItem
            v-for="(card, index) in cards"
            :key="index"
            :item-class-name="`
              card-item
              ${index % 2 !== 0 ? 'card-item--dark' : 'card-item--light'}
            `"
          >
            <!--
              LAYOUT MOBILE  : portrait — logo/number en haut, texte en bas
              LAYOUT DESKTOP : paysage  — texte à gauche/droite, logo côté opposé
            -->

            <!-- ══ MOBILE portrait content (hidden on md+) ══ -->
            <div class="flex flex-col h-full md:hidden">
              <!-- Header: number + logo -->
              <div class="flex items-start justify-between p-7 pb-0">

                <template v-if="index % 2 === 0">
                  <!-- Even: number left · filled logo right -->
                  <span class="card-num" :style="{ color: 'rgba(0,0,0,0.18)' }">0{{ index + 1 }}</span>
                  <div class="card-logo">
                    <svg viewBox="0 0 325 325" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
                      <g :clip-path="`url(#mcm_e_${index})`">
                        <path d="M276.624 0H48.0486C21.5121 0 0 21.5121 0 48.0486V276.624C0 303.16 21.5121 324.672 48.0486 324.672H276.624C303.16 324.672 324.672 303.16 324.672 276.624V48.0486C324.672 21.5121 303.16 0 276.624 0Z" :fill="`url(#mpm_e_${index})`" />
                        <path d="M145.287 231.052L82.6388 158.704L144.032 92.3652H115.932L60.1162 153.098V92.3652H38.207V232.305H60.1162V165.759L116.978 231.052H145.287Z" fill="white" />
                        <path d="M286.462 231.629L231.938 93.3496H211.002L155.691 231.629H180.182L222.295 123.99L261.969 231.629H286.462Z" fill="white" />
                      </g>
                      <defs>
                        <linearGradient :id="`mpm_e_${index}`" x1="162.336" y1="324.672" x2="162.336" y2="0" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#333333" /><stop offset="1" />
                        </linearGradient>
                        <clipPath :id="`mcm_e_${index}`"><rect width="324.672" height="324.672" fill="white" /></clipPath>
                      </defs>
                    </svg>
                  </div>
                </template>

                <template v-else>
                  <!-- Odd: outline logo left · number right -->
                  <div class="card-logo">
                    <svg viewBox="0 0 325 325" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
                      <path d="M48.0479 2H276.622C302.054 2.00015 322.67 22.6164 322.67 48.0479V276.622C322.67 302.054 302.054 322.67 276.622 322.67H48.0479C22.6164 322.67 2.00015 302.054 2 276.622V48.0479C2.00021 22.6164 22.6164 2.00021 48.0479 2Z" stroke="white" stroke-width="4" />
                      <path d="M144.845 233.514L79.8368 158.44L143.543 89.5996H114.383L56.4627 152.623V89.5996H33.7305V234.816H56.4627V165.762L115.47 233.514H144.845Z" fill="white" />
                      <path d="M291.337 234.112L234.757 90.6211H213.032L155.637 234.112H181.053L224.752 122.417L265.922 234.112H291.337Z" fill="white" />
                    </svg>
                  </div>
                  <span class="card-num" :style="{ color: 'rgba(255,255,255,0.32)' }">0{{ index + 1 }}</span>
                </template>

              </div>

              <!-- Body: text -->
              <div class="mt-auto px-7 pb-9 pt-8" :class="index % 2 !== 0 ? 'text-center' : 'text-left'">
                <p class="card-text" :class="index % 2 !== 0 ? 'text-white' : 'text-black'">
                  <span class="font-bold">mieux</span> {{ card }}
                </p>
              </div>
            </div>

            <!-- ══ DESKTOP landscape content (hidden below md) ══ -->
            <div
              class="hidden md:flex w-full h-full p-12 items-center justify-between"
              :class="index % 2 !== 0 ? 'flex-row-reverse' : 'flex-row'"
            >
              <!-- Text side -->
              <div
                class="flex flex-col justify-center gap-1 h-full w-2/3"
                :class="index % 2 !== 0 ? 'items-end text-right' : 'items-start text-left'"
              >
                <h2
                  class="font-tertiary text-[85px] leading-none"
                  :class="index % 2 !== 0 ? 'text-white/50' : 'text-black/20'"
                >
                  0{{ index + 1 }}
                </h2>
                <h2
                  class="leading-tight text-[40px] max-w-[430px]"
                  :class="index % 2 !== 0 ? 'text-white' : 'text-black'"
                >
                  <span class="font-bold">mieux</span> {{ card }}
                </h2>
              </div>

              <!-- Logo side -->
              <div class="w-[220px] h-[220px] items-center justify-center flex-shrink-0 flex">
                <svg v-if="index % 2 === 0" viewBox="0 0 325 325" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
                  <g :clip-path="`url(#clip_${index})`">
                    <path d="M276.624 0H48.0486C21.5121 0 0 21.5121 0 48.0486V276.624C0 303.16 21.5121 324.672 48.0486 324.672H276.624C303.16 324.672 324.672 303.16 324.672 276.624V48.0486C324.672 21.5121 303.16 0 276.624 0Z" :fill="`url(#paint_${index})`" />
                    <path d="M145.287 231.052L82.6388 158.704L144.032 92.3652H115.932L60.1162 153.098V92.3652H38.207V232.305H60.1162V165.759L116.978 231.052H145.287Z" fill="white" />
                    <path d="M286.462 231.629L231.938 93.3496H211.002L155.691 231.629H180.182L222.295 123.99L261.969 231.629H286.462Z" fill="white" />
                  </g>
                  <defs>
                    <linearGradient :id="`paint_${index}`" x1="162.336" y1="324.672" x2="162.336" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stop-color="#333333" /><stop offset="1" />
                    </linearGradient>
                    <clipPath :id="`clip_${index}`"><rect width="324.672" height="324.672" fill="white" /></clipPath>
                  </defs>
                </svg>
                <svg v-else viewBox="0 0 325 325" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
                  <path d="M48.0479 2H276.622C302.054 2.00015 322.67 22.6164 322.67 48.0479V276.622C322.67 302.054 302.054 322.67 276.622 322.67H48.0479C22.6164 322.67 2.00015 302.054 2 276.622V48.0479C2.00021 22.6164 22.6164 2.00021 48.0479 2Z" stroke="white" stroke-width="4" />
                  <path d="M144.845 233.514L79.8368 158.44L143.543 89.5996H114.383L56.4627 152.623V89.5996H33.7305V234.816H56.4627V165.762L115.47 233.514H144.845Z" fill="white" />
                  <path d="M291.337 234.112L234.757 90.6211H213.032L155.637 234.112H181.053L224.752 122.417L265.922 234.112H291.337Z" fill="white" />
                </svg>
              </div>
            </div>

          </ScrollStackItem>
        </ScrollStack>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollStack, { ScrollStackItem } from "~/components/ScrollStack/ScrollStack.vue";
import { useWindowSize } from '@vueuse/core';
import BackgroundPattern from "~/components/homepage/BackgroundPattern.vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const scrollStackRef = ref(null);
const { width } = useWindowSize();

const cards = ref([
  "qu'un système opaque, long, et coûteux.",
  "qu'une commission calculée sur votre succès.",
  "qu'une simple vitrine digitale sans sélection.",
]);

onMounted(() => {
  const totalDistance = 1500;

  gsap.timeline({
    scrollTrigger: {
      pinnedContainer: section.value,
      trigger: section.value,
      start: "top top",
      end: "+=" + totalDistance,
      scrub: true,
      pin: true,
      onUpdate: (self) => {
        if (scrollStackRef.value) {
          scrollStackRef.value.handleScroll(self.progress * totalDistance);
        }
      },
    },
  });
});
</script>

<style scoped>
/* ════════════════════════════
   SHARED CARD STYLES
════════════════════════════ */

/* Override ScrollStackItem base height per breakpoint */
:deep(.card-item) {
  /* Mobile: tall portrait card */
  min-height: 380px !important;
  height: 380px !important;
  box-shadow: 0 6px 40px rgba(0, 0, 0, 0.14);
}

@media (min-width: 768px) {
  :deep(.card-item) {
    /* Desktop: wide landscape card */
    min-height: 400px !important;
    height: 400px !important;
  }
}

:deep(.card-item--light) {
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08) !important;
}

:deep(.card-item--dark) {
  background: linear-gradient(150deg, #1c1c1c 0%, #0a0a0a 100%);
  border: 1px solid rgba(255, 255, 255, 0.07) !important;
}

/* KA logo */
.card-logo {
  width: 88px;
  height: 88px;
  flex-shrink: 0;
}

/* Index number */
.card-num {
  font-family: var(--font-tertiary, 'Georgia', serif);
  font-size: 3.75rem;
  line-height: 1;
  letter-spacing: -0.02em;
}

/* Body text */
.card-text {
  font-size: 1.85rem;
  line-height: 1.3;
}
</style>