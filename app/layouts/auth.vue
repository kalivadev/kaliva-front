<template>
  <div class="grid md:grid-cols-2 gap-6 mt-20 md:mt-0 md:h-screen md:overflow-hidden p-6 md:pr-6 md:p-0 auth relative">
    <div class="hidden md:block z-20">
      <GridDistortion
          imageSrc="/auth/background.png"
          :grid="40"
          :mouse="0.1"
          :strength="0.15"
          :relaxation="0.9"
      />
    </div>

    <slot></slot>
  </div>
  <div class="h-screen w-full absolute top-0 left-0 -z-10">
    <DarkVeil
        :noise-intensity="0"
        :scanline-intensity="3"
        :speed="2"
        :scanline-frequency="10"
        :warp-amount="5"
        :resolution-scale="1"
    />
  </div>
</template>
<script setup>
import DarkVeil from "~/components/DarkVeil/DarkVeil.vue";
import GridDistortion from "~/components/GridDistortion/GridDistortion.vue";
</script>
<style lang="scss">
.auth {
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    -webkit-background-clip: text;
    -webkit-text-fill-color: #fff;
    transition: background-color 5000s ease-in-out 0s;
    box-shadow: inset 0 0 20px 20px #00000000;
  }
}

body {
  cursor: url("https://cdn.prod.website-files.com/6708f85ff3d3cba6aff436fb/671251b239d7aeb290a31ac5_cursor-default%402x.svg") 2 0,
  auto;
}

a,
button, .cursor-custom {
  cursor: url("https://cdn.prod.website-files.com/6708f85ff3d3cba6aff436fb/671251b212e6b71494aa67ff_cursor-pointer%402x.svg") 12 0,
  pointer;
}
</style>
