<template>
  <div class="relative w-full min-h-screen bg-black text-white antialiased selection:bg-white selection:text-black">
    <NoiseOverlay />
    
    <!-- HERO SECTION -->

    <!-- FEATURES SECTION -->
    <div ref="featuresComponent" class="relative bg-[#111] text-white overflow-hidden">
      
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
                <h2 class="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-10 leading-[0.85]">
                  rejoindre le<br/> réseau exclusif
                </h2>
                <div ref="ctaRef" class="relative z-30 opacity-0 will-change-transform">
                   <NuxtLink to="https://app.kaliva.ch/register">
                     <CapsuleTokenButton 
                       class="md:scale-110"
                       subtext="accès privé"
                     >
                       <template #text>
                         rejoindre <span class="font-dancuq">KALIVA</span>
                       </template>
                     </CapsuleTokenButton>
                   </NuxtLink>
                </div>
        
             </div>
          </div>

          <!-- CARDS (Reversed Order 3->2->1) -->
          <div 
            v-for="(item, index) in reversedFeatures" 
            :key="index" 
            class="feature-card relative w-[85vw] md:w-[50vw] h-[70vh] shrink-0 mx-[2.5vw] md:mx-[5vw] flex flex-col justify-center items-center"
          >
            <div class="relative w-full h-full flex flex-col justify-center items-start px-6 md:px-12">
              
              <!-- Number -->
              <div class="feature-number absolute top-4 left-4 md:top-0 md:left-8 text-[15vw] md:text-[8vw] font-bold text-white/10 select-none leading-none z-0 tracking-tighter">
                {{ item.id }}
              </div>

              <!-- Content Container -->
              <div class="relative z-10 py-4 flex flex-col items-start text-left max-w-2xl mt-12 md:mt-0 mr-auto">
                
                <h3 class="anim-title text-4xl md:text-7xl font-bold text-white mb-6 md:mb-8 tracking-tighter lowercase leading-none">
                  {{ item.title }}
                </h3>
                
                <p class="anim-desc text-xl md:text-3xl text-white/60 leading-relaxed font-light lowercase text-balance">
                  {{ item.desc }}
                </p>
              </div>

              <!-- Separators -->
              <div class="feature-line absolute top-10 bottom-10 left-0 w-[1px] bg-white/20 origin-bottom"></div>

            </div>
          </div>

          <!-- End Spacer -->
          <div class="shrink-0 w-[5vw] md:w-[40vw]" />

        </div>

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
import CapsuleTokenButton from '../buttons/CapsuleTokenButton.vue';
import NoiseOverlay from './NoiseOverlay.vue';

// --- REF DEFINITIONS ---


const featuresComponent = ref(null);
const slider = ref(null);
const ctaRef = ref(null);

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
    const ctaEl = ctaRef.value;

    if (sliderEl && componentEl) {
      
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
            start: "top top",  // Pin cleanly at the top to prevent background bleeding
            end: () => `+=${Math.abs(scrollAmount)}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          }
        }
      );

      // Card Animations - elements enter from the left
      gsap.utils.toArray(".feature-card").forEach((card) => {
        const title = card.querySelector(".anim-title");
        const desc = card.querySelector(".anim-desc");
        const number = card.querySelector(".feature-number");
        const line = card.querySelector(".feature-line");

        // The first visible feature (01) is triggered by the vertical scroll of the section so it appears 
        // as soon as 40% of the section is visible (top 60%). Other element entrances are triggered horizontally.
        const isFirstVisible = number.innerText.trim() === "01";

        const scrollTriggerConfig = isFirstVisible ? {
            trigger: componentEl,
            start: "top 60%", // Triggers when 40% of the section is visible
            end: "center center",
            toggleActions: "play none none reverse",
          } : {
            trigger: card,
            containerAnimation: tween,
            start: "right 20%",  // trigger when card's right edge emerges from the left
            end: "center center",
            toggleActions: "play none none reverse",
          };

        const tlCard = gsap.timeline({
          scrollTrigger: scrollTriggerConfig
        });

        tlCard.fromTo(line, 
            { scaleY: 0, transformOrigin: "bottom" }, 
            { scaleY: 1, duration: 0.5, ease: "power2.out" }
          )
          .fromTo(number, 
            { opacity: 0, x: -30, y: -20 }, 
            { opacity: 1, x: 0, y: 0, duration: 0.6, ease: "power2.out" }, 
            "-=0.4"
          )
          .fromTo(title, 
            { x: -40, opacity: 0 }, 
            { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, 
            "-=0.5"
          )
          .fromTo(desc, 
            { x: -30, opacity: 0 }, 
            { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, 
            "-=0.4"
          );
      });

      // CTA Animation
      if (ctaEl) {
        gsap.to(ctaEl, { 
          opacity: 1, 
          duration: 1, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: ctaEl,
            containerAnimation: tween,
            start: "right 40%", // trigger as CTA starts emerging from the left
            end: "center center",
            toggleActions: "play none none reverse",
          }
        });
      }
    }

  }, featuresComponent.value); // Scope
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

<style scoped>
/* No specific styles needed anymore */
</style>
