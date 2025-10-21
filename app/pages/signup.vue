<template>
  <div class="flex items-center justify-center">
    <div class="md:max-w-[560px]" v-if="transitionState.transitionComplete">
      <AnimatedContent>
        <h4 class="text-4xl font-bold">Let's Get Started</h4>
      </AnimatedContent>
      <AnimatedContent :delay="0.1">
        <p class="text-lg mt-2 max-w-xl">
          Log in to explore properties, manage your favorites, and continue your real estate journey with us.
        </p>
      </AnimatedContent>
      <div class="mt-8">
        <AnimatedContent :delay="0.2">
          <GsapButton variant="filled" class="w-full" flair-class="bg-black">
            <GoogleIcon class="!w-6 !h-6"/>
            Sign up with Google
          </GsapButton>
        </AnimatedContent>
        <AnimatedContent :delay="0.3">
          <div class="relative my-6">
            <Separator></Separator>
            <span class="absolute left-1/2 top-1/2 -translate-1/2 bg-background px-4 text-sm">Or Sign up with</span>
          </div>
        </AnimatedContent>
        <CForm class="space-y-5" :initialValues="form" :onSubmit="Login" :schema="schema">
          <AnimatedContent :delay="0.4">
            <CField label="Email Address" name="email">
              <CInput v-model="form.email" placeholder="Enter your email address" type="email"/>
            </CField>
          </AnimatedContent>
          <AnimatedContent :delay="0.5">
            <CField label="Password" name="password">
              <PasswordInput v-model="form.password" placeholder="Enter password"/>
            </CField>
          </AnimatedContent>
          <AnimatedContent :delay="0.6">
            <CField label="Confirm Password" name="confirm_password">
              <PasswordInput v-model="form.confirm_password" placeholder="Enter confirm password"/>
            </CField>
          </AnimatedContent>
          <AnimatedContent :delay="0.7">
            <div class="flex items-center mt-5 text-sm">
              <Checkbox id="terms"/>
              <label
                  class="text-sm font-normal leading-none cursor-pointer ms-2"
                  for="terms"
              >
                Agree to terms and conditions
              </label>
            </div>
          </AnimatedContent>
          <AnimatedContent :delay="0.8">
            <GsapButton variant="outlined" class="w-full" type="submit">
              Sign up
            </GsapButton>
          </AnimatedContent>
          <AnimatedContent :delay="0.9">
            <p class="text-center">
              <span class="mr-1">Already have an account? </span>
              <NuxtLink class="no-underline font-bold" to="/login">
                Sign in
              </NuxtLink>
            </p>
          </AnimatedContent>
        </CForm>
      </div>
    </div>
  </div>
</template>
<script setup>
import { helpers, required, email } from '@vuelidate/validators'
import { useTransitionComposable } from "~/composables/transition-composable.js";
import CForm from '~/components/common/form/CForm.vue'
import CField from '~/components/common/form/CField.vue'
import CInput from '~/components/common/form/CInput.vue'
import PasswordInput from '~/components/common/form/PasswordInput.vue'
import GoogleIcon from '~/components/icons/GoogleIcon.vue'
import transitionConfig from "~/helpers/transitionConfig";
import AnimatedContent from '~/components/AnimatedContent/AnimatedContent.vue'
import GsapButton from "~/components/common/GsapButton.vue";

definePageMeta({
  layout: 'auth',
  title: "Sign up",
  pageTransition: transitionConfig,
})

const {transitionState} = useTransitionComposable();
const loading = ref(false)
const form = ref({
  email: '',
  password: '',
  confirm_password: ''
})

onMounted(() => {
  console.log(transitionState.transitionComplete)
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
const handleChange = (value) => {
  agreed.value = value
}
</script>

