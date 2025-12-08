<template>
  <div
    ref="rootRef"
    class="relative w-full min-h-screen bg-black text-white antialiased selection:bg-white selection:text-black"
  >
    <NoiseOverlay />
    <!-- <CustomCursor /> -->

    <main class="w-full">
      <!-- HERO SECTION -->
      <section
        ref="heroContainerRef"
        class="relative min-h-screen w-full flex flex-col items-center justify-center bg-black text-white px-6 md:px-12 overflow-hidden"
      >
        <div class="max-w-7xl mx-auto text-center z-10 flex flex-col gap-8 md:gap-12">
          <h1 class="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tight">
            <span
              v-for="(word, wi) in splitText(title)"
              :key="wi"
              class="inline-block whitespace-nowrap mr-[0.25em] overflow-hidden align-top"
            >
              <span
                v-for="(char, ci) in word.chars"
                :key="ci"
                class="hero-char inline-block leading-[1.1] will-change-transform"
              >
                {{ char }}
              </span>
            </span>
          </h1>

          <div class="overflow-hidden">
            <h2 class="text-sm md:text-xl lg:text-2xl font-medium tracking-widest text-gray-400">
              <span
                v-for="(word, wi) in splitText(subtitle)"
                :key="wi"
                class="inline-block whitespace-nowrap mr-[0.25em] overflow-hidden align-top"
              >
                <span
                  v-for="(char, ci) in word.chars"
                  :key="ci"
                  class="hero-sub-char inline-block leading-[1.1] will-change-transform"
                >
                  {{ char }}
                </span>
              </span>
            </h2>
          </div>
        </div>

        <!-- <div
          class="s10-scroll-indicator absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 mix-blend-difference"
        >
          <span class="text-[10px] md:text-xs tracking-[0.3em]">scroll</span>
          <ArrowDown class="animate-bounce" :size="20" />
        </div> -->
      </section>

      <!-- MANIFESTO SECTION -->
      <section ref="manifestoSectionRef" class="bg-[#111] text-white relative z-40">
        <div ref="manifestoTriggerRef" class="h-screen w-[400%] flex flex-nowrap overflow-hidden">
          <div
            v-for="(item, i) in manifestoItems"
            :key="i"
            class="s10-manifesto-slide w-screen h-screen flex flex-col justify-center items-center p-6 md:p-12 border-r border-white/10 bg-[#111]"
          >
            <span
              class="text-[15vw] md:text-[20vw] font-bold leading-none opacity-10 absolute bottom-0 left-0 select-none pointer-events-none"
            >
              0{{ i + 1 }}
            </span>

            <div class="max-w-5xl text-center mb-8 md:mb-12 z-10 mix-blend-difference">
              <h2 class="s10-manifesto-title text-3xl md:text-5xl lg:text-7xl font-bold leading-tight overflow-hidden">
                <span
                  v-for="(word, wi) in splitText(item.title)"
                  :key="wi"
                  class="inline-block whitespace-nowrap mr-[0.25em] overflow-hidden align-top"
                >
                  <span
                    v-for="(char, ci) in word.chars"
                    :key="ci"
                    class="s10-manifesto-char inline-block leading-[1.1] will-change-transform"
                  >
                    {{ char }}
                  </span>
                </span>
              </h2>
            </div>

            <p
              class="text-lg md:text-2xl lg:text-3xl max-w-3xl text-center leading-relaxed text-gray-400 z-10 font-light"
            >
              {{ item.desc }}
            </p>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-vue-next';
import NoiseOverlay from './NoiseOverlay.vue';
import CustomCursor from './CustomCursor.vue';

gsap.registerPlugin(ScrollTrigger);

// --- HELPER UTILS ---
const splitText = (text: string) => {
  return text.split(' ').map((word) => ({
    text: word,
    chars: word.split(''),
  }));
};

// --- HERO DATA ---
const title = "vendre un bien immobilier ne devrait pas être complexe, long ou coûteux.";
const subtitle = "chez kaliva, nous vous redonnons le contrôle.";

// --- MANIFESTO DATA ---
const manifestoItems = [
  {
    title: "zéro commission",
    desc: "vous payez un forfait fixe chaque mois. ce que vous vendez reste à vous, sans aucune restriction.",
  },
  {
    title: "accès direct aux investisseurs",
    desc: "votre bien est présenté à un réseau privé d'investisseurs qualifiés, sans vitrine publique inutile.",
  },
  {
    title: "discrétion & efficacité",
    desc: "chaque annonce est diffusée en toute confidentialité. vous recevez des offres fermes d'acheteurs sérieux en un délai limité.",
  },
  {
    title: "prix de réserve",
    desc: "un prix de réserve est fixé entre vous et kaliva. si atteint, la vente se réalise. sinon, vous décidez d'accepter ou non.",
  },
];

// --- REFS ---
const rootRef = ref<HTMLElement | null>(null);
const heroContainerRef = ref<HTMLElement | null>(null);
const manifestoSectionRef = ref<HTMLElement | null>(null);
const manifestoTriggerRef = ref<HTMLElement | null>(null);

let ctx: gsap.Context | null = null;

const rafRefresh = () => {
  requestAnimationFrame(() => requestAnimationFrame(() => ScrollTrigger.refresh()));
};

onMounted(async () => {
  if (typeof history !== 'undefined') {
    history.scrollRestoration = 'manual';
  }

  await nextTick();
  if (!rootRef.value) return;

  // ✅ Scope strict -> aucune collision avec Section11 (ou autre)
  ctx = gsap.context(() => {
    const q = gsap.utils.selector(rootRef.value!);

    gsap.from(q('.hero-char'), {
      yPercent: 130,
      stagger: 0.015,
      duration: 1.2,
      ease: 'power4.out',
      delay: 0.2,
    });

    gsap.from(q('.hero-sub-char'), {
      yPercent: 130,
      stagger: 0.01,
      duration: 1,
      ease: 'power4.out',
      delay: 0.8,
    });

    gsap.from(q('.s10-scroll-indicator'), {
      opacity: 0,
      y: 20,
      duration: 1,
      delay: 1.5,
      ease: 'power2.out',
    });

    const slides = Array.from(q('.s10-manifesto-slide')) as HTMLElement[];

    if (manifestoTriggerRef.value && slides.length) {
      const snapValue = slides.length > 1 ? 1 / (slides.length - 1) : 1;

      const scrollTween = gsap.to(slides, {
        xPercent: -100 * (slides.length - 1),
        ease: 'none',
        scrollTrigger: {
          id: 'section10-manifesto',
          trigger: manifestoTriggerRef.value,
          start: 'top top',
          pin: true,
          pinSpacing: true,
          scrub: 1,
          snap: snapValue,
          end: () => '+=' + (manifestoTriggerRef.value?.offsetWidth || 0),
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      slides.forEach((slide) => {
        const chars = slide.querySelectorAll('.s10-manifesto-title .s10-manifesto-char');

        gsap.from(chars, {
          yPercent: 130,
          stagger: 0.03,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            id: 'section10-manifesto-titles',
            trigger: slide,
            containerAnimation: scrollTween,
            start: 'left 60%',
            toggleActions: 'play reverse play reverse',
          },
        });
      });
    }
  }, rootRef.value);

  rafRefresh();
});

onUnmounted(() => {
  ctx?.revert();
  ctx = null;
});
</script>
