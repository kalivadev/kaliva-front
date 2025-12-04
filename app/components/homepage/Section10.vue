<template>
  <div ref="containerRef" class="relative w-full min-h-screen bg-black text-white antialiased selection:bg-white selection:text-black">
    <NoiseOverlay />
    <CustomCursor />
    
    <main class="w-full">
      <!-- HERO SECTION -->
      <section ref="heroRef" class="relative min-h-screen w-full flex flex-col items-center justify-center bg-black text-white px-6 md:px-12 overflow-hidden">
        
        <div class="max-w-7xl mx-auto text-center z-10 flex flex-col gap-8 md:gap-12">
          <h1 class="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tight">
             <span v-for="(word, wi) in titleWords" :key="wi" class="inline-block whitespace-nowrap mr-[0.25em] overflow-hidden align-top">
                <span v-for="(char, ci) in word.chars" :key="ci" class="hero-char inline-block leading-[1.1] will-change-transform">
                  {{ char }}
                </span>
             </span>
          </h1>
          
          <div class="overflow-hidden">
             <h2 class="text-sm md:text-xl lg:text-2xl font-medium tracking-widest text-gray-400">
               <span v-for="(word, wi) in subtitleWords" :key="wi" class="inline-block whitespace-nowrap mr-[0.25em] overflow-hidden align-top">
                  <span v-for="(char, ci) in word.chars" :key="ci" class="hero-sub-char inline-block leading-[1.1] will-change-transform">
                    {{ char }}
                  </span>
               </span>
             </h2>
          </div>
        </div>

        <div class="scroll-indicator absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 mix-blend-difference">
           <span class="text-[10px] md:text-xs tracking-[0.3em]">scroll</span>
           <ArrowDown class="animate-bounce" :size="20" />
        </div>
      </section>

      <!-- MANIFESTO SECTION -->
      <section ref="manifestoRef" class="bg-[#111] text-white relative h-screen w-full overflow-hidden">
        <div ref="trackRef" class="h-full w-[400%] flex flex-nowrap will-change-transform">
          <div v-for="(item, i) in items" :key="i" class="manifesto-slide w-screen h-full flex flex-col justify-center items-center p-6 md:p-12 border-r border-white/10 bg-[#111]">
            <span class="text-[15vw] md:text-[20vw] font-bold leading-none opacity-10 absolute bottom-0 left-0 select-none pointer-events-none">
              0{{ i + 1 }}
            </span>
            
            <!-- Title with word-safe split characters for animation -->
            <div class="max-w-5xl text-center mb-8 md:mb-12 z-10 mix-blend-difference">
              <h2 class="manifesto-title text-3xl md:text-5xl lg:text-7xl font-bold leading-tight overflow-hidden">
                  <span v-for="(word, wi) in splitText(item.title)" :key="wi" class="inline-block whitespace-nowrap mr-[0.25em] overflow-hidden align-top">
                    <span v-for="(char, ci) in word.chars" :key="ci" class="char inline-block leading-[0.85] will-change-transform">
                      {{ char === " " ? "\u00A0" : char }}
                    </span>
                  </span>
              </h2>
            </div>

            <p class="text-lg md:text-2xl lg:text-3xl max-w-3xl text-center leading-relaxed text-gray-400 z-10 font-light">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, nextTick } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-vue-next';
import NoiseOverlay from './NoiseOverlay.vue';
import CustomCursor from './CustomCursor.vue';

gsap.registerPlugin(ScrollTrigger);

// --- UTILS ---
const splitText = (text: string) => {
  return text.split(" ").map(word => ({
    text: word,
    chars: word.split("")
  }));
};

// --- HERO DATA ---
const title = "vendre un bien immobilier ne devrait pas être complexe, long ou coûteux.";
const subtitle = "chez kaliva, nous vous redonnons le contrôle.";

const titleWords = computed(() => splitText(title));
const subtitleWords = computed(() => splitText(subtitle));

// --- MANIFESTO DATA ---
const items = [
  { 
    title: "zéro commission", 
    desc: "vous payez un forfait fixe chaque mois. ce que vous vendez reste à vous, sans aucune restriction." 
  },
  { 
    title: "accès direct aux investisseurs", 
    desc: "votre bien est présenté à un réseau privé d'investisseurs qualifiés, sans vitrine publique inutile." 
  },
  { 
    title: "discrétion & efficacité", 
    desc: "chaque annonce est diffusée en toute confidentialité. vous recevez des offres fermes d'acheteurs sérieux en un délai limité." 
  },
  { 
    title: "prix de réserve", 
    desc: "un prix de réserve est fixé entre vous et kaliva. si atteint, la vente se réalise. sinon, vous décidez d'accepter ou non." 
  },
];

// --- REFS ---
const containerRef = ref<HTMLElement | null>(null);
const heroRef = ref<HTMLElement | null>(null);
const manifestoRef = ref<HTMLElement | null>(null);
const trackRef = ref<HTMLElement | null>(null);

let ctx: gsap.Context;

// --- ANIMATIONS ---
onMounted(async () => {
  await nextTick(); // Ensure DOM is ready

  ctx = gsap.context(() => {
    // --- HERO ANIMATIONS ---
    if (heroRef.value) {
      // Animate Title
      gsap.from(".hero-char", {
        yPercent: 130,
        stagger: 0.015,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.2
      });

      // Animate Subtitle
      gsap.from(".hero-sub-char", {
        yPercent: 130,
        stagger: 0.01,
        duration: 1,
        ease: "power4.out",
        delay: 0.8
      });

      // Scroll indicator fade in
      gsap.from(".scroll-indicator", {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 1.5,
        ease: "power2.out"
      });
    }

    // --- MANIFESTO ANIMATIONS ---
    if (manifestoRef.value && trackRef.value) {
      const slides = gsap.utils.toArray<HTMLElement>(".manifesto-slide");
      
      // Horizontal Scroll Tween
      // We want to scroll 3 full widths (since 4 items, we see 1, need to scroll 3 more)
      // Track width is 400%. We move it to -75% xPercent (which is -300vw).
      const scrollTween = gsap.to(trackRef.value, {
        xPercent: -75, // Move to show the last slide (4th slide starts at 75% of 400%)
        ease: "none",
        scrollTrigger: {
          trigger: manifestoRef.value,
          pin: true,
          scrub: 1,
          snap: 1 / (items.length - 1),
          // Use a fixed duration based on viewport width to ensure it feels like scrolling pages
          end: () => "+=" + (window.innerWidth * items.length), 
          invalidateOnRefresh: true,
        },
      });

      // Animate titles inside the horizontal scroll
      slides.forEach((slide) => {
        const chars = slide.querySelectorAll(".manifesto-title .char");
        
        gsap.from(chars, {
          yPercent: 130,
          stagger: 0.03, 
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: slide,
            containerAnimation: scrollTween,
            start: "left 60%", 
            toggleActions: "play reverse play reverse"
          }
        });
      });
    }
  }, containerRef.value); 
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>