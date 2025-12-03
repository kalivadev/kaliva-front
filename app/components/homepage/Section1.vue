<template>
  <section data-overlap-previous="" class="md:mt-[40svh]"></section>

  <section
    ref="containerRef"
    data-overlap-previous=""
    class="section is-branding font-secondary md:mt-[-40svh] z-0 flex flex-col items-center justify-center relative overflow-clip"
  >
    <!-- LightRays en Background -->
    <div class="absolute inset-0 -z-10 pointer-events-none bg-black">
      <LightRays
        rays-origin="top-center"
        rays-color="#00ffff"
        :rays-speed="1.6"
        :light-spread="2"
        :ray-length="2"
        :follow-mouse="true"
        :mouse-influence="0"
        :noise-amount="0"
        :distortion="0"
        class-name="custom-rays w-full h-full"
      />
    </div>

    <div class="branding-block flex flex-col relative h-[160px] md:h-[200svh]">
      <div class="branding-bg-wrap flex flex-col justify-center items-center w-screen md:h-[550px] md:sticky top-0">

        <!-- The Card (branding-head) -->
        <!-- Changed bg-white to bg-[#050505] to maintain the dark design of the concept -->
        <div
          class="branding-head mx-auto flex flex-col items-center absolute top-0 bg-white w-full py-10 md:py-0 md:h-screen z-10 border border-white/10 rounded-3xl overflow-hidden cursor-none"
          style="translate: none; rotate: none; scale: none; transform: translate(0px, 0px);"
        >
          
          <!-- --- CONCEPT CONTENT (Inside the Card) --- -->

          <!-- 1. Grain Overlay -->
          <div class="absolute inset-0 z-50 pointer-events-none opacity-[0.07] mix-blend-overlay"
            :style="{ backgroundImage: `url('data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E')` }" 
          />

          <!-- 2. The Dynamic Spotlight (The "Lantern") -->
          <!-- Changed fixed to absolute so it stays within the card -->
          <div ref="cursorRef"
            class="absolute top-0 left-0 w-[600px] h-[600px] pointer-events-none z-0 rounded-full mix-blend-screen -translate-x-1/2 -translate-y-1/2 will-change-transform"
            style="background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.01) 40%, rgba(0,0,0,0) 70%); backdrop-filter: blur(2px);">
          </div>

          <!-- 3. Small "Cursor" Dot -->
          <div ref="dotRef"
            class="absolute top-0 left-0 w-2 h-2 bg-[#D4AF37] rounded-full z-[60] pointer-events-none -translate-x-1/2 -translate-y-1/2 mix-blend-difference">
          </div>

          <!-- 4. Architectural Grid Lines -->
          <div class="absolute inset-0 flex justify-between px-[10%] pointer-events-none z-0">
            <div class="grid-line w-[1px] h-full bg-[#333333] origin-top scale-y-0 opacity-0" />
            <div class="grid-line w-[1px] h-full bg-[#333333] origin-bottom scale-y-0 opacity-0" />
            <div class="grid-line w-[1px] h-full bg-[#333333] origin-top scale-y-0 opacity-0" />
          </div>

          <!-- Content Layers -->
          <div class="relative z-10 container mx-auto px-6 h-full flex flex-col items-center justify-center perspective-[1000px]">

            <!-- Top Label -->
            <div class="detail-fade mb-12 flex flex-col items-center gap-2">
              <span class="md:text-[20px] tracking-[0.4em] text-black">cercle privé</span>
              <div class="w-[1px] h-8 bg-gradient-to-b from-[#333333] to-transparent"></div>
            </div>

            <!-- Main Headline -->
            <h2 ref="heroTextRef"
              class="relative text-3xl md:text-[95px] font-bold text-center leading-[0.9] text-black">

              <!-- Line 1 -->
              <div class="overflow-hidden flex justify-center gap-[0.5vw]">
                <span v-for="(char, i) in 'les meilleures opportunités'.split('')" :key="i" class="char-mask block transform-gpu">{{ char }}</span>
              </div>

              <!-- Line 2 - The Hook -->
              <div class="relative mt-2 md:mt-6">

                <div class="overflow-hidden p-2">
                  <span class="hero-invisible block italic text-black bg-clip-text bg-gradient-to-b from-white via-white/80 to-white/20 drop-shadow-[0_0_35px_rgba(255,255,255,0.3)]">
                    sont invisibles.
                  </span>
                </div>
              </div>

            </h2>

            <!-- Description & CTA -->
            <div class="mt-16 md:mt-24 flex flex-col items-center gap-10">
              <p class="detail-fade text-center text-sm md:text-[32px] text-black leading-relaxed">
                <span class="font-dancuq">KALIVA</span> est le cercle privé qui vous donne accès au <br /> marché immobilier caché.
              </p>

              <div class="detail-fade">
                <NuxtLink to="/signup">
                  <GsapButton variant="outlined"
                        class="!rounded-full h-16 px-10 !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] w-full hover:text-black"
                        type="submit">
                    rejoindre <strong class="font-dancuq">KALIVA</strong>
                  </GsapButton >
                </NuxtLink>
              </div>
            </div>

            <!-- Decorator Coordinates -->
            <!-- <div class="absolute bottom-10 left-10 detail-fade hidden md:block">
              <p class="font-mono text-[9px] text-white/30">
                48.8566° N<br />2.3522° E
              </p>
            </div>
            <div class="absolute bottom-10 right-10 detail-fade hidden md:block">
              <p class="font-mono text-[9px] text-white/30 text-right">
                STATUS: OFF-MARKET<br />SECURE CONNECTION
              </p>
            </div> -->

          </div>
          
        </div>

      </div>
    </div>

    <div class="g_section-overlay" style="opacity: 0.3687;"></div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useWindowSize } from '@vueuse/core';
import MagneticButton from '~/components/common/MagneticButton.vue';
import LightRays from '../LightRays/LightRays.vue';
import GsapButton from "~/components/common/GsapButton.vue";

gsap.registerPlugin(ScrollTrigger);

const containerRef = ref<HTMLElement | null>(null);
const cursorRef = ref<HTMLElement | null>(null);
const dotRef = ref<HTMLElement | null>(null);
const heroTextRef = ref<HTMLElement | null>(null);

// Mouse tracking
const mouse = { x: 0, y: 0 };
const delayedMouse = { x: 0, y: 0 };

// Helper for smooth movement
const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

// Handle mouse move
const manageMouseMove = (e: MouseEvent) => {
  const { clientX, clientY } = e;
  
  // Update mouse coordinates relative to viewport (for the logic)
  mouse.x = clientX;
  mouse.y = clientY;

  // For the dot (absolute inside card), we need to adjust if the card is transformed?
  // Actually, if the card is fixed/sticky, clientX/Y might need adjustment relative to the card's bounding box
  // BUT, since the card is 'fixed' or 'sticky' and fills the screen mostly, let's try using client coordinates first.
  // If the card has `position: absolute` inside the sticky container, we might need to map coordinates.
  // However, for simplicity and performance, let's assume the card covers the view or we use a simple offset if needed.
  // Since the card is `absolute top-0` inside a `sticky` container, it should align with the viewport when sticky.
  
  // We'll update the dot position directly here if we want instant response, 
  // but let's do it in the loop for consistency with the spotlight.
};

let animationFrameId: number;

const moveCircle = () => {
  delayedMouse.x = lerp(delayedMouse.x, mouse.x, 0.075);
  delayedMouse.y = lerp(delayedMouse.y, mouse.y, 0.075);

  // We need to calculate the position relative to the card if the card is not full screen fixed.
  // But the card is inside a sticky container.
  // Let's get the card's bounding rect to be precise.
  const card = document.querySelector('.branding-head');
  if (card) {
    const rect = card.getBoundingClientRect();
    const relativeX = delayedMouse.x - rect.left;
    const relativeY = delayedMouse.y - rect.top;
    
    const dotRelativeX = mouse.x - rect.left;
    const dotRelativeY = mouse.y - rect.top;

    if (cursorRef.value) {
      gsap.set(cursorRef.value, {
        x: relativeX,
        y: relativeY
      });
    }
    
    if (dotRef.value) {
      gsap.set(dotRef.value, {
        x: dotRelativeX,
        y: dotRelativeY
      });
    }
  }

  if (heroTextRef.value) {
    const rotateX = (window.innerHeight / 2 - delayedMouse.y) / 200;
    const rotateY = (window.innerWidth / 2 - delayedMouse.x) / 200;
    gsap.set(heroTextRef.value, {
      rotationX: rotateX,
      rotationY: rotateY,
    });
  }

  animationFrameId = window.requestAnimationFrame(moveCircle);
};

// Section Overlap Logic (from original file)
const initSectionOverlap = () => {
  gsap.utils.toArray("[data-overlap-previous]").forEach((e: any) => {
    const t = e.previousElementSibling;
    if (!t) return;
    const r = document.createElement("div");
    r.className = "g_section-overlay";
    t.appendChild(r);
    const o = () => window.innerHeight / 4;
    const a = gsap.timeline({
      scrollTrigger: {
        trigger: e,
        start: "top bottom",
        end: "top top",
        scrub: true,
        onRefresh: (self) => {
          self.end = `bottom+=${o()}px top`;
        },
      },
    });
    a.to(t, { y: () => o(), rotate: 0.001, ease: "none" }, 0);
    a.to(r, { opacity: 0.5, ease: "none" }, 0);
    
    ScrollTrigger.create({
      trigger: e,
      start: "top bottom",
      end: "top top",
      onEnter: () => { gsap.set(e, { zIndex: 1 }); gsap.set(t, { zIndex: 0 }); },
      onLeaveBack: () => { gsap.set(e, { zIndex: "auto" }); gsap.set(t, { zIndex: "auto" }); },
    });
  });
};

onMounted(() => {
  window.addEventListener("mousemove", manageMouseMove);
  moveCircle();

  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    // Card Scaling Animation
    gsap.timeline({
      scrollTrigger: {
        trigger: '.section.is-branding',
        start: "top top",
        end: "80% bottom",
        scrub: 1,
      },
    })
    .fromTo(".branding-head", { scale: 0.55 }, { scale: 1 });

    initSectionOverlap();
  });

  // Internal Content Animations (Entrance)
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.value,
        start: "top center",
        end: "bottom bottom",
        toggleActions: "play none none reverse"
      }
    });

    // 1. Reveal Background Elements
    tl.to(".grid-line", { scaleY: 1, opacity: 0.1, duration: 1.5, stagger: 0.1, ease: "power3.inOut" });

    // 2. Kinetic Text Reveal
    tl.fromTo(".char-mask", 
      { y: "110%", rotation: 5 },
      { y: "0%", rotation: 0, duration: 1.2, stagger: 0.05, ease: "power4.out" },
      "-=1.0"
    );

    // 3. The "Invisibles" special reveal
    tl.fromTo(".hero-invisible", 
      { opacity: 0, scale: 0.9, filter: "blur(20px)" },
      { opacity: 1, scale: 1, filter: "blur(0px)", duration: 2, ease: "slow(0.7, 0.7, false)" },
      "-=1"
    );
    
    // 4. Reveal details
    tl.from(".detail-fade", {
      opacity: 0,
      y: 20,
      duration: 1,
      stagger: 0.2,
      ease: "power2.out"
    }, "-=1.5");

  }, containerRef.value);

  onUnmounted(() => {
    window.removeEventListener("mousemove", manageMouseMove);
    window.cancelAnimationFrame(animationFrameId);
    ctx.revert();
  });
});
</script>
