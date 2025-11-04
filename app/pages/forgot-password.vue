<template>
  <div class="flex items-center justify-center">
    <div class="md:min-w-[560px] max-w-[520px]">
      <h4 class="text-4xl font-bold" ref="titleRef">Forgot Your Password?</h4>
      <p class="text-lg mt-2 max-w-xl" ref="descriptionRef">
        Enter the email address linked to your account, and we’ll send<br> you a link to reset your password.
      </p>
      <div class="w-full mt-8" ref="buttonsRef">
        <CForm :initialValues="form" :onSubmit="ForgotPassword" :schema="schema">
          <CField label="Email" name="email">
            <CInput v-model="form.email" placeholder="Enter your email address" type="email"/>
          </CField>

          <Button variant="secondary" :loading="loading" class="w-full mt-6" type="submit">
            Send Reset Link
          </Button>
        </CForm>
        <p class="text-center mt-5">Wait, I remember my password
          <NuxtLink to="/login" class="no-underline font-bold ml-1">
            Login
          </NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import CForm from '~/components/common/form/CForm.vue'
import CField from '~/components/common/form/CField.vue'
import CInput from '~/components/common/form/CInput.vue'
import PasswordInput from '~/components/common/form/PasswordInput.vue'
import GoogleIcon from '~/components/icons/GoogleIcon.vue'

import {helpers, required, email} from '@vuelidate/validators'
import transitionConfig from "~/helpers/transitionConfig";
import gsap from "gsap";

definePageMeta({
  layout: 'auth',
  title: "Forgot Password",
  pageTransition: transitionConfig,
})

const loading = ref(false)
const form = ref({
  email: '',
})

const schema = {
  email: {
    email: helpers.withMessage('Type a valid email', email),
    required: helpers.withMessage('Email is required', required)
  },
}

const ForgotPassword = () => {
  console.log('login')
  loading.value = true
}

// Handle component mounting
onMounted(async () => {
  animate()
})

const titleRef = ref(null)
const descriptionRef = ref(null)
const buttonsRef = ref(null)


function animate() {
  const elements = [titleRef.value, descriptionRef.value, buttonsRef.value,]
  if (elements.every(Boolean)) {
    gsap.set(elements, {opacity: 0, y: 40})

    gsap.set([titleRef.value, descriptionRef.value, buttonsRef.value,], {opacity: 1})

    gsap.timeline()
        .from(titleRef.value, {y: 50, opacity: 0, duration: 0.8, ease: 'power3.out'})
        .from(descriptionRef.value, {y: 30, opacity: 0, duration: 0.7, ease: 'power3.out'}, '-=0.4')
        .from(buttonsRef.value, {y: 20, opacity: 0, duration: 0.6, ease: 'power3.out'}, '-=0.3')

  } else {
    console.warn('Refs not ready for animation.')
  }
}
</script>


