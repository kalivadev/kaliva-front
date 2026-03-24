<template>
  <!-- HERO SECTION -->
  <section 
    ref="heroContainer" 
    class="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-20 pt-20 pb-12 overflow-hidden bg-white feature-hero"
  >
    <BackgroundPattern />
    
    <div class="hero-content relative z-10 w-full max-w-7xl mx-auto">
      
      <!-- === TITLE SECTION === -->
      <div class="mb-8 md:mb-12">
        <!-- Line 1: Black "un réseau exclusif pour" -->
        <div class="flex flex-wrap items-center gap-[1.5vw] mb-[0.5vw] text-foreground">
          <!-- Ligne 1: "un réseau" -->
          <div class="text-[52px] sm:text-4xl md:text-[70px] lg:text-[100px] leading-none font-bold tracking-tight flex shrink-0 w-full md:w-auto">
            <span v-for="(char, i) in splitText('un réseau')" :key="'r-'+i" class="hero-char inline-block whitespace-pre will-change-transform text-black">{{ char }}</span>
          </div>
          <!-- Ligne 2: "exclusif pour" ensemble -->
          <div class="text-[52px] sm:text-4xl md:text-[70px] lg:text-[100px] leading-none font-bold tracking-tight flex shrink-0 w-full md:w-auto">
            <span v-for="(char, i) in splitText('exclusif pour')" :key="'ep-'+i" class="hero-char inline-block whitespace-pre will-change-transform text-black">{{ char }}</span>
          </div>
        </div>

        <!-- Lines 3 & 4: Grey "investisseurs" / "qualifiés" -->
        <div class="flex flex-wrap items-center gap-[2.5vw] text-[#979797]">
           <div class="text-[52px] sm:text-4xl md:text-[70px] lg:text-[100px] leading-none font-bold tracking-tight flex shrink-0 w-full md:w-auto">
              <span v-for="(char, i) in splitText('investisseurs')" :key="'inv-'+i" class="hero-char inline-block whitespace-pre will-change-transform">{{ char }}</span>
           </div>
           <div class="text-[52px] sm:text-4xl md:text-[70px] lg:text-[100px] leading-none font-bold tracking-tight flex shrink-0 w-full md:w-auto">
              <span v-for="(char, i) in splitText('qualifiés')" :key="'qual-'+i" class="hero-char inline-block whitespace-pre will-change-transform">{{ char }}</span>
           </div>
        </div>
      </div>

      <!-- === STYLISH SEPARATOR LINE === -->
      <div class="hero-separator w-full h-[2px] bg-[#333333] mb-8 md:mb-12 origin-left opacity-80"></div>

      <!-- === BOTTOM SECTION (Text Left, Logo Right) === -->
      <div class="flex flex-col md:flex-row items-start justify-between gap-12 md:gap-24">
        
        <!-- Left: Text Content -->
        <div class="flex-1 max-w-4xl">
          <div class="overflow-hidden">
            <p class="hero-desc-line text-2xl md:text-3xl font-semibold leading-[1.3] text-black">
              notre plateforme propose un réseau réservé aux membres qualifiés, avec un processus clair et rapide :
            </p>
          </div>
          <!-- Vertical Line Section: on mobile, logo sits inline to the right -->
          <div class="flex items-stretch gap-6 mt-6 md:mt-8">
             <div class="hero-small-line w-[2px] bg-[#333333] mt-1 shrink-0 opacity-80"></div>
             <div class="flex flex-row items-center justify-between gap-4 w-full">
               <div class="overflow-hidden py-1">
                  <p class="hero-desc-line text-base md:text-2xl text-muted-foreground font-medium leading-relaxed text-balance">
                    chaque annonce est validée, chaque investisseur est filtré, chaque transaction est directe.
                  </p>
               </div>
               <!-- Logo inline on mobile only -->
               <div 
                 ref="logo" 
                 class="shrink-0 w-20 h-20 md:hidden flex items-center justify-center relative"
               >
                 <svg viewBox="0 0 325 325" fill="none" class="w-full h-full drop-shadow-2xl will-change-transform" xmlns="http://www.w3.org/2000/svg">
                   <path d="M276.624 0H48.0486C21.5121 0 0 21.5121 0 48.0486V276.624C0 303.16 21.5121 324.672 48.0486 324.672H276.624C303.16 324.672 324.672 303.16 324.672 276.624V48.0486C324.672 21.5121 303.16 0 276.624 0Z" fill="url(#paint0_linear_mobile)"/>
                   <path d="M145.287 231.052L82.6388 158.704L144.032 92.3652H115.932L60.1162 153.098V92.3652H38.207V232.305H60.1162V165.759L116.978 231.052H145.287Z" fill="white"/>
                   <path d="M286.462 231.629L231.938 93.3496H211.002L155.691 231.629H180.182L222.295 123.99L261.969 231.629H286.462Z" fill="white"/>
                   <defs>
                     <linearGradient id="paint0_linear_mobile" x1="162.336" y1="324.672" x2="162.336" y2="0" gradientUnits="userSpaceOnUse">
                       <stop stopColor="#333333"/>
                       <stop offset="1"/>
                     </linearGradient>
                   </defs>
                 </svg>
               </div>
             </div>
          </div>
        </div>

        <!-- Right: Logo (Oscillating) - Desktop only -->
        <div 
          ref="logoDesktop" 
          class="hidden md:flex shrink-0 w-56 h-56 items-center justify-center relative"
        >
          <svg viewBox="0 0 325 325" fill="none" class="w-full h-full drop-shadow-2xl will-change-transform" xmlns="http://www.w3.org/2000/svg">
            <path d="M276.624 0H48.0486C21.5121 0 0 21.5121 0 48.0486V276.624C0 303.16 21.5121 324.672 48.0486 324.672H276.624C303.16 324.672 324.672 303.16 324.672 276.624V48.0486C324.672 21.5121 303.16 0 276.624 0Z" fill="url(#paint0_linear_5643_1611)"/>
            <path d="M145.287 231.052L82.6388 158.704L144.032 92.3652H115.932L60.1162 153.098V92.3652H38.207V232.305H60.1162V165.759L116.978 231.052H145.287Z" fill="white"/>
            <path d="M286.462 231.629L231.938 93.3496H211.002L155.691 231.629H180.182L222.295 123.99L261.969 231.629H286.462Z" fill="white"/>
            <defs>
              <linearGradient id="paint0_linear_5643_1611" x1="162.336" y1="324.672" x2="162.336" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#333333"/>
                <stop offset="1"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BackgroundPattern from './BackgroundPattern.vue';

// --- REF DEFINITIONS ---
const heroContainer = ref(null);
const logo = ref(null);
const logoDesktop = ref(null);

const splitText = (text) => {
  return text.split("");
};

let ctx;

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);

  ctx = gsap.context(() => {
    // ========================
    // HERO ANIMATIONS
    // ========================
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroContainer.value,
        start: "top 60%", // Starts when the top of the section hits 60% of the viewport height
        toggleActions: "play reverse play reverse", // Replays on scroll up/down
      }
    });

    // 1. Initial State
    // 2. Premium Entrance Sequence (Updated with User's Reveal Animation)
    
    // A. Character Reveal (Original: charElements2)
    tl.fromTo(".hero-char",
      { y: 80, opacity: 0, rotate: 2, filter: 'blur(10px)' },
      { y: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', stagger: 0.02, duration: 1.2, ease: "power4.out" },
      "<+=0.2" // Overlap slightly with background
    );

    // C. Underline/Separator Reveal (Original: underlineRef)
    tl.fromTo(".hero-separator",
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 1, duration: 1.2, ease: "power3.out" },
      "-=1.0"
    );

    // D. CTA/Description Reveal (Original: ctaRef)
    // We also include the logo reveal here to maintain the section's flow
    // D. Description Lines Reveal (Updated to match charElements2 style)
    tl.fromTo(".hero-desc-line",
      { y: 80, opacity: 0, rotate: 2, filter: 'blur(10px)' },
      { y: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', stagger: 0.1, duration: 1.2, ease: "power4.out" },
      "-=0.8"
    );

    // E. Small Vertical Line Reveal
    tl.fromTo(".hero-small-line",
        { scaleY: 0, opacity: 0, transformOrigin: "top" }, 
        { scaleY: 1, opacity: 1, duration: 1, ease: "power3.out" },
        "-=1.0"
    );
    
    // Ensure Logo enters nicely too (matching the style or parallel)
    // Using a compatible reveal for the logo
    const logoTargets = [logo.value, logoDesktop.value].filter(Boolean);
    tl.fromTo(logoTargets, 
      { scale: 0.8, opacity: 0, y: 20, rotation: -55 },
      { scale: 1, opacity: 1, y: 0, rotation: -55, duration: 1, ease: "elastic.out(1, 0.75)" },
      "<" // Start with the description/CTA
    );

    // 3. Oblique Rotation (Oscillating -55 to +55)
    gsap.to(logoTargets, {
      rotation: 55,
      duration: 4, 
      repeat: -1,
      yoyo: true, 
      ease: "sine.inOut", 
      delay: 0
    });

    // 4. Scroll Pinning (Momentary Hold)
    ScrollTrigger.create({
      trigger: heroContainer.value,
      start: "top top",
      end: "+=70%", // Block allows user to absorb the section
      pin: true,
      scrub: true,
      anticipatePin: 1
    });
  }, heroContainer.value);
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

<style scoped>
/* No extra styles needed */
</style>
