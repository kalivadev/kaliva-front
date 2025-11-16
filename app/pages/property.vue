<template>
  <ClientOnly>
    <ThePreloader @loaded="startAnimation" />

    <div class="bg-white text-black">
      <!-- Header -->
      <header class="flex items-center justify-between container py-8 border-b border-black">
        <div
          :ref="el => (elements[0] = el as HTMLElement | null)"
          class="scale-0 opacity-0 cursor-target px-2 py-1 -ml-2"
        >
          <NuxtLink to="/">
            <Logo />
          </NuxtLink>
        </div>

        <nav
          :ref="el => (elements[1] = el as HTMLElement | null)"
          class="text-2xl font-bold space-x-2 scale-0 opacity-0 hidden md:block"
          @mouseleave="resetAll"
        >
          <ul class="flex gap-2">
            <li
              ref="navLinksRef"
              v-for="(link, index) in headerLinks"
              :key="index"
              class="cursor-target"
              @mouseenter="handleHover(index)"
            >
              <NuxtLink class="px-4 hover:text-black" :to="link.url">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </header>

      <!-- Hero -->
      <section
        :ref="el => (elements[3] = el as HTMLElement | null)"
        class="container px-0 md:mt-16 scale-0 opacity-0"
      >
        <div
          class="bg-[url('/property-img.png')] h-[calc(100vh-240px)] min-h-[700px] bg-cover bg-center md:rounded-[30px] flex flex-col items-center justify-between relative"
        >
          <div>
            <div class="h-60"></div>
          </div>

          <div ref="heroRef">
            <GlassSurface :width="width > 768 ? 700 : width - 40" :height="260" :border-radius="24">
              <h1
                class="relative text-3xl md:text-6xl text-white font-bold text-center drop-shadow-xl drop-shadow-black"
              >
                trouvez l’espace <br />
                qui vous ressemble
              </h1>
            </GlassSurface>
          </div>

          <div class="relative w-full">
            <div class="md:flex justify-between items-end">
              <div class="basis-2/12"></div>

              <p
                class="text-center text-white text-xl font-semibold max-w-md relative flex-1 pb-10 drop-shadow-sm drop-shadow-black"
              >
                appartements modernes, maisons familiales ou bureaux professionnels. nous KΛLIVΛ vous aidons à trouver
                le lieu idéal pour vivre ou investir
              </p>

              <div class="basis-2/12 relative cornor-btn">
                <div
                  class="bg-white p-4 pr-2 pb-1.5 rounded-[20px] rounded-tr-none rounded-br-none rounded-bl-none"
                >
                  <GsapButton
                    variant="outlined"
                    class="ring-2 ring-offset-4 ring-gray-300 z-50 relative !rounded-[10px] text-xl font-bold h-14 !border border-black bg-gradient-to-b from-black to-[#333] w-full hover:text-black"
                    type="submit"
                  >
                    explorer nos biens
                  </GsapButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Intro text -->
      <section class="my-20">
        <p class="text-5xl max-w-4xl leading-[64px] text-center mx-auto">
          <BlurText
            text="découvrez une large sélection de biens immobiliers en location, adaptés à vos besoins et à votre style de vie."
            :delay="200"
            animate-by="words"
            direction="top"
            :threshold="0.1"
            root-margin="0px"
            :step-duration="0.35"
            class-name="justify-center"
          />
        </p>
      </section>

      <!-- Stack group (propriétés depuis l'API) -->
      <div>
        <section
          v-for="(property, index) in properties"
          :key="property.id ?? index"
          :ref="el => (allSections[index] = el as HTMLElement | null)"
          class="h-screen relative overflow-hidden flex flex-col items-center justify-between"
        >
          <!-- Background blur -->
          <div
            class="h-screen bg-no-repeat bg-cover bg-center absolute top-0 left-0 w-full blur"
            :style="{
              backgroundImage: property.cover_url ? `url(${property.cover_url})` : undefined,
            }"
          ></div>

          <!-- Card -->
          <div
            class="max-h-[calc(100vh-80px)] h-full rounded-[20px] border-8 border-white bg-white relative mt-[40px] flex flex-col overflow-hidden w-full px-0 container property-image"
          >
            <div class="bg-white p-6 text-3xl anim-item">
              <h1>
                <span class="mr-3 font-tertiary">0{{ index + 1 }}</span>
                {{ property.title }}
              </h1>
            </div>

            <div
              class="h-full bg-no-repeat bg-cover rounded-[20px] flex flex-col justify-end p-2 md:p-10 relative overflow-hidden"
              :style="{
                backgroundImage: property.cover_url ? `url(${property.cover_url})` : undefined,
              }"
            >
              <div class="overflow-hidden">
                <GlassSurface
                  class-name="anim-item"
                  :width="width > 768 ? 520 : width - 40"
                  :height="120"
                  :border-radius="24"
                >
                  <h1
                    class="relative text-2xl text-white font-bold px-5 drop-shadow-xl drop-shadow-black"
                  >
                    {{ property.description }}
                  </h1>
                </GlassSurface>

                <div class="flex justify-end anim-item">
                  <GsapButton
                    @click="showPropertyDetails(index)"
                    variant="filled"
                    class="!rounded-[10px] w-full md:w-auto h-20 md:px-20 mt-4 md:mt-0 font-bold !text-3xl !ml-auto border-0"
                    flair-class="bg-black"
                    type="submit"
                  >
                    détails de la suite
                  </GsapButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Si aucune propriété -->
        <section v-if="!properties.length" class="container py-20">
          <p class="text-center text-lg text-neutral-600">
            Aucun bien disponible pour le moment. Revenez bientôt.
          </p>
        </section>
      </div>

      <!-- Footer -->
      <div class="relative">
        <Footer ref="footerRef" class="h-screen bg-gradient-to-r from-black to-[#333] !mt-0" />
      </div>

      <!-- Dialog détails propriété (reçoit l’index) -->
      <PropertyDetailsDialog ref="propertyDetailsDialogRef" />
    </div>
  </ClientOnly>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import Logo from '@/components/icons/Logo.vue'
import Footer from '~/components/homepage/Footer.vue'
import GsapButton from '~/components/common/GsapButton.vue'
import GlassSurface from '~/components/GlassSurface/GlassSurface.vue'
import BlurText from '~/components/BlurText/BlurText.vue'
import gsap from 'gsap'
import { useWindowSize } from '@vueuse/core'

// -------------------------------------------------------------------------------------------------
// API base selon environnement (local vs prod)
const getApiBase = () => {
  if (typeof window !== 'undefined') {
    const host = window.location.hostname
    // toute variante *.kaliva.ch => prod API sur app.kaliva.ch
    if (host.endsWith('kaliva.ch')) {
      return 'https://app.kaliva.ch/api/v1'
    }
  }
  // fallback local
  return 'http://kaliva.test/api/v1'
}

const API_BASE = getApiBase()
const api = (path: string) => `${API_BASE}${path}`

// -------------------------------------------------------------------------------------------------

const elements = ref<HTMLElement[]>([])
const heroRef = ref<HTMLElement | null>(null)
const allSections = ref<HTMLElement[]>([])
const propertyDetailsDialogRef = ref<any>(null)
const { width } = useWindowSize()

type UiProperty = {
  id: string | number | null
  title: string
  description: string
  cover_url: string
  images: string[]
}

const properties = ref<UiProperty[]>([])

// Petite fonction pour générer une description si l'API envoie une chaîne vide
const buildDescription = (p: any): string => {
  if (typeof p.description === 'string' && p.description.trim().length) {
    return p.description.trim()
  }

  const pieces: string[] = []

  if (p.rooms && Number(p.rooms) > 0) {
    pieces.push(`${p.rooms} pièce${p.rooms > 1 ? 's' : ''}`)
  }

  if (p.surface_sqm && Number(p.surface_sqm) > 0) {
    pieces.push(`${p.surface_sqm} m²`)
  }

  if (p.city) {
    pieces.push(p.city)
  }

  return pieces.length ? pieces.join(' • ') : 'Propriété à découvrir'
}

// Récupère les propriétés publiées et mappe vers la forme utilisée par le front
const loadProperties = async () => {
  try {
    const res = await fetch(api('/properties?per_page=10'), {
      headers: {
        Accept: 'application/json',
      },
      // API publique -> pas besoin de cookies
      credentials: 'omit',
      mode: 'cors',
    })

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }

    const json = await res.json()
    const list: any[] = Array.isArray(json?.data) ? json.data : []

    properties.value = list.map((p) => {
      const imgs: string[] = Array.isArray(p.images)
        ? p.images
            .map((m: any) => m.cover_url || m.url || m.thumb_url)
            .filter((url: unknown): url is string => typeof url === 'string' && url.length > 0)
        : []

      const cover = typeof p.cover_url === 'string' && p.cover_url.length ? p.cover_url : imgs[0] || ''

      return {
        id: p.uuid ?? p.id ?? null,
        title: p.title ?? 'Bien immobilier',
        description: buildDescription(p),
        cover_url: cover,
        images: imgs.length ? imgs : cover ? [cover] : [],
      } as UiProperty
    })
  } catch (err) {
    console.error('Failed to load properties:', err)
    properties.value = []
  }
}

onMounted(async () => {
  // 1) Charger les données avant d'initialiser les animations
  await loadProperties()
  await nextTick()

  const mm = gsap.matchMedia()

  mm.add('(min-width: 768px)', () => {
    if (heroRef.value) {
      gsap.to(heroRef.value, {
        yPercent: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.value,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }

    const sections = gsap.utils.toArray(allSections.value) as HTMLElement[]

    sections.forEach((section, index) => {
      const isLast = index === sections.length - 1
      const properImg = Array.from(section.querySelectorAll('.property-image'))
      const innerElements = Array.from(section.querySelectorAll('.anim-item'))

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=4000px',
            scrub: 1,
            pin: true,
          },
        })
        .fromTo(
          properImg,
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1, duration: 3 },
        )
        .fromTo(
          innerElements,
          { opacity: 0, scale: 0.98 },
          {
            opacity: 1,
            scale: 1,
            stagger: 0.25,
            duration: 3,
            ease: 'power2.out',
          },
        )
        .to(section, { duration: 3 })
        .to(section, {
          ease: 'none',
          startAt: { filter: 'brightness(100%) blur(0px)' },
          filter: isLast ? 'none' : 'brightness(50%) blur(10px)',
          scale: 0.7,
          borderRadius: 40,
          duration: 3,
        })
    })
  })
})

const startAnimation = () => {
  gsap.to(elements.value, {
    scale: 1,
    opacity: 1,
    duration: 1,
    stagger: 0.3,
    ease: 'power2.out',
  })
}

const navLinksRef = ref<HTMLElement[] | null>(null)

const headerLinks = ref([
  { label: 'à propos', url: '#à-propos' },
  { label: 'investisseurs', url: '#investisseurs' },
  { label: 'propriétaire', url: '#proprietaire' },
  { label: 'contact', url: '#contact' },
])

let navTimeline: gsap.core.Timeline | null = null

const handleHover = (itemIndex: number) => {
  if (navTimeline) navTimeline.kill()

  navTimeline = gsap.timeline()

  navLinksRef.value?.forEach((item, index) => {
    const distance = Math.abs(index - itemIndex)
    let scale = 1
    let filter = 'blur(1.5px)'

    if (distance === 0) {
      scale = 1.2
      filter = 'blur(0px)'
    }

    navTimeline!.to(
      item,
      {
        scale,
        filter,
        duration: 0.3,
        ease: 'back.out(1.7)',
      },
      0,
    )
  })
}

const resetAll = () => {
  if (navTimeline) navTimeline.kill()

  navTimeline = gsap.timeline()

  navLinksRef.value?.forEach((item) => {
    navTimeline!.to(
      item,
      {
        scale: 1,
        duration: 0.1,
        color: 'black',
        filter: 'blur(0)',
        ease: 'power2.out',
      },
      0,
    )
  })
}

const showPropertyDetails = (index: number) => {
  propertyDetailsDialogRef.value?.show(index)
}
</script>

<style>
.cornor-btn::before {
  position: absolute;
  content: '';
  top: -52px;
  right: 0px;
  background: transparent;
  width: 50px;
  height: 52px;
  border-bottom-right-radius: 20px;
  box-shadow: 8px 8px 0 8px white;
}

.cornor-btn::after {
  position: absolute;
  content: '';
  bottom: 0;
  left: -50px;
  background: transparent;
  width: 50px;
  height: 52px;
  border-bottom-right-radius: 20px;
  box-shadow: 8px 8px 0 8px white;
}
</style>
