<template>
  <section ref="sectionRef" class="w-full md:mt-20 py-20 bg-[#111111] overflow-hidden">
    <div class="grid md:grid-cols-2 max-w-7xl mx-auto px-4 md:px-0">
      <!-- LEFT (Pinned) -->
      <div
        ref="leftPanelRef"
        class="border-8 md:border-r-0 border-[#e3e3e3] rounded-4xl md:rounded-tr-none md:rounded-br-none p-10 h-[560px] flex flex-col justify-between bg-[#111111] text-white"
      >
        <div>
          <TextReveal 
            text="investir," 
            className="text-4xl" 
          />
          <TextReveal 
            text="ce n'est pas négocier !" 
            className="text-4xl" 
          />
          <TextReveal 
            text="c'est décider." 
            className="text-4xl font-bold" 
          />
        </div>

        <div class="mt-auto">
          <div class="flex items-center gap-2">
             <TextReveal text="avec" className="text-[20px]" />
             <TextReveal text="KALIVA," className="text-[20px] font-dancuq" />
          </div>
          <TextReveal text="concentrez-vous sur" className="text-[20px]" />
          <TextReveal text="ce qui compte :" className="text-[20px]" />
        </div>
      </div>

      <!-- RIGHT (Scroll content) -->
      <div ref="rightPanelRef">
        <div
          v-for="(step, i) in steps"
          :key="i"
          class="border-8 border-[#e3e3e3] rounded-4xl md:rounded-tl-none md:rounded-bl-none p-10 h-[560px] flex flex-col justify-center items-start gap-4 bg-[#111111] text-white mt-10 md:mt-0"
        >
          <TextReveal 
            :text="step.num" 
            className="text-[120px] md:text-[150px] leading-[0.8] text-[#222222] font-black tracking-tighter"
          />
          
          <TextReveal 
            :text="step.title" 
            className="md:text-6xl text-4xl font-bold text-start"
          />

          <NuxtLink to="https://app.kaliva.ch/register" v-if="i === 2" target="_blank" class="mt-6">
            <CapsuleTokenButton
              :ref="(el) => updateCtaRef(el)"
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
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TextReveal from './TextReveal.vue';
import CapsuleTokenButton from '@/components/buttons/CapsuleTokenButton.vue';

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  { num: "01", title: "détectez la bonne opportunité" },
  { num: "02", title: "décidez avec toutes les cartes en mains" },
  { num: "03", title: "optimisez vos rendements" },
];

const sectionRef = ref(null);
const leftPanelRef = ref(null);
const rightPanelRef = ref(null);
const ctaRef = ref(null);

const updateCtaRef = (el) => {
  if (el) ctaRef.value = el.$el || el;
};

const scrollToAdvisor = () => {
    const el = document.getElementById('advisor');
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
};

let ctx;

onMounted(() => {
    ctx = gsap.context(() => {
      // 1. Left Panel Initial Animations
      const leftChars = leftPanelRef.value?.querySelectorAll('.char-reveal');
      if (leftChars?.length) {
        gsap.fromTo(leftChars,
          { y: 80, opacity: 0, rotate: 2, filter: 'blur(10px)' },
          { 
            y: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', 
            stagger: 0.02, duration: 1.2, ease: "power4.out",
            scrollTrigger: {
              trigger: sectionRef.value,
              start: "top 75%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }

      // 2. Right Panel Step Animations
      const stepElements = Array.from(rightPanelRef.value?.children || []);
      stepElements.forEach((stepEl, index) => {
        const stepChars = stepEl.querySelectorAll('.char-reveal');
        
        if (stepChars.length > 0) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stepEl,
              start: "top 65%",
              toggleActions: "play none none reverse"
            }
          });

          tl.fromTo(stepChars,
            { y: 80, opacity: 0, rotate: 2, filter: 'blur(10px)' },
            { y: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', stagger: 0.01, duration: 1.2, ease: "power4.out" }
          );

          // Animate CTA in final step
          if (index === 2 && ctaRef.value) {
            tl.fromTo(ctaRef.value,
              { scale: 0.8, opacity: 0, y: 20 },
              { scale: 1, opacity: 1, y: 0, duration: 1, ease: "elastic.out(1, 0.75)" },
              "-=0.8"
            );
          }
        }
      });

      // 3. Pinning Logic
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        if (!sectionRef.value || !leftPanelRef.value || !rightPanelRef.value) return;

        ScrollTrigger.create({
          trigger: sectionRef.value,
          start: "top top",
          end: () => `+=${rightPanelRef.value.scrollHeight - leftPanelRef.value.offsetHeight}`,
          pin: leftPanelRef.value,
          pinSpacing: false,
          scrub: false,
        });
      });
    }, sectionRef.value); // Scope to sectionRef
});

onUnmounted(() => {
    ctx && ctx.revert();
});
</script>