<!-- TargetCursor.vue -->
<script setup lang="ts">
import {gsap} from "gsap";
import {onMounted, onBeforeUnmount, ref, useTemplateRef, watch} from "vue";


interface TargetCursorProps {
  targetSelector?: string;
  spinDuration?: number;
  hideDefaultCursor?: boolean;
}

const props = withDefaults(defineProps<TargetCursorProps>(), {
  targetSelector: ".cursor-target",
  spinDuration: 2,
  hideDefaultCursor: true,
});

const cursorRef = useTemplateRef("cursorRef");
const innerDotRef = useTemplateRef("innerDotRef");
const cornersRef = ref<NodeListOf<HTMLDivElement> | null>(null);
const spinTl = ref<gsap.core.Timeline | null>(null);

const constants = {
  borderWidth: 3,
  cornerSize: 12,
  parallaxStrength: 0.00005,
};

const moveCursor = (x: number, y: number) => {
  if (!cursorRef.value) return;
  gsap.to(cursorRef.value, {
    x,
    y,
    duration: 0.1,
    opacity: 1,
    ease: "power3.out",
  });
};

let cleanupAnimation: () => void = () => {
};

const setupAnimation = () => {
  if (!cursorRef.value) return;
  const originalCursor = document.body.style.cursor;
  if (props.hideDefaultCursor) {
    document.body.style.cursor = "none";
  }

  const cursor = cursorRef.value;
  const innerDot = innerDotRef.value;
  cornersRef.value = cursor.querySelectorAll<HTMLDivElement>(".target-cursor-corner");

  let activeTarget: Element | null = null;
  let currentTargetMove: ((ev: Event) => void) | null = null;
  let currentLeaveHandler: (() => void) | null = null;
  let isAnimatingToTarget = false;
  let resumeTimeout: ReturnType<typeof setTimeout> | null = null;

  const cleanupTarget = (target: Element) => {
    if (currentTargetMove) target.removeEventListener("mousemove", currentTargetMove);
    if (currentLeaveHandler) target.removeEventListener("mouseleave", currentLeaveHandler);
    currentTargetMove = null;
    currentLeaveHandler = null;
  };

  gsap.set(cursor, {
    xPercent: -50,
    yPercent: -50,
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    opacity: 0,
    display: "block",
  });

  const createSpinTimeline = () => {
    if (spinTl.value) spinTl.value.kill();
    spinTl.value = gsap.timeline({repeat: -1}).to(cursor, {
      rotation: "+=360",
      duration: props.spinDuration,
      ease: "none",
    });
  };

  createSpinTimeline();

  const moveHandler = (e: MouseEvent) => moveCursor(e.clientX, e.clientY);
  const clickHandler = () => {
    if (!cornersRef.value) return;

    const corners = Array.from(cornersRef.value);
    const {cornerSize} = constants;

    const positions = [
      {x: -cornerSize * 1.5, y: -cornerSize * 1.5},
      {x: cornerSize * 0.5, y: -cornerSize * 1.5},
      {x: cornerSize * 0.5, y: cornerSize * 0.5},
      {x: -cornerSize * 1.5, y: cornerSize * 0.5},
    ];

    gsap.killTweensOf(corners);
    gsap.to(corners, {
      x: (i) => positions[i].x,
      y: (i) => positions[i].y,
      duration: 0.3,
      ease: "power3.out",
      stagger: 0,
    });
  };

  window.addEventListener("mousemove", moveHandler);
  window.addEventListener("click", clickHandler);

  const enterHandler = (e: MouseEvent) => {
    const directTarget = e.target as Element;
    const allTargets: Element[] = [];
    let current = directTarget;

    while (current && current !== document.body) {
      if (current.matches(props.targetSelector)) allTargets.push(current);
      current = current.parentElement!;
    }

    const target = allTargets[0] || null;
    if (!target || !cursorRef.value || !cornersRef.value) return;

    if (activeTarget === target) return;
    if (activeTarget) cleanupTarget(activeTarget);

    if (resumeTimeout) {
      clearTimeout(resumeTimeout);
      resumeTimeout = null;
    }

    activeTarget = target;
    const corners = Array.from(cornersRef.value);
    corners.forEach((corner) => gsap.killTweensOf(corner));
    gsap.killTweensOf(cursorRef.value, "rotation");
    spinTl.value?.pause();
    gsap.set(cursorRef.value, {rotation: 0});

    const rect = target.getBoundingClientRect();

    // 🌟 Expand inner dot when hovering a target
    if (innerDot) {
      gsap.to(innerDot, {
        width: 0, // grows to fill target area
        height: 0, // grows to fill target area
        borderRadius: 0,
        duration: 0.3,
        ease: "power3.out",
      });
    }

    const updateCorners = (mouseX?: number, mouseY?: number) => {
      const rect = target.getBoundingClientRect();
      const cursorRect = cursorRef.value!.getBoundingClientRect();

      const cursorCenterX = cursorRect.left + cursorRect.width / 2;
      const cursorCenterY = cursorRect.top + cursorRect.height / 2;

      const [tlc, trc, brc, blc] = Array.from(cornersRef.value!);
      const {borderWidth, cornerSize, parallaxStrength} = constants;

      const tlOffset = {
        x: rect.left - cursorCenterX - borderWidth,
        y: rect.top - cursorCenterY - borderWidth,
      };
      const trOffset = {
        x: rect.right - cursorCenterX + borderWidth - cornerSize,
        y: rect.top - cursorCenterY - borderWidth,
      };
      const brOffset = {
        x: rect.right - cursorCenterX + borderWidth - cornerSize,
        y: rect.bottom - cursorCenterY + borderWidth - cornerSize,
      };
      const blOffset = {
        x: rect.left - cursorCenterX - borderWidth,
        y: rect.bottom - cursorCenterY + borderWidth - cornerSize,
      };

      if (mouseX !== undefined && mouseY !== undefined) {
        const targetCenterX = rect.left + rect.width / 2;
        const targetCenterY = rect.top + rect.height / 2;
        const mouseOffsetX = (mouseX - targetCenterX) * parallaxStrength;
        const mouseOffsetY = (mouseY - targetCenterY) * parallaxStrength;

        [tlOffset, trOffset, brOffset, blOffset].forEach((offset) => {
          offset.x += mouseOffsetX;
          offset.y += mouseOffsetY;
        });
      }

      gsap.to([tlc, trc, brc, blc], {
        x: (i) => [tlOffset.x, trOffset.x, brOffset.x, blOffset.x][i],
        y: (i) => [tlOffset.y, trOffset.y, brOffset.y, blOffset.y][i],
        duration: 0.2,
        ease: "power2.out",
        stagger: 0,
      });
    };

    isAnimatingToTarget = true;
    updateCorners();
    setTimeout(() => (isAnimatingToTarget = false), 1);

    let moveThrottle: number | null = null;
    const targetMove = (ev: Event) => {
      if (moveThrottle || isAnimatingToTarget) return;
      moveThrottle = requestAnimationFrame(() => {
        const mouseEvent = ev as MouseEvent;
        updateCorners(mouseEvent.clientX, mouseEvent.clientY);
        moveThrottle = null;
      });
    };

    const leaveHandler = () => {
      activeTarget = null;
      isAnimatingToTarget = false;

      if (cornersRef.value) {
        const corners = Array.from(cornersRef.value);
        gsap.killTweensOf(corners);

        const {cornerSize} = constants;
        const positions = [
          {x: -cornerSize * 1.5, y: -cornerSize * 1.5},
          {x: cornerSize * 0.5, y: -cornerSize * 1.5},
          {x: cornerSize * 0.5, y: cornerSize * 0.5},
          {x: -cornerSize * 1.5, y: cornerSize * 0.5},
        ];

        gsap.to(corners, {
          x: (i) => positions[i].x,
          y: (i) => positions[i].y,
          duration: 0.3,
          ease: "power3.out",
          stagger: 0,
        });
      }

      // 🌟 Reset inner dot back to original small size
      if (innerDot) {
        gsap.to(innerDot, {
          width: 4,   // original width (was w-1 in Tailwind = 0.25rem ≈ 4px)
          height: 4,  // original height
          duration: 0.3,
          ease: "power3.out",
        });
      }

      resumeTimeout = setTimeout(() => {
        if (!activeTarget && cursorRef.value && spinTl.value) {
          const currentRotation = gsap.getProperty(cursorRef.value, "rotation") as number;
          const normalizedRotation = currentRotation % 360;

          spinTl.value.kill();
          spinTl.value = gsap.timeline({repeat: -1}).to(cursorRef.value, {
            rotation: "+=360",
            duration: props.spinDuration,
            ease: "none",
          });

          gsap.to(cursorRef.value, {
            rotation: normalizedRotation + 360,
            duration: props.spinDuration * (1 - normalizedRotation / 360),
            ease: "none",
            onComplete: () => spinTl.value?.restart(),
          });
        }
        resumeTimeout = null;
      }, 50);

      cleanupTarget(target);
    };

    currentTargetMove = targetMove;
    currentLeaveHandler = leaveHandler;

    target.addEventListener("mousemove", targetMove);
    target.addEventListener("mouseleave", leaveHandler);
  };

  window.addEventListener("mouseover", enterHandler, {passive: true});

  cleanupAnimation = () => {
    window.removeEventListener("mousemove", moveHandler);
    window.removeEventListener("click", clickHandler);
    window.removeEventListener("mouseover", enterHandler);
    if (activeTarget) cleanupTarget(activeTarget);
    if (resumeTimeout) clearTimeout(resumeTimeout);
    spinTl.value?.kill();
    gsap.killTweensOf([cursorRef.value, cornersRef.value]);
    gsap.set(cursorRef.value, {opacity: 0, display: "none"});
    document.body.style.cursor = originalCursor;
  };
};

onMounted(setupAnimation);
onBeforeUnmount(cleanupAnimation);
</script>

<template>
  <div
      ref="cursorRef"
      id="target-cursor"
      class="fixed top-0 left-0 z-[9999] w-0 h-0 pointer-events-none mix-blend-difference transform opacity-0 target-cursor"
      :style="{ willChange: 'transform' }"
  >
    <div
        ref="innerDotRef"
        class="absolute top-1/2 left-1/2 bg-white rounded-full w-1 h-1 -translate-x-1/2 -translate-y-1/2 transform"
        :style="{ willChange: 'transform' }"
    />
    <div
        class="absolute top-1/2 left-1/2 border-[2px] border-white border-r-0 border-b-0 w-3 h-3 -translate-x-[150%] -translate-y-[150%] target-cursor-corner transform"
        :style="{ willChange: 'transform' }"
    />
    <div
        class="absolute top-1/2 left-1/2 border-[2px] border-white border-b-0 border-l-0 w-3 h-3 -translate-y-[150%] translate-x-1/2 target-cursor-corner transform"
        :style="{ willChange: 'transform' }"
    />
    <div
        class="absolute top-1/2 left-1/2 border-[2px] border-white border-t-0 border-l-0 w-3 h-3 translate-x-1/2 translate-y-1/2 target-cursor-corner transform"
        :style="{ willChange: 'transform' }"
    />
    <div
        class="absolute top-1/2 left-1/2 border-[2px] border-white border-t-0 border-r-0 w-3 h-3 -translate-x-[150%] translate-y-1/2 target-cursor-corner transform"
        :style="{ willChange: 'transform' }"
    />
  </div>
</template>
