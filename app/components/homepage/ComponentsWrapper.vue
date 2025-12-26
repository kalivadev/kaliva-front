<template>
    <Section1 />
    <Section3Headline />
    <Section3 />
    <Section3About id="about" />
    <Section4Hero />
    <Section4 />
    <Section4Mission />
    <CounterAnimation />
    <Section6 id="investors" />
    <Section6Features />
    <Section7 />
    <Section8 />
    <Section9 />
    <Section10Hero id="owners" />
    <Section10 />
    <Section11 />
    <Section11Final />
    <Section12 />
</template>

<script setup>
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (process.client) {
    gsap.registerPlugin(ScrollTrigger)
}

// onUnmounted(() => {
//   ScrollTrigger.getAll().forEach(trigger => trigger.kill());
// })


</script>
