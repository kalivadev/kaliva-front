<template>
  <div
    ref="rootRef"
    class="relative w-full min-h-screen bg-black text-white antialiased selection:bg-white selection:text-black"
  >
    <NoiseOverlay />
    <!-- <CustomCursor /> -->

    <main class="w-full">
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
              <h2 class="s10-manifesto-title text-5xl md:text-7xl lg:text-8xl font-bold leading-tight overflow-hidden">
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
              v-html="item.desc"
            >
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

if (process.client) gsap.registerPlugin(ScrollTrigger);

// --- HELPER UTILS ---
const splitText = (text: string) => {
  return text.split(' ').map((word) => ({
    text: word,
    chars: word.split(''),
  }));
};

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
    title: "discrétion et efficacité",
    desc: "chaque annonce est diffusée en toute confidentialité. vous recevez des offres fermes d'acheteurs sérieux en un délai limité.",
  },
  {
    title: "prix de réserve",
    desc: "un prix de réserve est fixé entre vous et <span class='font-dancuq'>KALIVA</span>. si atteint, la vente se réalise. sinon, vous décidez d'accepter ou non.",
  },
  ];

// --- REFS ---
const rootRef = ref<HTMLElement | null>(null);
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

    const slides = Array.from(q('.s10-manifesto-slide')) as HTMLElement[];

    if (manifestoTriggerRef.value && slides.length) {
      const snapValue = slides.length > 0 ? 1 / slides.length : 1;

      const scrollTween = gsap.fromTo(
        slides,
        {
          xPercent: 100,
        },
        {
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
        }
      );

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
