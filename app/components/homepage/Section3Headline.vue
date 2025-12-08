<template>
  <div class="relative concrete-texture selection:bg-kaliva-gold/30">
    
    <!-- Intro Indicator -->
    <div class="fixed bottom-8 right-8 z-50 flex flex-col items-center gap-2">
      <span class="text-[10px] tracking-widest uppercase text-black writing-vertical-rl">Scroll</span>
      <div class="w-[1px] h-12 bg-black/50 animate-pulse"></div>
    </div>

    <!-- Main Section -->
    <section ref="triggerRef" class="h-screen w-full relative overflow-hidden flex items-center">
      
      <!-- Parallax Background Elements -->
      <div class="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] border border-black/5 rounded-full parallax-layer mix-blend-overlay"></div>
      <div class="absolute bottom-[10%] left-[40%] w-[40vw] h-[40vw] bg-kaliva-gold/5 rounded-full blur-[100px] parallax-layer"></div>
      <div class="absolute top-[10%] left-[80%] w-[20vw] h-[20vw] border border-kaliva-gold/10 rotate-45 parallax-layer"></div>
      
      <!-- The Scrolling Container -->
      <div ref="containerRef" class="flex flex-row items-center h-full pl-[40vw] pr-[10vw] w-max">
        
        <div 
          v-for="(word, index) in words" 
          :key="index"
          class="word-item relative flex items-center justify-center mx-[4vw] md:mx-[6vw] perspective-1000 group"
        >
          <!-- Decorative Shapes Layer - Wrapper for specific shapes -->
          <div class="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
            <div v-if="word.shape === 'circle'" class="word-shape relative flex items-center justify-center">
              <!-- Main Inner Ring -->
              <div class="absolute w-[180%] h-[180%] border border-kaliva-gold/40 rounded-full shadow-[0_0_40px_rgba(212,175,55,0.08)] backdrop-blur-[1px]"></div>
              <!-- Secondary Outer Ring for Detail -->
              <div class="absolute w-[200%] h-[200%] border border-kaliva-gold/10 rounded-full"></div>
            </div>
            
            <div v-else-if="word.shape === 'square'" class="word-shape absolute -top-12 -right-12 w-16 h-16 border border-black/20"></div>
            
            <div v-else-if="word.shape === 'cross'" class="word-shape absolute -bottom-8 -left-8 text-kaliva-gold text-4xl opacity-60">+</div>
            
            <div v-else-if="word.shape === 'line'" class="word-shape absolute -bottom-2 left-0 w-full h-[2px] bg-kaliva-gold"></div>
          </div>

          <!-- Main Text Wrapper for masking/transforms -->
          <div class="relative overflow-visible z-10"> 
             <!-- Index Number -->
             <span class="absolute -top-6 left-0 text-[10px] font-mono text-black/30 tracking-widest">
                {{ (index + 1).toString().padStart(2, '0') }}
             </span>

            <span 
              class="word-text block text-6xl md:text-8xl lg:text-[11rem] leading-none whitespace-nowrap relative"
              :class="[
                word.text.includes('KALIVA') ? 'font-dancuq' : (word.font === 'font-dancuq' ? 'font-dancuq' : 'font-bold'),
                word.italic ? 'italic' : '',
                word.color || 'text-black'
              ]"
            >
              {{ word.text }}
            </span>
          </div>
        </div>

      </div>

      <!-- Progress Bar -->
      <div class="absolute bottom-0 left-0 w-full h-[2px] bg-black/5">
         <div class="h-full bg-kaliva-gold origin-left" id="progress-bar"></div> 
      </div>

    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type AnimationType = 'slideUp' | 'slideDown' | 'reveal' | 'zoom' | 'blurIn';
type ShapeType = 'circle' | 'line' | 'square' | 'cross' | 'none';

interface WordConfig {
  text: string;
  type: AnimationType;
  shape: ShapeType;
  font: 'serif' | 'sans';
  color?: string;
  italic?: boolean;
}

const containerRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLElement | null>(null);

// Configuration for each word's behavior
const words: WordConfig[] = [
  { text: "chez", type: "slideUp", shape: "circle", font: "sans" },
  { text: "KALIVA,", type: "zoom", shape: "line", font: "font-dancuq", color: "text-[#333333]" },
  { text: "nous", type: "slideDown", shape: "none", font: "sans" },
  { text: "pensons", type: "slideUp", shape: "square", font: "serif" },
  { text: "que", type: "blurIn", shape: "none", font: "sans" },
  { text: "l'immobilier", type: "reveal", shape: "cross", font: "serif" },
  { text: "mérite", type: "slideDown", shape: "none", font: "sans" },
  { text: "mieux.", type: "zoom", shape: "circle", font: "serif", color: "text-black" }
];

let ctx: gsap.Context;

onMounted(() => {
  if (!containerRef.value || !triggerRef.value) return;
  
  ctx = gsap.context(() => {
      const container = containerRef.value!;
      const trigger = triggerRef.value!;

      // 1. Horizontal Scroll Setup
      const totalWidth = container.scrollWidth;
      const viewportWidth = window.innerWidth;
      
      const scrollTween = gsap.to(container, {
        x: () => -(totalWidth - viewportWidth),
        ease: "none",
        scrollTrigger: {
          trigger: trigger,
          pin: true,
          scrub: 1,
          end: () => `+=${totalWidth}`, 
          invalidateOnRefresh: true,
        }
      });

      // 2. Animate each word based on its specific configuration
      const wordsElements = gsap.utils.toArray('.word-item');
      
      wordsElements.forEach((el: any, i) => {
        // Safety check: ensure config exists for this index
        if (!words[i]) return;

        const config = words[i];
        const innerText = el.querySelector('.word-text');
        const shape = el.querySelector('.word-shape');
        
        // Common Trigger Config
        const triggerConfig: ScrollTrigger.Vars = {
          trigger: el,
          containerAnimation: scrollTween,
          start: "left 90%",
          end: "center center",
          scrub: 1,
        };

        // --- Text Animations ---
        if (config.type === 'slideUp') {
          gsap.fromTo(innerText, 
            { y: 150, opacity: 0, skewY: 10 },
            { y: 0, opacity: 1, skewY: 0, ease: "power3.out", scrollTrigger: triggerConfig }
          );
        } else if (config.type === 'slideDown') {
          gsap.fromTo(innerText, 
            { y: -150, opacity: 0, skewY: -10 },
            { y: 0, opacity: 1, skewY: 0, ease: "power3.out", scrollTrigger: triggerConfig }
          );
        } else if (config.type === 'reveal') {
          gsap.fromTo(innerText,
            { clipPath: "inset(0 100% 0 0)", x: -50, opacity: 0 },
            { clipPath: "inset(0 0% 0 0)", x: 0, opacity: 1, ease: "expo.out", scrollTrigger: triggerConfig }
          );
        } else if (config.type === 'zoom') {
          gsap.fromTo(innerText,
            { scale: 0, opacity: 0, rotation: -5 },
            { scale: 1, opacity: 1, rotation: 0, ease: "back.out(1.7)", scrollTrigger: triggerConfig }
          );
        } else if (config.type === 'blurIn') {
          gsap.fromTo(innerText,
            { filter: "blur(20px)", opacity: 0, scale: 1.5 },
            { filter: "blur(0px)", opacity: 1, scale: 1, ease: "power2.out", scrollTrigger: triggerConfig }
          );
        }

        // --- Shape Animations ---
        if (shape) {
          if (config.shape === 'circle') {
             // Animate the entire wrapper for the circle
             gsap.fromTo(shape, 
               { scale: 0, opacity: 0 }, 
               { scale: 1, opacity: 1, duration: 1, ease: "elastic.out(1, 0.7)", scrollTrigger: { ...triggerConfig, start: "left 85%" } }
             );
          } else if (config.shape === 'line') {
             gsap.fromTo(shape, 
               { scaleX: 0, transformOrigin: "left center" }, 
               { scaleX: 1, ease: "power3.inOut", scrollTrigger: { ...triggerConfig, end: "center 40%" } }
             );
          } else if (config.shape === 'square') {
             gsap.fromTo(shape,
               { rotation: 0, x: -50, opacity: 0 },
               { rotation: 180, x: 0, opacity: 0.5, ease: "power2.out", scrollTrigger: triggerConfig }
             );
          } else if (config.shape === 'cross') {
             gsap.fromTo(shape,
               { rotation: -90, scale: 0 },
               { rotation: 0, scale: 1, ease: "back.out(2)", scrollTrigger: triggerConfig }
             );
          }
        }

        // --- Exit Animation (Focus Effect) ---
        gsap.to(el, {
          opacity: 0.2,
          filter: "blur(5px)",
          scale: 0.9,
          scrollTrigger: {
            trigger: el,
            containerAnimation: scrollTween,
            start: "right 20%",
            end: "right -20%",
            scrub: 1,
          }
        });
      });

      // 3. Finale Section Animation
      gsap.utils.toArray('.finale-anim').forEach((el: any, i) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: '.finale-section',
            containerAnimation: scrollTween,
            start: "left 75%",
            toggleActions: "play none none reverse"
          },
          delay: i * 0.1
        });
      });

      // 4. Parallax Background Layers
      gsap.utils.toArray('.parallax-layer').forEach((layer: any, i) => {
        gsap.to(layer, {
          x: (i + 1) * -150, 
          ease: "none",
          scrollTrigger: {
            trigger: trigger,
            scrub: true,
          }
        });
      });

      // 5. Progress Bar
      gsap.fromTo('#progress-bar', 
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: trigger,
            scrub: 1,
            start: "top top",
            end: () => `+=${totalWidth}`
          }
        }
      );

  }, triggerRef.value); // Scope to container
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

<style scoped>
.writing-vertical-rl {
  writing-mode: vertical-rl;
}
.perspective-1000 {
  perspective: 1000px;
}
</style>
