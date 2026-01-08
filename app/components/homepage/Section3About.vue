<template>
  <div ref="aboutWrapper" class="flex flex-col items-center justify-center w-full min-h-screen border border-transparent bg-white relative overflow-hidden">
    <BackgroundPattern />

    <NotableBadge class="mx-auto mt-10 md:mt-0 relative z-10">
      <span class="text-xs font-bold tracking-[0.25em] text-slate-400">
        notre <span class="font-dancuq text-slate-900 text-xl uppercase">ADN</span>
      </span>
    </NotableBadge>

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
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NotableBadge from "../NotableBadge.vue";
import BackgroundPattern from "~/components/homepage/BackgroundPattern.vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const aboutWrapper = ref(null);
// badge ref removed
const bgSection = ref(null);
const aboutTextRef = ref(null);

onMounted(() => {
  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {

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

});
</script>
