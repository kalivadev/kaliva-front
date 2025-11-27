<template>
  <div class="mt-20 md:mt-20 w-full bg-[#F5F5F5]">
  <section ref="section" class="container py-10 font-secondary md:h-screen flex flex-col items-center justify-center">

    <h1 ref="headline"
      class="text-3xl md:text-[70px] font-bold text-center mx-auto md:leading-[80px] mt-20 md:mt-60 md:opacity-0 md:translate-y-10 min-h-[160px]">
      <p v-if="width > 768 ? showHeadline : true" ref="blurTextRef" class="flex flex-wrap justify-center"></p>
    </h1>

    <div class="w-full flex-1 relative min-h-[800px] mt-10 md:-mt-20">
      <ScrollStack ref="scrollStackRef" :controlled="true" :item-distance="80" :item-scale="0.05" :item-stack-distance="10">
        <ScrollStackItem v-for="(card, index) in cards" :key="index"
          :item-class-name="`flex flex-col justify-center items-center !h-[400px] shadow-lg transition-colors duration-500 ${index % 2 !== 0 ? 'bg-[#111] border border-white/10' : 'bg-white border border-black/10'}`">
          
          <div class="flex w-full h-full p-6 md:p-12 items-center justify-between" :class="index % 2 !== 0 ? 'flex-row-reverse' : 'flex-row'">
            
            <!-- Text Side -->
            <div class="flex flex-col justify-between h-full w-full md:w-2/3" :class="index % 2 !== 0 ? 'items-end text-right' : 'items-start text-left'">
               <h1 class="font-tertiary text-4xl md:text-[80px] leading-none" :class="index % 2 !== 0 ? 'text-white/50' : 'text-black/20'">
                 0{{ index + 1 }}
               </h1>
               <h1 class="mt-4 md:mt-10 leading-tight text-2xl md:text-4xl max-w-[400px]" :class="index % 2 !== 0 ? 'text-white' : 'text-black'">
                 <span class="font-bold">mieux</span> {{ card }}
               </h1>
            </div>

            <!-- Icon Side -->
            <div class="hidden md:flex w-[300px] h-[300px] items-center justify-center flex-shrink-0">
                <!-- Icon Noir (for White bg / index even) -->
                <svg v-if="index % 2 === 0" viewBox="0 0 325 325" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
                    <g :clip-path="`url(#clip_${index})`">
                    <path d="M276.624 0H48.0486C21.5121 0 0 21.5121 0 48.0486V276.624C0 303.16 21.5121 324.672 48.0486 324.672H276.624C303.16 324.672 324.672 303.16 324.672 276.624V48.0486C324.672 21.5121 303.16 0 276.624 0Z" :fill="`url(#paint_${index})`"/>
                    <path d="M145.287 231.052L82.6388 158.704L144.032 92.3652H115.932L60.1162 153.098V92.3652H38.207V232.305H60.1162V165.759L116.978 231.052H145.287Z" fill="white"/>
                    <path d="M286.462 231.629L231.938 93.3496H211.002L155.691 231.629H180.182L222.295 123.99L261.969 231.629H286.462Z" fill="white"/>
                    </g>
                    <defs>
                    <linearGradient :id="`paint_${index}`" x1="162.336" y1="324.672" x2="162.336" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#333333"/>
                    <stop offset="1"/>
                    </linearGradient>
                    <clipPath :id="`clip_${index}`">
                    <rect width="324.672" height="324.672" fill="white"/>
                    </clipPath>
                    </defs>
                </svg>

                <!-- Icon Blanc (for Black bg / index odd) -->
                <svg v-else viewBox="0 0 325 325" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
                    <path d="M48.0479 2H276.622C302.054 2.00015 322.67 22.6164 322.67 48.0479V276.622C322.67 302.054 302.054 322.67 276.622 322.67H48.0479C22.6164 322.67 2.00015 302.054 2 276.622V48.0479C2.00021 22.6164 22.6164 2.00021 48.0479 2Z" stroke="white" stroke-width="4"/>
                    <path d="M144.845 233.514L79.8368 158.44L143.543 89.5996H114.383L56.4627 152.623V89.5996H33.7305V234.816H56.4627V165.762L115.47 233.514H144.845Z" fill="white"/>
                    <path d="M291.337 234.112L234.757 90.6211H213.032L155.637 234.112H181.053L224.752 122.417L265.922 234.112H291.337Z" fill="white"/>
                </svg>
            </div>
          </div>
        </ScrollStackItem>
      </ScrollStack>
    </div>

  </section>

  <div ref="aboutWrapper" class="flex flex-col items-center justify-center w-full min-h-screen">
    <Badge ref="badge" class="rounded-full md:h-16 px-10 md:!text-3xl mx-auto flex md:translate-y-10 mt-10 md:mt-0 text-2xl">
      à propos de <span class="font-dancuq">KALIVA</span>
    </Badge>

    <section ref="bgSection" class="md:container flex items-center justify-center">
      <div
        class="mt-10 md:mt-[50px] m-2 md:mx-0 rounded-3xl w-full bg-[url('/homepage/section3-bg.png')] bg-cover bg-no-repeat h-full py-20 md:py-0 md:h-[618px] flex items-center justify-center md:scale-95">
        
        <h1 ref="aboutTextRef"
          class="text-muted-foreground text-2xl px-2 md:text-5xl max-w-6xl text-center md:leading-[60px]">
          <span class="font-bold font-dancuq">KALIVA</span> est né d'une idée simple : connecter
          directement les propriétaires et les investisseurs sérieux, sans
          intermédiaire, sans pourcentage, et sans perte de valeur.
        </h1>
      </div>
    </section>
  </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Motion } from "motion-v";
import SheildIcon from "~/components/icons/SheildIcon.vue";
import BlurText from "~/components/BlurText/BlurText.vue";
import ScrollStack, { ScrollStackItem } from "~/components/ScrollStack/ScrollStack.vue";
import { useWindowSize } from '@vueuse/core'

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const badge = ref(null);
const headline = ref(null);
const bgSection = ref(null);
const aboutWrapper = ref(null);
const aboutTextRef = ref(null);
const scrollStackRef = ref(null);
const blurTextRef = ref(null);
const showHeadline = ref(false)
const { width, height } = useWindowSize()

const cards = ref([
  "qu'un système opaque, long et coûteux.",
  "qu'une commission calculée sur votre succès.",
  "qu'une simple vitrine digitale sans sélection.",
]);

// Create blur text animation manually with support for styled words
const createBlurText = () => {
  if (!blurTextRef.value || !showHeadline.value) return;
  
  const text = "chez KALIVA, nous pensons que l'immobilier mérite mieux.";
  const words = text.split(" ");
  
  // Clear existing content
  blurTextRef.value.innerHTML = "";
  
  // Create word elements with animation
  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.style.display = "inline-block";
    span.style.willChange = "transform, filter, opacity";
    span.style.filter = "blur(10px)";
    span.style.opacity = "0";
    span.style.transform = "translateY(-50px)";
    
    // Add font-dancuq class to KALIVA
    if (word.includes("KALIVA")) {
      span.classList.add("font-dancuq");
    }
    
    span.textContent = word;
    blurTextRef.value.appendChild(span);
    
    // Add space after word (except last)
    if (index < words.length - 1) {
      const space = document.createTextNode("\u00A0");
      blurTextRef.value.appendChild(space);
    }
    
    // Animate each word
    setTimeout(() => {
      gsap.to(span, {
        filter: "blur(5px)",
        opacity: 0.5,
        y: 5,
        duration: 0.175,
        ease: "power2.out",
        onComplete: () => {
          gsap.to(span, {
            filter: "blur(0px)",
            opacity: 1,
            y: 0,
            duration: 0.175,
            ease: "power2.out",
          });
        }
      });
    }, index * 200);
  });
};

onMounted(() => {
  // Main section animation

  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {


    const tl = gsap.timeline({
      scrollTrigger: {
        pinnedContainer: section.value,
        trigger: section.value,
        start: "top top",
        end: "+=1000",
        scrub: true,
        pin: true,
        onUpdate: (self) => {
          if (scrollStackRef.value) {
            scrollStackRef.value.handleScroll(self.progress * 1000);
          }
        },
      },
    });

    // Separate animation for Badge and Headline (No Scrub)
    const introTl = gsap.timeline({
      scrollTrigger: {
        trigger: section.value,
        start: "top 60%", // Starts when section is partially visible
        toggleActions: "play none none reverse",
      }
    });

    introTl.to(badge.value?.$el, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.out",
    })
    .to(
      headline.value,
      {
        y: 0, opacity: 1, duration: 0.6, ease: "power2.out", onStart: () => {
          showHeadline.value = true;
          setTimeout(createBlurText, 50);
        },
        onReverseComplete: () => {
          showHeadline.value = false;
          if (blurTextRef.value) {
            blurTextRef.value.innerHTML = "";
          }
        },
      },
      "-=0.4"
    );


    // === Text split + letter animation for aboutTextRef ===
    const aboutText = aboutTextRef.value;
    if (aboutText) {
      const text = aboutText.textContent?.trim() || "";
      const hasProcessed = aboutText.querySelector(".letter");

      if (!hasProcessed) {
        // Replace content with wrapped spans, keeping font-dancuq on KALIVA
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = aboutText.innerHTML;
        const kalivaSpan = tempDiv.querySelector('.font-dancuq');
        
        aboutText.innerHTML =
          text
            .split(" ")
            .map(
              (word, idx) => {
                const wordClass = word === "KALIVA" ? 'word font-dancuq' : 'word';
                return `<span class="${wordClass}" style="will-change: opacity; display: inline-block;">${word
                  .split("")
                  .map(
                    (letter) =>
                      `<span class="letter text-white" style="will-change: opacity; display: inline-block;">${letter}</span>`
                  )
                  .join("")}</span>`
              }
            )
            .join(" ") + " ";

        const letters = aboutText.querySelectorAll(".letter");
        gsap.set(letters, { opacity: 0.2 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: aboutWrapper.value,
              start: "top top",
              end: "+=1500",
              scrub: true,
              pin: true,
            },
          })
          .to(letters, {
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power2.out",
          });
      }
    }

  })
  
  // Mobile: Create blur text immediately
  if (width.value <= 768) {
    showHeadline.value = true;
    setTimeout(createBlurText, 50);
  }
});
</script>