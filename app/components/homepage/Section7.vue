<template>
  <section ref="sectionRef" class="concrete-texture relative md:h-screen overflow-hidden flex flex-col justify-center py-20 md:py-0">
    
    <!-- Background Huge Text - Parallax Layer -->
    <div 
      ref="bgTextRef"
      class="hidden md:block absolute top-1/2 left-0 -translate-y-1/2 w-[200vw] pointer-events-none select-none z-0 whitespace-nowrap"
    >
      <span class="font-display font-black text-[35vh] leading-none text-white mix-blend-overlay opacity-50 font-dancuq">
        KALIVA
      </span>
    </div>

    <!-- Intro Header (Desktop) -->
    <div class="absolute top-12 left-6 md:left-20 z-20 md:block hidden">
       <h2 ref="introLabelRef" class="text-xl md:text-[32px] font-bold font-display tracking-tight text-kaliva-black">
           comment ça fonctionne ?
       </h2>
    </div>

    <!-- Main Track -->
    <div ref="trackRef" class="flex flex-col md:flex-row items-start md:items-center px-6 md:px-[10vw] relative z-10 gap-16 md:gap-[5vw]">
      
      <!-- Intro Card / Text Block -->
      <div class="w-full md:w-[30vw] flex-shrink-0 md:pr-10 mb-8 md:mb-0">
          <h2 class="md:hidden text-sm font-bold font-display tracking-widest text-gray-400 mb-4">le modèle</h2>
          
          <h3 class="font-display font-bold text-4xl md:text-7xl mb-6 leading-[0.95] text-kaliva-black">
              <div class="overflow-hidden">
                <span ref="introTitleLine1" class="inline-block origin-top-left">une méthode</span>
              </div>
              <div class="overflow-hidden">
                <span ref="introTitleLine2" class="inline-block text-gray-500 origin-top-left">éprouvée.</span>
              </div>
          </h3>
          
          <!-- <p ref="introDescRef" class="text-[20px] text-gray-700 max-w-md font-medium leading-relaxed">
              nous avons simplifié l'investissement immobilier de luxe en supprimant les frictions. un parcours fluide, transparent et exclusif.
          </p> -->
          
          <!-- Desktop Scrub Hint -->
          <!-- <div ref="scrollIndicatorRef" class="hidden md:flex mt-8 items-center gap-4">
             <div class="w-12 h-12 rounded-full border border-black flex items-center justify-center animate-spin-slow">
               <svg class="w-full h-full p-2" viewBox="0 0 100 100">
                  <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent"/>
                  <text fontSize="14">
                      <textPath href="#curve" class= font-bold tracking-widest">
                          glissez pour explorer •
                      </textPath>
                  </text>
               </svg>
             </div>
             <span class="text-xs font-bold tracking-widest">glissez</span>
          </div> -->
      </div>

      <!-- Steps -->
      <ProcessCard 
        v-for="(step, index) in steps" 
        :key="step.id" 
        :step="step" 
        :index="index" 
      />
      
      <!-- Outro space (Desktop only) -->
      <div class="hidden md:block w-[10vw] flex-shrink-0" />
    </div>

    <!-- Progress Bar (Desktop only) -->
    <div class="hidden md:block absolute bottom-12 left-20 right-20 h-[2px] bg-gray-300 z-20 overflow-hidden mix-blend-multiply">
      <div ref="progressRef" class="h-full w-full bg-black origin-left transform scale-x-0" />
    </div>

  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Globe, Lock, Clock, Zap } from 'lucide-vue-next'
import ProcessCard from './ProcessCard.vue'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    id: "01",
    title: "rejoindre",
    subtitle: "l'accès",
    description: "créer votre profil <span class='font-dancuq'>KALIVA</span> et accédez à son réseau exclusif d'opportunités off-market.",
    icon: Globe,
    color: "bg-[#e9e9e9]"
  },
  {
    id: "02",
    title: "opportunités",
    subtitle: "le timing",
    description: "chaque bien est disponible durant 30 jours dès sa parution. la rareté crée la valeur.",
    icon: Clock,
    color: "bg-[#e0e0e0]"
  },
  {
    id: "03",
    title: "offre privée",
    subtitle: "la discrétion",
    description: "votre offre est transmise directement au vendeur. aucune donnée publique. confidentialité totale.",
    icon: Lock,
    color: "bg-[#d6d6d6]"
  },
  {
    id: "04",
    title: "closing",
    subtitle: "l'acquisition",
    description: "sans négociation interminable. le propriétaire vend si son prix de réserve est atteint.",
    icon: Zap,
    color: "bg-[#cccccc]"
  }
]

// Section refs
const sectionRef = ref<HTMLElement | null>(null)
const trackRef = ref<HTMLDivElement | null>(null)
const progressRef = ref<HTMLDivElement | null>(null)
const bgTextRef = ref<HTMLDivElement | null>(null)

// Intro Refs for Animation
const introLabelRef = ref<HTMLHeadingElement | null>(null)
const introTitleLine1 = ref<HTMLSpanElement | null>(null)
const introTitleLine2 = ref<HTMLSpanElement | null>(null)
const introDescRef = ref<HTMLParagraphElement | null>(null)
const scrollIndicatorRef = ref<HTMLDivElement | null>(null)

let ctx: gsap.Context | null = null

onMounted(() => {
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()

    // INTRO TEXT ANIMATION (Royal Reveal)
    // This runs on both mobile and desktop
    const introTl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.value,
        start: "top 60%", // Start earlier so it greets the user
        toggleActions: "play none none reverse"
      }
    })

    introTl
      .fromTo(introLabelRef.value, 
        { x: -20, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      )
      // Line 1 Reveal
      .fromTo(introTitleLine1.value,
        { y: "100%", rotateX: -20 },
        { y: "0%", rotateX: 0, duration: 1.2, ease: "power4.out" },
        "-=0.4"
      )
      // Line 2 Reveal (Staggered)
      .fromTo(introTitleLine2.value,
        { y: "100%", rotateX: -20 },
        { y: "0%", rotateX: 0, duration: 1.2, ease: "power4.out" },
        "-=1.0"
      )
      // Description Fade Up
      .fromTo(introDescRef.value, 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
        "-=0.8"
      )
      // Indicator Scale In
      .fromTo(scrollIndicatorRef.value,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)" },
        "-=0.6"
      )


    // DESKTOP: Horizontal Scroll
    mm.add("(min-width: 768px)", () => {
      const track = trackRef.value
      if (!track || !sectionRef.value) return

      // Calculate exact scroll distance dynamically
      const getScrollAmount = () => track.scrollWidth - window.innerWidth

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.value,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${getScrollAmount() + 500}`,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      })

      tl.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
      })

      // Parallax Text
      gsap.to(bgTextRef.value, {
        xPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.value,
          start: "top top",
          end: () => `+=${getScrollAmount() + 500}`,
          scrub: 1,
        }
      })

      // Progress Bar
      gsap.to(progressRef.value, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.value,
          start: "top top",
          end: () => `+=${getScrollAmount() + 500}`,
          scrub: 0,
        }
      })

      // Staggered Entrance for cards
      gsap.from(".process-card-wrapper", {
        y: 100,
        opacity: 0,
        rotateX: -10,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.value,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      })
    })

    // MOBILE: Vertical Stack (Simple Fade Up)
    mm.add("(max-width: 767px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>('.process-card-wrapper')
        cards.forEach(card => {
           gsap.from(card, {
               y: 50,
               opacity: 0,
               duration: 0.8,
               ease: "power2.out",
               scrollTrigger: {
                   trigger: card,
                   start: "top 85%",
               }
           })
        })
    })

  }, sectionRef.value)
})

onUnmounted(() => {
  if (ctx) {
    ctx.revert()
  }
})
</script>
<style>
      :root {
        --bg-color: #F2F2F0;
        --text-color: #0a0a0a;
      }
      
      body {
        margin: 0;
        padding: 0;
        background-color: var(--bg-color);
        color: var(--text-color);
        overflow-x: hidden;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
      
      /* Hide scrollbar but keep functionality */
      /* ::-webkit-scrollbar {
        width: 0px;
        background: transparent;
      } */
      
      .grain-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
        opacity: 0.04;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        mix-blend-mode: overlay;
      }
      
      /* Concrete Texture */
      .concrete-texture {
        background-color: #e6e6e4;
        position: relative;
      }
      .concrete-texture::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        opacity: 0.4;
        pointer-events: none;
        filter: contrast(120%) brightness(100%);
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter2'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter2)' opacity='0.5'/%3E%3C/svg%3E");
      }

      /* Text Reveal Helpers */
      .char {
        display: inline-block;
        transform-origin: 50% 100%;
      }

      /* Smooth Scroll Styles */
      html.lenis, html.lenis body {
        height: auto;
      }
      .lenis.lenis-smooth {
        scroll-behavior: auto !important;
      }
      .lenis.lenis-smooth [data-lenis-prevent] {
        overscroll-behavior: contain;
      }
      .lenis.lenis-stopped {
        overflow: hidden;
      }
      
      /* Utilities */
      .clip-text-image {
        background-clip: text;
        -webkit-background-clip: text;
        color: transparent;
      }
    </style>