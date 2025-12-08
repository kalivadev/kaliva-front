<template>
  <div class="w-full bg-background text-foreground min-h-screen">
    
    <!-- HERO SECTION -->



    <!-- FEATURES SECTION -->
    <div ref="featuresComponent" class="relative bg-background text-foreground overflow-hidden">
      
      <!-- Alive Gradient Background -->
      <div 
        ref="bg"
        class="absolute inset-0 alive-bg pointer-events-none z-0 opacity-0"
      ></div>
      
      <!-- Viewport Container -->
      <div class="h-screen w-full flex items-center relative z-10">
        
        <!-- Slider Track -->
        <div ref="slider" class="flex flex-nowrap items-center h-full">
          
          <!-- Start Spacer -->
          <div class="shrink-0 w-[5vw] md:w-[20vw]" />

          <!-- FINAL CTA -->
          <div class="w-[85vw] md:w-[50vw] h-[60vh] md:h-[70vh] shrink-0 flex items-center justify-center relative mx-[2.5vw] md:mx-[5vw]">
             <div class="text-center">
                <div class="mb-8 flex justify-center text-white/30">
                  <ArrowLeft :size="64" :stroke-width="0.5" class="animate-pulse" />
                </div>
                <h2 class="text-6xl md:text-9xl font-bold text-white tracking-tighter mb-10 leading-[0.85]">
                  rejoindre <br/> le cercle.
                </h2>
                <NuxtLink to="https://app.kaliva.ch/register">
                  <button class="group relative px-10 py-5 rounded-full bg-white text-black overflow-hidden transition-all hover:scale-105">
                  <span class="relative z-10 text-xl font-bold tracking-tight">rejoindre <span class="font-dancuq">KALIVA</span></span>
                  <div class="absolute inset-0 bg-neutral-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                </button>
                </NuxtLink>
        
             </div>
          </div>

          <!-- CARDS (Reverse Order 3->1) -->
          <div 
            v-for="(item, index) in reversedFeatures" 
            :key="index" 
            class="feature-card relative w-[85vw] md:w-[50vw] h-[70vh] shrink-0 mx-[2.5vw] md:mx-[5vw] flex flex-col justify-center items-center"
          >
            <div class="relative w-full h-full flex flex-col justify-center items-end px-4 md:px-12">
              
              <!-- Number -->
              <div class="feature-number absolute top-0 right-0 md:right-8 text-[15vw] md:text-[8vw] font-bold text-white/10 select-none leading-none z-0 tracking-tighter">
                {{ item.id }}
              </div>

              <!-- Content Container -->
              <div class="relative z-10 py-4 flex flex-col items-end text-right max-w-2xl mt-12 md:mt-0 ml-auto">
                
                <h3 class="anim-title text-4xl md:text-7xl font-bold text-white mb-6 md:mb-8 tracking-tighter lowercase leading-none">
                  {{ item.title }}
                </h3>
                
                <p class="anim-desc text-xl md:text-3xl text-white/60 leading-relaxed font-light lowercase text-balance">
                  {{ item.desc }}
                </p>
              </div>

              <!-- Separators -->
              <div class="feature-line absolute top-10 bottom-10 right-0 w-[1px] bg-white/20 origin-bottom hidden md:block"></div>
              <div class="feature-line absolute bottom-0 left-10 right-10 h-[1px] bg-white/20 origin-left md:hidden"></div>

            </div>
          </div>

          <!-- End Spacer -->
          <div class="shrink-0 w-[5vw] md:w-[20vw]" />

        </div>

        <!-- Scroll Hint -->
        <!-- <div class="absolute bottom-12 right-12 z-50 mix-blend-difference pointer-events-none">
           <div class="text-white text-xs font-bold tracking-[0.2em] uppercase opacity-40 flex items-center gap-4 animate-pulse">
            
            <span class="block w-16 h-[1px] bg-white"></span>
          </div>
        </div> -->

      </div>
    </div>

    <!-- FOOTER SECTION -->
    <!-- <section class="h-[50vh] bg-black text-white flex items-center justify-center relative z-20">
      <h1 class="text-[15vw] font-bold tracking-tighter leading-none select-none opacity-20">
        KALIVA.
      </h1>
    </section> -->

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft } from 'lucide-vue-next';

// --- REF DEFINITIONS ---


const featuresComponent = ref(null);
const slider = ref(null);
const bg = ref(null);

// --- DATA ---
const features = [
  {
    id: "01",
    title: "annonces validées",
    desc: "vérification méticuleuse par notre équipe d'experts avant chaque opportunité soumise.",
  },
  {
    id: "02",
    title: "investisseurs filtrés",
    desc: "accès exclusif aux investisseurs qualifiés et vérifiés, garantissant des interactions de haute qualité.",
  },
  {
    id: "03",
    title: "transactions directes",
    desc: "processus simplifié et transparent pour des transactions rapides et sécurisées entre parties.",
  }
];

const reversedFeatures = computed(() => [...features].reverse());



let ctx;

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);

  ctx = gsap.context(() => {
    // ========================
    // FEATURES ANIMATIONS
    // ========================
    const sliderEl = slider.value;
    const componentEl = featuresComponent.value;
    const bgEl = bg.value;

    if (sliderEl && componentEl && bgEl) {
      
      const getScrollAmount = () => {
        return -(sliderEl.scrollWidth - window.innerWidth);
      };

      const scrollAmount = getScrollAmount();

      const tween = gsap.fromTo(sliderEl, 
        { x: scrollAmount }, 
        {
          x: 0,
          ease: "none",
          scrollTrigger: {
            trigger: componentEl,
            start: "top top",
            end: () => `+=${Math.abs(scrollAmount)}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          }
        }
      );

      // Card Animations
      gsap.utils.toArray(".feature-card").forEach((card) => {
        const title = card.querySelector(".anim-title");
        const desc = card.querySelector(".anim-desc");
        const number = card.querySelector(".feature-number");
        const line = card.querySelector(".feature-line");

        const tlCard = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            containerAnimation: tween,
            start: "left 15%", 
            end: "center center",
            toggleActions: "play none none reverse",
          }
        });

        tlCard.fromTo(line, 
            { scaleY: 0, transformOrigin: "bottom" }, 
            { scaleY: 1, duration: 0.5, ease: "power2.out" }
          )
          .fromTo(number, 
            { opacity: 0, x: 20, y: -20 }, 
            { opacity: 1, x: 0, y: 0, duration: 0.6, ease: "power2.out" }, 
            "-=0.4"
          )
          .fromTo(title, 
            { x: 30, opacity: 0 }, 
            { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, 
            "-=0.5"
          )
          .fromTo(desc, 
            { x: 20, opacity: 0 }, 
            { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, 
            "-=0.4"
          );
      });

      // Background Fade In
      gsap.fromTo(bgEl, 
        { opacity: 0 }, 
        { 
          opacity: 1, 
          duration: 0.6,
          scrollTrigger: {
            trigger: componentEl,
            start: "top 40%",
            end: "top 10%",
            scrub: true,
          }
        }
      );
    }

  }, featuresComponent.value); // Scope
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

<style scoped>
@keyframes aliveGradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.alive-bg {
  background: linear-gradient(-45deg, #000000, #1a1a1a, #2b2b2b, #333333);
  background-size: 300% 300%;
  animation: aliveGradient 10s ease infinite;
}
</style>
