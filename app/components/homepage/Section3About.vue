<template>
  <div ref="aboutWrapper" class="flex flex-col items-center justify-center w-full py-16 md:py-0 md:min-h-screen border border-transparent bg-white relative">
    <BackgroundPattern />

    <NotableBadge class="mx-auto mt-10 md:mt-0 relative z-10">
      <span class="text-xs font-bold tracking-[0.25em] text-slate-400">
        notre <span class="font-dancuq text-slate-900 text-xl uppercase">ADN</span>
      </span>
    </NotableBadge>

    <section ref="bgSection" class="relative z-10 w-full md:container flex items-center justify-center px-4 md:px-0">
      <div
        class="mt-8 md:mt-[50px] rounded-3xl w-full bg-[#1a1a1a] bg-[url('/homepage/section3-bg.png')] bg-cover bg-center bg-no-repeat min-h-[500px] md:min-h-0 md:h-[618px] flex items-center justify-center md:scale-95 p-8 py-12 md:py-0 md:p-0">

        <h1 ref="aboutTextRef"
          class="text-white text-[28px] leading-[38px] md:text-5xl max-w-6xl text-center md:leading-[60px]">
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

  // Fonction partagée pour splitter le texte en lettres animables
  const splitAndAnimate = (aboutText, scrollTriggerConfig) => {
    const text = aboutText.textContent?.trim() || "";
    const hasProcessed = aboutText.querySelector(".letter");
    if (hasProcessed) return;

    aboutText.innerHTML =
      text
        .split(" ")
        .map((word) => {
          const wordClass = word === "KALIVA" ? "word font-dancuq font-bold" : "word";
          return `<span class="${wordClass}" style="display: inline-block;">${word
            .split("")
            .map(
              (letter) =>
                `<span class="letter text-white" style="will-change: opacity; display: inline-block;">${letter}</span>`
            )
            .join("")}</span>`;
        })
        .join(" ") + " ";

    const letters = aboutText.querySelectorAll(".letter");
    gsap.set(letters, { opacity: 0.2 });

    gsap
      .timeline({ scrollTrigger: scrollTriggerConfig })
      .to(letters, {
        opacity: 1,
        duration: 1,
        stagger: 0.05,
        ease: "power2.out",
      });
  };

  // === Mobile : même animation mais sans pin ===
  mm.add("(max-width: 767px)", () => {
    const aboutText = aboutTextRef.value;
    if (aboutText) {
      splitAndAnimate(aboutText, {
        trigger: aboutWrapper.value,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 1,
      });
    }
  });

  // === Desktop : animation avec pin ===
  mm.add("(min-width: 768px)", () => {
    const aboutText = aboutTextRef.value;
    if (aboutText) {
      splitAndAnimate(aboutText, {
        trigger: aboutWrapper.value,
        start: "top top",
        end: "+=1500",
        scrub: true,
        pin: true,
      });
    }
  });

});

</script>
