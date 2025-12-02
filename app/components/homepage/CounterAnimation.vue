<template>
  <div class="lg:mt-25">
    <section
    ref="section2"
    class="relative w-screen min-h-screen font-secondary flex flex-col py-20 overflow-hidden"
  >
    <!-- Background full screen -->
    <div
      class="absolute inset-0 -z-10 bg-[url('/homepage/bg-gray.png')] bg-cover bg-center bg-no-repeat"
    ></div>

    <!-- Contenu centré -->
    <div class="container h-full flex flex-col lg:mt-20 mt-10">
      <ScrollVelocity
        :texts="['']"
        :velocity="20"
        :damping="50"
        :stiffness="400"
        :velocity-mapping="{ input: [0, 1000], output: [0, 5] }"
        parallax-class-name="custom-parallax"
        scroller-class-name="custom-scroller"
      >
        <template #icon>
          <FullLogo class="h-16 md:h-34 w-auto mx-8" />
        </template>
      </ScrollVelocity>

      <!-- Stats -->
      <div
        ref="statsRow"
        class="grid md:grid-cols-3 border-y-8 md:h-[218px] text-center border-muted-foreground/20 mt-10 py-10 gap-10 md:gap-0"
      >
        <!-- Counter 1 -->
        <div ref="counter1" class="opacity-0 translate-y-10 text-center">
          <template v-if="showCounter1">
            <div
              class="flex items-center text-6xl mb-6 font-bold mx-auto justify-center"
            >
              <CountUp
                :from="0"
                :to="98"
                separator=","
                direction="up"
                :duration="1"
                :delay="0"
                :start-when="true"
              />
              %
            </div>
            <h6 class="text-2xl font-semibold text-center">
              Taux de validation
            </h6>
          </template>
        </div>

        <!-- Counter 2 -->
        <div ref="counter2" class="opacity-0 translate-y-10 text-center">
          <template v-if="showCounter2">
            <div
              class="flex items-center text-6xl mb-6 font-bold mx-auto justify-center"
            >
              <CountUp
                :from="0"
                :to="24"
                separator=","
                direction="up"
                :duration="1"
                :delay="0"
                :start-when="true"
              />
              h
            </div>
            <h6 class="text-2xl font-semibold text-center">Délai moyen</h6>
          </template>
        </div>

        <!-- Counter 3 -->
        <div ref="counter3" class="opacity-0 translate-y-10 text-center">
          <template v-if="showCounter3">
            <div
              class="flex items-center text-6xl mb-6 font-bold mx-auto justify-center"
            >
              <CountUp
                :from="0"
                :to="100"
                separator=","
                direction="up"
                :duration="1"
                :delay="0"
                :start-when="true"
              />
              %
            </div>
            <h6 class="text-2xl font-semibold text-center">
              Transactions sécurisées
            </h6>
          </template>
        </div>
      </div>

      <ScrollVelocity2
        class-name="mt-10"
        :texts="['rejoignez-nous          |']"
        :velocity="20"
        :damping="50"
        :stiffness="400"
        :velocity-mapping="{ input: [0, 1000], output: [0, 5] }"
        parallax-class-name="custom-parallax"
        scroller-class-name="custom-scroller"
      />
    </div>
  </section>
  </div>
</template>
<script setup>
import CountUp from "~/components/CountUp/CountUp.vue";
import SplitText from "~/components/SplitText/SplitText.vue";
import ScrollVelocity from "~/components/ScrollVelocity/ScrollVelocity.vue";
import ScrollVelocity2 from "~/components/ScrollVelocity/ScrollVelocity2.vue";
import FullLogo from "~/components/icons/FullLogo.vue";
import gsap from "gsap";


const section2 = ref(null)
const counter1 = ref(null)
const counter2 = ref(null)
const counter3 = ref(null)
const showCounter1 = ref(false)
const showCounter2 = ref(false)
const showCounter3 = ref(false)

onMounted(() => {
  const mm = gsap.matchMedia();

  // mm.add("(min-width: 768px)", () => {
  animateSection2()
  // })
})

const animateSection2 = () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section2.value,
      start: "top top",
      end: "+=1600",
      scrub: 1.5,
      pin: true,
    },
  });

  tl.to(counter1.value, {
    opacity: 1,
    translateY: 0,
    duration: 0.3,
    onStart: () => (showCounter1.value = true),
    onReverseComplete: () => (showCounter1.value = false)
  }).to(counter2.value, {
    opacity: 1,
    translateY: 0,
    duration: 0.3,
    onStart: () => (showCounter2.value = true),
    onReverseComplete: () => (showCounter2.value = false)
  })
      .to(counter3.value, {
        opacity: 1,
        translateY: 0,
        duration: 0.3,
        onStart: () => (showCounter3.value = true),
        onReverseComplete: () => (showCounter3.value = false)
      }).to(counter3.value, {

    duration: 1,

  })
}

</script>
