<template>
  <button
      ref="buttonRef"
      class="inline-flex cursor-target cursor-pointer relative overflow-hidden items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive"
      :class="cn(buttonVariants({ variant, size }), props.class)"
      :type="type"
  >
    <span
        ref="flairRef"
        class="absolute inset-0 pointer-events-none"
        style="transform: scale(0); transform-origin: 0 0; will-change: transform"
    >
      <span
          :class="cn('absolute block bg-white rounded-full pointer-events-none', flairClass)"
          style="left: 0; top: 0; transform: translate(-50%, -50%); width: 170%; aspect-ratio: 1/1"
      ></span>
    </span>

    <span class="relative text-center transition-colors duration-50 flex items-center gap-2">
      <slot></slot>
    </span>
  </button>
</template>

<script setup>
import gsap from 'gsap';
import { cn } from "@/lib/utils"
import { buttonVariants } from "~/components/ui/button/index.js"


const props = defineProps({
  variant: {type: null, required: false},
  size: {type: null, required: false},
  class: {type: null, required: false},
  loading: {type: Boolean, required: false},
  type: {type: String, default: 'button'},
  flairClass: {type: null}
})


const buttonRef = ref(null);
const flairRef = ref(null);
let xSet = null;
let ySet = null;

const getXY = (e) => {
  const {left, top, width, height} = buttonRef.value.getBoundingClientRect();

  const xTransformer = gsap.utils.pipe(
      gsap.utils.mapRange(0, width, 0, 100),
      gsap.utils.clamp(0, 100)
  );

  const yTransformer = gsap.utils.pipe(
      gsap.utils.mapRange(0, height, 0, 100),
      gsap.utils.clamp(0, 100)
  );

  return {
    x: xTransformer(e.clientX - left),
    y: yTransformer(e.clientY - top)
  };
};

const handleMouseEnter = (e) => {
  const {x, y} = getXY(e);
  xSet(x);
  ySet(y);

  gsap.to(flairRef.value, {
    scale: 1,
    duration: 0.7,
    ease: "power2.out"
  });
};

const handleMouseLeave = (e) => {
  const {x, y} = getXY(e);
  gsap.killTweensOf(flairRef.value);

  gsap.to(flairRef.value, {
    xPercent: x > 90 ? x + 20 : x < 10 ? x - 20 : x,
    yPercent: y > 90 ? y + 20 : y < 10 ? y - 20 : y,
    scale: 0,
    duration: 0.3,
    ease: "power2.out"
  });
};

const handleMouseMove = (e) => {
  const {x, y} = getXY(e);

  gsap.to(flairRef.value, {
    xPercent: x,
    yPercent: y,
    duration: 0.4,
    ease: "power2"
  });
};

onMounted(() => {
  xSet = gsap.quickSetter(flairRef.value, "xPercent");
  ySet = gsap.quickSetter(flairRef.value, "yPercent");

  buttonRef.value.addEventListener("mouseenter", handleMouseEnter);
  buttonRef.value.addEventListener("mouseleave", handleMouseLeave);
  buttonRef.value.addEventListener("mousemove", handleMouseMove);
});

onUnmounted(() => {
  if (buttonRef.value) {
    buttonRef.value.removeEventListener("mouseenter", handleMouseEnter);
    buttonRef.value.removeEventListener("mouseleave", handleMouseLeave);
    buttonRef.value.removeEventListener("mousemove", handleMouseMove);
  }
});


</script>

