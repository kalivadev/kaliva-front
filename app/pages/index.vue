<template>
  <div>
    <h1 class="text-9xl font-bold text-center mt-40">
      Kaliva
    </h1>

    <div class="grid md:grid-cols-2 gap-6 max-w-xs justify-center mx-auto mt-20">
      <NuxtLink to="/login">
        <Button variant="outline" class="w-full">Go to Login</Button>
      </NuxtLink>
      <NuxtLink to="/signup">
        <Button variant="outline" class="w-full">Go to Signup</Button>
      </NuxtLink>
    </div>
  </div>
</template>
