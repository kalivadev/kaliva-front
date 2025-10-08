<template>
  <section ref="section2" class="container py-20 font-secondary h-screen flex justify-around flex-col">
    <ScrollVelocity
        :texts="['rejoindre KALIVA']"
        :velocity="50"
        :damping="50"
        :stiffness="400"
        :velocity-mapping="{ input: [0, 1000], output: [0, 5] }"
        parallax-class-name="custom-parallax"
        scroller-class-name="custom-scroller"
    />
    <div ref="statsRow"
         class="grid grid-cols-3 border-y-8 h-[218px] text-center border-muted-foreground/20 mt-10 py-10">
      <div ref="counter1" class="opacity-0 translate-y-10 text-center">
        <template v-if="showCounter1">
          <div class="flex items-center text-6xl mb-6 font-bold mx-auto justify-center">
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
          <SplitText
              text="Taux de validation"
              class-name="text-2xl font-semibold text-center"
              :delay="100"
              :duration="0.4"
              ease="power3.out"
              split-type="chars"
              :from="{ opacity: 0, y: 20 }"
              :to="{ opacity: 1, y: 0 }"
              :threshold="0.9"
              root-margin="-100px"
              text-align="center"
          />
        </template>
      </div>

      <div ref="counter2" class="opacity-0 translate-y-10 text-center">
        <template v-if="showCounter2">
          <div class="flex items-center text-6xl mb-6 font-bold mx-auto justify-center">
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
          <SplitText
              text="Délai moyen"
              class-name="text-2xl font-semibold text-center"
              :delay="100"
              :duration="0.4"
              ease="power3.out"
              split-type="chars"
              :from="{ opacity: 0, y: 20 }"
              :to="{ opacity: 1, y: 0 }"
              :threshold="0.9"
              root-margin="-100px"
              text-align="center"
          />
        </template>
      </div>

      <div ref="counter3" class="opacity-0 translate-y-10 text-center">
        <template v-if="showCounter3">
          <div class="flex items-center text-6xl mb-6 font-bold mx-auto justify-center">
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
          <SplitText
              text="Transactions sécurisées"
              class-name="text-2xl font-semibold text-center"
              :delay="100"
              :duration="0.4"
              ease="power3.out"
              split-type="chars"
              :from="{ opacity: 0, y: 20 }"
              :to="{ opacity: 1, y: 0 }"
              :threshold="0.9"
              root-margin="-100px"
              text-align="center"
          />
        </template>
      </div>
    </div>
    <ScrollVelocity
        :texts="['rejoindre KALIVA']"
        :velocity="50"
        :damping="50"
        :stiffness="400"
        :velocity-mapping="{ input: [0, 1000], output: [0, 5] }"
        parallax-class-name="custom-parallax"
        scroller-class-name="custom-scroller"
    />
  </section>
</template>
<script setup>
import CountUp from "~/components/CountUp/CountUp.vue";
import SplitText from "~/components/SplitText/SplitText.vue";
import ScrollVelocity from "~/components/ScrollVelocity/ScrollVelocity.vue";
import gsap from "gsap";


const section2 = ref(null)
const counter1 = ref(null)
const counter2 = ref(null)
const counter3 = ref(null)
const showCounter1 = ref(false)
const showCounter2 = ref(false)
const showCounter3 = ref(false)

onMounted(() => {
  animateSection2()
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
