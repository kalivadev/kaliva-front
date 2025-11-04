<template>
  <div class="h-screen preloader fixed w-full inset-0 z-50 bg-black ">
    <h1 class="text-[170px] md:text-[300px] leading-[300px] font-bold absolute right-0 bottom-0">{{ percentage }}%</h1>
  </div>
</template>
<script setup>
import gsap from 'gsap'

const pageLoaderVisible = useState('pageLoaderVisible', () => true)
const percentage = ref(0)
const emit = defineEmits(['loaded'])

onMounted(() => {
  let tl = gsap.timeline()


  tl.to(percentage, {
    progress: 100,
    duration: 2,
    onUpdate() {
      percentage.value = Math.floor(percentage.progress)
    },
    onComplete() {
      pageLoaderVisible.value = false
      emit('loaded')
    }
  })

  tl.fromTo('.preloader', {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
      },
      {
        clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
      },
  )


})
</script>
