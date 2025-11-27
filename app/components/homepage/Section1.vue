<template>
  <section data-overlap-previous="" class="md:mt-[40svh]"></section>

  <section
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

        <div
          class="branding-head mx-auto flex flex-col items-center absolute top-0 bg-white w-full py-10 md:py-0 md:h-screen z-10 border border-gray-200 rounded-3xl"
          style="translate: none; rotate: none; scale: none; transform: translate(0px, 0px);"
        >
          <div class="flex flex-col items-center gap-6 mt-20 mb-20">
            <div class="branding-head-wrap text-3xl md:text-9xl font-bold text-center md:mt-40 ">
              <div class="heading-wrap">les meilleures opportunités</div>
              <div class="heading-wrap">sont invisibles.</div>
            </div>

            <p class="text-center md:text-[32px]">
              <span class="font-dancuq">KALIVA</span> est le cercle privé qui vous donne accès au <br />
              marché immobilier caché.
            </p>

            <NuxtLink to="/signup">
              <GsapButton
                variant="outlined"
                class="!rounded-full md:h-16 px-10 md:!text-3xl !border border-black bg-gradient-to-b from-black to-[#333] hover:text-black"
                type="submit"
              >
                rejoindre <span class="font-dancuq">KALIVA</span>
              </GsapButton>
            </NuxtLink>
          </div>
        </div>

      </div>
    </div>

    <div class="content text-black opacity-1">
      <div class="text-4xl text-center">
        <span class="font-dancuq">KALIVA</span> est le cercle privé qui vous donne accès au
      </div>
      <div class="text-4xl text-center">
        marché immobilier caché.
      </div>
    </div>

    <div class="g_section-overlay" style="opacity: 0.3687;"></div>
  </section>
</template>

<script setup lang="ts">
import {onMounted, ref} from "vue";
import {gsap} from "gsap";
import LightRays from "../LightRays/LightRays.vue";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import GsapButton from "~/components/common/GsapButton.vue";

const {width, height} = useWindowSize()

gsap.registerPlugin(ScrollTrigger);


onMounted(() => {

  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {

    gsap
        .timeline({
          scrollTrigger: {
            trigger: '.section.is-branding', start: "top top", end: "80% bottom", scrub: 1,
          },
        })
        .fromTo(".branding-head", {scale: 0.55}, {scale: 1})
        .fromTo(".branding-head-wrap", {scale: 1.6, fontSize: '40px'}, {scale: 1, fontSize: '70px'}, 0.0);

    gsap
        .timeline({
          scrollTrigger: {
            trigger: '.section.is-branding', start: "10% top", end: "80% bottom", scrub: 1,
          },
        })

    initSectionOverlap()
  })

});


const initSectionOverlap = () => {
  gsap.utils.toArray("[data-overlap-previous]").forEach((e) => {
    const t = e.previousElementSibling;
    if (!t) return;
    const r = document.createElement("div");
    (r.className = "g_section-overlay"), t.appendChild(r);
    const o = () => window.innerHeight / 4,
        a = gsap.timeline({
          scrollTrigger: {
            trigger: e,
            start: "top bottom",
            end: "top top",
            scrub: !0,
            onRefresh: (e) => {
              e.end = `bottom+=${o()}px top`;
            },
          },
        });
    a.to(
        t,
        {
          y: () => o(),
          rotate: 0.001,
          ease: "none",
        },
        0
    ),
        a.to(
            r,
            {
              opacity: 0.5,
              ease: "none",
            },
            0
        ),
        ScrollTrigger.create({
          trigger: e,
          start: "top bottom",
          end: "top top",
          onEnter: () => {
            gsap.set(e, {
              zIndex: 1,
            }),
                gsap.set(t, {
                  zIndex: 0,
                });
          },
          onLeaveBack: () => {
            gsap.set(e, {
              zIndex: "auto",
            }),
                gsap.set(t, {
                  zIndex: "auto",
                });
          },
        });
  });
}

</script>
