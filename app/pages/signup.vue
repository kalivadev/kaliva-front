<template>
  <div class="flex items-center justify-center">
    <div class="max-w-[560px]">
      <h4 class="text-4xl font-bold">Welcome Back</h4>
      <p class="text-lg mt-2 max-w-xl">Log in to explore properties, manage your favorites, and continue your real
        estate journey
        with us.</p>
      <div class="mt-8">
        <Button variant="outline" class="w-full" type="submit">
          <GoogleIcon class="!w-6 !h-6"/>
          Sign up with Google
        </Button>
        <div class="relative my-6">
          <Separator></Separator>
          <span class="absolute left-1/2 top-1/2 -translate-1/2 bg-background px-4 text-sm">Or Sign up with</span>
        </div>
        <CForm class="space-y-5" :initialValues="form" :onSubmit="Login" :schema="schema">
          <CField label="Email Address" name="email">
            <CInput v-model="form.email" placeholder="Enter your email address" type="email"/>
          </CField>
          <CField label="Password" name="password">
            <PasswordInput v-model="form.password" placeholder="Enter password"/>
          </CField>
          <CField label="Confirm Password" name="confirm_password">
            <PasswordInput v-model="form.confirm_password" placeholder="Enter confirm password"/>
          </CField>
          <div class="flex items-center mt-5 text-sm">
            <Checkbox id="terms"/>
            <label
                class="text-sm font-normal leading-none cursor-pointer ms-2"
                for="terms"
            >
              Agree to terms and conditions
            </label>
          </div>
          <Button variant="secondary" :loading="loading" class="w-full" type="submit">
            Sign up
          </Button>
          <p class="text-center">
            <span class="mr-1">Already have an account? </span>
            <NuxtLink class="no-underline font-bold" to="/login">
              Sign in
            </NuxtLink>
          </p>
        </CForm>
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

definePageMeta({
  layout: 'auth',
  title: "Login",
})


const loading = ref(false)
const form = ref({
  email: '',
  password: '',
  confirm_password: ''
})


const schema = {
  email: {
    email: helpers.withMessage('Type a valid email', email),
    required: helpers.withMessage('Email is required', required)
  },
  password: {required: helpers.withMessage('Password is required', required)},
  confirm_password: {required: helpers.withMessage('Confirm password is required', required)},
}

const Login = () => {
  console.log('login')
  loading.value = true
}

const agreed = ref(false)
const handleChange = (value: boolean) => {
  agreed.value = value
}
</script>

