<template>
  <div class="grid md:grid-cols-2 gap-6 mt-20 md:mt-0 md:h-screen md:overflow-hidden p-6 md:pr-6 md:p-0 auth">
    <div class="bg-[url('/auth/background.png')] bg-no-repeat bg-cover bg-center hidden md:block z-20"></div>
    <slot></slot>
  </div>
</template>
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
</style>
