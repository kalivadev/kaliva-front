<template>
  <main>
    <slot/>
    <TargetCursor :spinDuration="10"/>
  </main>
</template>

<script setup lang="ts">
import TargetCursor from "~/components/TargetCursor/TargetCursor.vue";
</script>
<style>
body {
  cursor: none;
}

a,
button, .cursor-pointer, .cursor-custom {
  cursor: none
}

</style>
