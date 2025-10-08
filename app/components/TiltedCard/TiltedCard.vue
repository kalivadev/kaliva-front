<!--
	Installed from https://vue-bits.dev/ui/
-->

<template>
  <figure
      ref="cardRef"
      class="relative w-full !h-full [perspective:800px] flex flex-col items-center justify-center"
      :style="{
      height: containerHeight,
      width: containerWidth,
    }"
      @mousemove="handleMouse"
      @mouseenter="handleMouseEnter"
      @mouseleave="handleMouseLeave"
  >
    <Motion
        tag="div"
        class="relative [transform-style:preserve-3d] !h-full"
        :animate="{
        rotateX: rotateXValue,
        rotateY: rotateYValue,
        scale: scaleValue
      }"
        :transition="springTransition"
    >
      <slot></slot>
    </Motion>
  </figure>
</template>

<script setup lang="ts">
import {ref, computed, useTemplateRef} from "vue";
import {Motion} from "motion-v";

interface TiltedCardProps {
  altText?: string;
  captionText?: string;
  containerHeight?: string;
  containerWidth?: string;
  scaleOnHover?: number;
  rotateAmplitude?: number;
  showMobileWarning?: boolean;
  showTooltip?: boolean;
  overlayContent?: boolean;
  displayOverlayContent?: boolean;
}

const props = withDefaults(defineProps<TiltedCardProps>(), {
  altText: "Tilted card image",
  captionText: "",
  containerHeight: "auto",
  containerWidth: "100%",
  scaleOnHover: 1.1,
  rotateAmplitude: 14,
  showMobileWarning: true,
  showTooltip: true,
  overlayContent: false,
  displayOverlayContent: false,
});

const cardRef = useTemplateRef<HTMLElement>("cardRef");
const xValue = ref(0);
const yValue = ref(0);
const rotateXValue = ref(0);
const rotateYValue = ref(0);
const scaleValue = ref(1);
const opacityValue = ref(0);
const rotateFigcaptionValue = ref(0);
const lastY = ref(0);

const springTransition = computed(() => ({
  type: "spring" as const,
  damping: 30,
  stiffness: 100,
  mass: 2,
}));

const tooltipTransition = computed(() => ({
  type: "spring" as const,
  damping: 30,
  stiffness: 350,
  mass: 1,
}));

function handleMouse(e: MouseEvent) {
  if (!cardRef.value) return;

  const rect = cardRef.value.getBoundingClientRect();
  const offsetX = e.clientX - rect.left - rect.width / 2;
  const offsetY = e.clientY - rect.top - rect.height / 2;

  const rotationX = (offsetY / (rect.height / 2)) * -props.rotateAmplitude;
  const rotationY = (offsetX / (rect.width / 2)) * props.rotateAmplitude;

  rotateXValue.value = rotationX;
  rotateYValue.value = rotationY;

  xValue.value = e.clientX - rect.left;
  yValue.value = e.clientY - rect.top;

  const velocityY = offsetY - lastY.value;
  rotateFigcaptionValue.value = -velocityY * 0.6;
  lastY.value = offsetY;
}

function handleMouseEnter() {
  scaleValue.value = props.scaleOnHover;
  opacityValue.value = 1;
}

function handleMouseLeave() {
  opacityValue.value = 0;
  scaleValue.value = 1;
  rotateXValue.value = 0;
  rotateYValue.value = 0;
  rotateFigcaptionValue.value = 0;
}
</script>
