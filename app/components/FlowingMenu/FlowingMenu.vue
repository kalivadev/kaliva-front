<template>
  <div class="w-full h-full overflow-hidden">
    <nav class="flex flex-col h-full m-0 p-0">
      <div
        v-for="(item, idx) in items"
        :key="idx"
        class="flex-1 relative overflow-hidden text-center shadow-[0_-1px_0_0_#000]"
        :ref="el => setItemRef(el as HTMLDivElement, idx)"
      >
        <a
          class="flex items-center justify-center h-full relative cursor-pointer no-underline font-semibold text-black text-[4vh] hover:text-[#555] focus:text-black focus-visible:text-[#555]"
          :href="item.link"
          @click="emit('itemClick')"
          @mouseenter="ev => handleMouseEnter(ev, idx)"
          @mouseleave="ev => handleMouseLeave(ev, idx)"
        >
          <span class="inline-block overflow-hidden pointer-events-none">
            <span
              v-for="(char, cIdx) in item.text.split('')"
              :key="cIdx"
              class="inline-block whitespace-pre char-reveal-2"
              style="opacity: 0;"
              :ref="setCharRef"
            >
              {{ char }}
            </span>
          </span>
        </a>

        <div
          class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none bg-black translate-y-[101%]"
          :ref="el => (marqueeRefs[idx] = el as HTMLDivElement)"
        >
          <div class="h-full w-[200%] flex" :ref="el => (marqueeInnerRefs[idx] = el as HTMLDivElement)">
            <div class="flex items-center relative h-full w-[200%] will-change-transform animate-marquee">
              <template v-for="i in 4" :key="`${idx}-${i}`">
                <span class="text-white font-normal text-[4vh] leading-[1.2] p-[1vh_1vw_0]">
                  {{ item.text }}
                </span>

                <div
                  class="w-[200px] h-[7vh] my-[2em] mx-[2vw] p-[1em_0] flex items-center justify-center"
                >
                  <!-- <FullLogo class="w-full h-full object-contain filter invert" /> -->
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { gsap } from 'gsap';
import FullLogo from '~/components/icons/FullLogo.vue';

interface MenuItemProps {
  link: string;
  text: string;
  image?: string;
}

interface Props {
  items?: MenuItemProps[];
}

withDefaults(defineProps<Props>(), {
  items: () => []
});

const emit = defineEmits(['itemClick']);

const itemRefs = ref<(HTMLDivElement | null)[]>([]);
const marqueeRefs = ref<(HTMLDivElement | null)[]>([]);
const marqueeInnerRefs = ref<(HTMLDivElement | null)[]>([]);
const charsRefs = ref<HTMLElement[]>([]);

const animationDefaults = { duration: 0.6, ease: 'expo' };

const setItemRef = (el: HTMLDivElement | null, idx: number) => {
  if (el) {
    itemRefs.value[idx] = el;
  }
};

const setCharRef = (el: Element | ComponentPublicInstance | null) => {
  if (el) {
     const htmlEl = el as HTMLElement
     if(!charsRefs.value.includes(htmlEl)) {
        charsRefs.value.push(htmlEl)
     }
  }
}

const findClosestEdge = (mouseX: number, mouseY: number, width: number, height: number): 'top' | 'bottom' => {
  const topEdgeDist = Math.pow(mouseX - width / 2, 2) + Math.pow(mouseY, 2);
  const bottomEdgeDist = Math.pow(mouseX - width / 2, 2) + Math.pow(mouseY - height, 2);
  return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
};

const handleMouseEnter = (ev: MouseEvent, idx: number) => {
  const itemRef = itemRefs.value[idx];
  const marqueeRef = marqueeRefs.value[idx];
  const marqueeInnerRef = marqueeInnerRefs.value[idx];

  if (!itemRef || !marqueeRef || !marqueeInnerRef) return;

  const rect = itemRef.getBoundingClientRect();
  const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);

  const tl = gsap.timeline({ defaults: animationDefaults });
  tl.set(marqueeRef, { y: edge === 'top' ? '-101%' : '101%' })
    .set(marqueeInnerRef, { y: edge === 'top' ? '101%' : '-101%' })
    .to([marqueeRef, marqueeInnerRef], { y: '0%' });
};

const handleMouseLeave = (ev: MouseEvent, idx: number) => {
  const itemRef = itemRefs.value[idx];
  const marqueeRef = marqueeRefs.value[idx];
  const marqueeInnerRef = marqueeInnerRefs.value[idx];

  if (!itemRef || !marqueeRef || !marqueeInnerRef) return;

  const rect = itemRef.getBoundingClientRect();
  const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);

  const tl = gsap.timeline({ defaults: animationDefaults });
  tl.to(marqueeRef, { y: edge === 'top' ? '-101%' : '101%' }).to(marqueeInnerRef, {
    y: edge === 'top' ? '101%' : '-101%'
  });
};

const animateIn = () => {
  const timeline = gsap.timeline();
  // Ensure we are in a clean state if called multiple times or after reset
  timeline.fromTo(charsRefs.value,
    { y: 80, opacity: 0, rotate: 2, filter: 'blur(10px)' },
    { y: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', stagger: 0.02, duration: 1.2, ease: "power4.out" }
  );
  return timeline;
};

const resetAnimation = () => {
    gsap.set(charsRefs.value, { opacity: 0, y: 80, filter: 'blur(10px)', rotate: 2 });
}

// Ensure initial state is hidden/prepared for animation
onMounted(() => {
    resetAnimation();
});

defineExpose({
  animateIn,
  resetAnimation
});
</script>

<style scoped>
@keyframes marquee {
  from {
    transform: translateX(0%);
  }

  to {
    transform: translateX(-50%);
  }
}

.animate-marquee {
  animation: marquee 15s linear infinite;
}
</style>
