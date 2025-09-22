<template>
  <div class="bg-foreground text-background min-h-screen " :class="{ 'overflow-hidden !h-screen' : isPageLoading}">
    <!-- page loader-->
    <div
        v-if="isPageLoading"
        class="fixed inset-0 z-[9999] flex items-center justify-center bg-foreground"
    >
      <Logo v-show="showLogo" ref="animatedLogo"/>
    </div>
    <!--hero section -->
    <section class="flex min-h-screen relative">
      <aside class="px-4 py-5 w-[176px] flex flex-col justify-between ">
        <Logo ref="headerLogo"/>
        <div>
          <h1 class="text-3xl opacity-0" ref="titleRef">accedez a un réseau exclusif !</h1>
          <Button ref="signupRef" variant="outline"
                  class="rounded bg-gradient-to-b from-black to-[#333] w-full mt-6 opacity-0">
            rejoindre KALIVA
          </Button>
          <Button ref="loginRef" class="rounded lowercase w-full mt-2.5  opacity-0" variant="secondary">SE COnNecTER
          </Button>

          <nav ref="navRef" class=" opacity-0">
            <ul
                class="list-disc pl-5 mt-[120px] lowercase text-muted-foreground space-y-1"
                @mouseleave="resetAll"
            >
              <li
                  v-for="(city, index) in cities"
                  :key="city"
                  ref="itemRefs"
                  class="cursor-custom hover:text-black"
                  @mouseenter="handleHover(index)"
              >
                {{ city }}
              </li>
            </ul>
          </nav>
        </div>
        <p ref="footerRef" class="border-t pt-1.5 text-sm leading-[14px]  opacity-0">KALIVA -
          {{ new Date().getFullYear() }} <br>
          tous droits reserves</p>
      </aside>
      <!-- hero content -->
      <div
          class="bg-[url('/hero/heroBackground.png')] bg-cover flex-1 relative rounded-tl-2xl gap-6 rounded-bl-2xl overflow-hidden flex flex-col items-center justify-between py-8 select-none cursor-nonee"
          ref="heroSection" @click="router.push('/signup')" @mouseenter="setUpCursor">
        <!-- custom cursor button  -->

        <div class="absolute top-0 left-0" ref="joinButtonCursor">
          <button
              class="pointer-events-none relative z-20
             rounded-full w-[165px] h-[165px] font-bold text-3xl
             bg-gradient-to-b from-black to-[#333] flex items-center
             justify-center text-white transition-opacity"
          >
            rejoindre <br/> KALIVA
          </button>
          <span
              class="absolute top-0 inline-flex h-full w-full animate-ping rounded-full bg-black opacity-10 z-10"></span>
        </div>

        <div @click.stop="toggleMenu($event)">
          <div ref="menuIconRef" class="absolute right-16 cursor-pointer group p-6 z-40"
               @mouseenter="showHoverAnimation" @mouseleave="hideHoverAnimation">
            <div class="absolute inset-0 bg-white origin-bottom scale-y-0" ref="menuBg"></div>

            <!-- top bar -->
            <div
                class="bg-black group-hover:bg-[#555] h-0.5 w-20 transition-all ease-in-out origin-center "
                :class="[showMenu ? 'rotate-45 translate-y-3.5' : 'rotate-0 translate-y-0']"
            ></div>

            <!-- bottom bar -->
            <div
                class="bg-black group-hover:bg-[#555] h-0.5 w-20 transition-all ease-in-out origin-center mt-7"
                :class="[showMenu ? '-rotate-45 -translate-y-3.5' : 'rotate-0 translate-y-0']"
            ></div>
          </div>
        </div>
        <div @click.stop ref="menuOverlay"
             class="flex items-center justify-center absolute top-0 left-0 w-full h-full bg-white z-30 cursor-auto opacity-0 pointer-events-none">
          <HeroMenu/>
        </div>
        <div class="text-center">
          <!--          animate-rotate-y-->
          <RotatingFive/>
          <h1 class="text-6xl font-secondary mt-10">opportunités</h1>
          <h1 class="text-6xl font-secondary font-bold">off market</h1>
          <EyeLock class="mx-auto mt-6"/>
        </div>
        <HeroDescription/>
      </div>
    </section>

    <Section2/>
    <Section3/>
    <Section4/>
    <Section5/>
    <Section6/>
    <Section7/>./, ,.l; ;lwfwel lk;wefm
    <Section8/>
    <Section9/>
    <Section10/>
    <Section11/>
    <Section12/>
  </div>

</template>

<script setup>
import Logo from '~/components/icons/Logo.vue'
import gsap from 'gsap'
import HeroDescription from '~/components/icons/HeroDescription.vue'
import Five from '~/components/icons/Five.vue'
import EyeLock from '~/components/icons/EyeLock.vue'
import HeroMenu from '~/components/HeroMenu.vue'
import Section2 from "~/components/homepage/Section2.vue";
import Section3 from "~/components/homepage/Section3.vue";
import RotatingFive from "~/components/homepage/RotatingFive.vue";
import Section4 from "~/components/homepage/Section4.vue";
import Section5 from "~/components/homepage/Section5.vue";
import Section6 from "~/components/homepage/Section6.vue";
import Section7 from "~/components/homepage/Section7.vue";
import Section8 from "~/components/homepage/Section8.vue";
import Section9 from "~/components/homepage/Section9.vue";
import Section10 from "~/components/homepage/Section10.vue";
import Section11 from "~/components/homepage/Section11.vue";
import Section12 from "~/components/homepage/Section12.vue";


const router = useRouter()
const isPageLoading = useState('isPageLoading', () => true)
const animatedLogo = ref(null)
const headerLogo = ref(null)
const showLogo = ref(false)
const joinButtonCursor = ref(null)
const heroSection = ref(null);
const menuIconRef = ref(null)
const showMenu = ref(false)
const menuOverlay = ref(null)
const menuBg = ref(null)

// Page Load Animation
onMounted(() => {
  if (isPageLoading.value) {
    startLoadingAnimation()
  } else {
    // navigation case → directly animate elements
    animationElements()
    setUpCursor()
  }
})

const startLoadingAnimation = async () => {
  showLogo.value = true
  await nextTick()
  if (isPageLoading.value && animatedLogo.value && headerLogo.value) {
    const animatedEl = animatedLogo.value.$el || animatedLogo.value
    const headerEl = headerLogo.value.$el || headerLogo.value
    // Bounce In
    gsap.fromTo(
        animatedEl,
        {
          opacity: 0,
          scale: 0,
          translateY: -100,
          transformOrigin: 'center center',
        },
        {
          opacity: 1,
          scale: 1,
          translateY: 0,
          duration: 1,
          ease: 'power2.inOut',
          onComplete: () => {
            gsap.to(animatedEl, {
              rotationY: 360,
              duration: 1,
              ease: 'power2.inOut',
              onComplete: () => {
                const fromRect = animatedEl.getBoundingClientRect()
                const toRect = headerEl.getBoundingClientRect()

                const deltaX = toRect.left - fromRect.left
                const deltaY = toRect.top - fromRect.top
                const scale = toRect.width / fromRect.width

                gsap.to(animatedEl, {
                  x: deltaX,
                  y: deltaY,
                  scale,
                  duration: 1,
                  ease: 'power2.inOut',
                  onComplete: () => {
                    isPageLoading.value = false
                    animationElements()
                    setUpCursor()
                  },
                })
              },
            })
          },
        }
    )
  }
}

const titleRef = ref(null)
const signupRef = ref(null)
const loginRef = ref(null)
const navRef = ref(null)
const footerRef = ref(null)

const animationElements = () => {
  const elements = [
    titleRef.value,
    signupRef.value?.$el,
    loginRef.value?.$el,
    navRef.value,
    footerRef.value,
  ];

  if (elements.every(Boolean)) {
    // Reset state
    gsap.set(elements, {opacity: 0, y: 50, scale: 0.95});

    // Animate in sequence with stagger
    gsap.timeline({defaults: {ease: "power3.out"}})
        .to(titleRef.value, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
        })
        .to(signupRef.value.$el, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
        }, "-=0.5") // overlap
        .to(loginRef.value.$el, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
        }, "-=0.4")
        .to(navRef.value, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.1, // each nav item slightly delayed
        }, "-=0.3")
        .to(footerRef.value, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
        }, "-=0.2");
  }
};


const cities = [
  'LAUSANNE',
  'Payerne',
  'Villars-le-Terroir',
  'Anzere',
  'Poliez-Pittet'
]

const itemRefs = ref([])

let timeline = null

const handleHover = (hoveredIndex) => {
  if (timeline) timeline.kill()

  timeline = gsap.timeline()

  itemRefs.value.forEach((item, index) => {
    const distance = Math.abs(index - hoveredIndex)
    let scale = 1

    if (distance === 0) {
      scale = 1.1 // Hovered item
    }

    timeline.to(item, {
      scale,
      duration: 0.3,
      ease: "back.out(1.7)",
    }, 0)
  })
}

const resetAll = () => {
  if (timeline) timeline.kill()

  timeline = gsap.timeline()

  itemRefs.value.forEach((item) => {
    timeline.to(item, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    }, 0)
  })
}

const setUpCursor = () => {
  const section = heroSection.value;
  const cursor = joinButtonCursor.value;
  const menuIcon = menuIconRef.value


  const rect = section.getBoundingClientRect();
  const centerX = rect.width / 2 - cursor.offsetWidth / 2;
  const centerY = rect.height / 2 - cursor.offsetHeight / 2;

  // 🔹 Set initial position at center on load
  gsap.set(cursor, {
    x: 400,
    y: centerY + 100,
    opacity: 1, // hidden until mouse enters
  });

  const moveCursor = (e) => {
    const rect = section.getBoundingClientRect();
    const x = e.clientX - rect.left - cursor.offsetWidth / 2;
    const y = e.clientY - rect.top - cursor.offsetHeight / 2;

    gsap.to(cursor, {
      x,
      y,
      duration: 2,
      ease: "power3.out",
    });
  };

  section.addEventListener("mouseenter", () => {
    gsap.to(cursor, {opacity: 1, duration: 0.3});
  });

  section.addEventListener("mouseleave", () => {
    const rect = section.getBoundingClientRect();
    const centerX = rect.width / 2 - 100;
    const centerY = rect.height / 2 - 100;

    // 🔹 Smoothly move to center and stay there
    gsap.to(cursor, {
      x: 400,
      y: centerY + 100,
      duration: 2,
      ease: "power3.out",

    });
  });

  section.addEventListener("mousemove", moveCursor);

  // 🔹 When hovering menuIcon → grow cursor
  menuIcon.addEventListener("mouseenter", () => {
    gsap.to(cursor, {
      duration: 0.3,
      ease: "power2.out",
    });
  });

  // 🔹 When leaving menuIcon → reset cursor size
  menuIcon.addEventListener("mouseleave", () => {
    gsap.to(cursor, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  });
};

const animation = () => {
  const {top, left, width, height} = document.documentElement.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const right = window.innerWidth - left;
  const bottom = window.innerHeight - top;
  const maxRadius = Math.hypot(
      Math.max(left, right),
      Math.max(top, bottom),
  );


  document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 600,
        easing: 'ease-in-out',
      }
  );
}

const createCircularAnimation = (centerX, centerY, isOpening = true) => {
  const {top, left, width, height} = document.documentElement.getBoundingClientRect();

  const right = window.innerWidth - left;
  const bottom = window.innerHeight - top;
  const maxRadius = Math.hypot(
      Math.max(left, right),
      Math.max(top, bottom),
  );

  const clipPath = isOpening
      ? [
        `circle(0px at ${centerX}px ${centerY}px)`,
        `circle(${maxRadius}px at ${centerX}px ${centerY}px)`,
      ]
      : [
        `circle(${maxRadius}px at ${centerX}px ${centerY}px)`,
        `circle(0px at ${centerX}px ${centerY}px)`,
      ];

  return menuOverlay.value.animate(
      {clipPath},
      {
        duration: 600,
        easing: 'ease-in-out',
        fill: 'forwards'
      }
  );
};

const toggleMenu = () => {
  // Get the center point of the menu icon
  const iconRect = menuIconRef.value.getBoundingClientRect();
  console.log(iconRect)
  const centerX = (iconRect.left - 150) + iconRect.width / 2;
  const centerY = iconRect.top + iconRect.height / 2;

  if (!showMenu.value) {
    // Show menu with circular reveal animation from menu icon center
    showMenu.value = true;
    menuOverlay.value.style.pointerEvents = "auto";
    menuOverlay.value.style.opacity = "1";

    createCircularAnimation(centerX, centerY, true);

  } else {
    // Hide menu with circular collapse animation to menu icon center
    const animation = createCircularAnimation(centerX, centerY, false);

    animation.addEventListener('finish', () => {
      menuOverlay.value.style.pointerEvents = "none";
      menuOverlay.value.style.opacity = "0";
      showMenu.value = false;
    });
  }
};

const showHoverAnimation = (e) => {
  const bounds = menuIconRef.value.getBoundingClientRect()
  const offsetX = e.clientX - bounds.left
  const offsetY = e.clientY - bounds.top

  // Set transform origin dynamically
  const percentX = (offsetX / bounds.width) * 100
  const percentY = (offsetY / bounds.height) * 100

  // Set transform origin at cursor position
  gsap.set(menuBg.value, {transformOrigin: `${percentX}% ${percentY}%`})

  gsap.to(menuBg.value, {
    scale: 1,       // grows in both X and Y
    duration: 0.5,
    ease: "power3.out",
  })
}

const hideHoverAnimation = () => {
  gsap.to(menuBg.value, {
    scaleY: 0,
    duration: 0.4,
    ease: "power2.in",
  })
}
</script>


