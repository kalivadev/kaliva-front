<template>
  <section ref="section" class="mt-40 pt-20 font-secondary bg-gradient-to-r from-black to-[#333] text-white">
    <div class="container">
      <div ref="faqRow" class="flex gap-8 opacity-0">
        <h1 ref="faqTitle" class="text-6xl leading-[70px] max-w-lg opacity-0 translate-x-[-50px]">
          foire aux questions <br> (faq)
        </h1>
        <div ref="faqCard"
             class="flex-1 bg-white rounded-2xl text-black p-6 max-w-xl ml-auto opacity-0 translate-x-[50px]">
          <Tabs default-value="account" class="w-full ">
            <TabsList class="grid w-full grid-cols-2 bg-[#E5E7EB] rounded-4xl h-14 px-2">
              <TabsTrigger value="account" class="rounded-4xl h-11 font-semibold text-lg">
                Pour les Propriétaires
              </TabsTrigger>
              <TabsTrigger value="password" class="rounded-4xl h-11 font-semibold text-lg">
                Propriétaire
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div class="mt-6">
            <FAQs/>
          </div>
        </div>
      </div>

      <div ref="contactRow" class="flex gap-8 mt-40 opacity-0">
        <div class="flex-1">
          <div ref="contactForm"
               class="max-w-2xl bg-white rounded-2xl text-black p-6 opacity-0 translate-y-10 scale-95">
            <CForm class="space-y-7 [&_label]:mb-4 font-medium text-muted-foreground" :initialValues="form"
                   :schema="schema">
              <CField label="Nom complet" name="email">
                <CInput class="border-0 bg-[#F6F7F6] rounded-full " v-model="form.email" placeholder="Votre nom"
                        type="text"/>
              </CField>
              <CField label="Email Address" name="email">
                <CInput class="border-0 bg-[#F6F7F6] rounded-full" v-model="form.email" placeholder="Votre@email.com"
                        type="text"/>
              </CField>
              <CField label="Message" name="email">
                <Textarea class="border-0 bg-[#F6F7F6] rounded-2xl h-40" placeholder="Écrivez votre message" rows="10"/>
              </CField>

                <GsapButton variant="outlined"
                            class="!rounded-full h-16 px-10 !text-3xl !border border-black bg-gradient-to-b from-black to-[#333] w-full hover:text-black"
                            type="submit">
                  rejoindre KΛLIVΛ
                </GsapButton>

              <Button
                  variant="outlined"
                  class="rounded-full w-full px-6 h-12 bg-gradient-to-b from-black to-[#333] mt-6 block text-white hover:ring-2 ring-black ring-offset-2"
              >
                <div class="w-full flex justify-between items-center">
                  Envoyer le message
                  <ArrowRight class="ms-auto"/>
                </div>
              </Button>
            </CForm>
          </div>
        </div>

        <div ref="contactContent" class="max-w-2xl flex flex-col justify-between opacity-0">
          <h1 ref="contactTitle" class="text-6xl leading-[70px] ml-auto opacity-0 translate-x-[50px]">
            Prêt à changer les règles de l'immobilier ?
          </h1>
          <div ref="contactText" class="space-y-12 opacity-0 translate-y-10">
            <p>Que vous souhaitiez vendre votre bien en toute discrétion ou accéder à des opportunités d'investissement
              exclusives, notre équipe est à votre écoute.</p>
            <p>Remplissez le formulaire ci-dessous ou écrivez-nous directement à kaliva@kaliva.ch. Nous nous engageons à
              vous répondre sous 48 heures.</p>
          </div>
        </div>
      </div>
    </div>

    <Footer/>
  </section>
</template>

<script setup lang="ts">
import {ref, onMounted} from "vue";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import FAQs from "~/components/homepage/FAQs.vue";
import CForm from "~/components/common/form/CForm.vue";
import PasswordInput from "~/components/common/form/PasswordInput.vue";
import CField from "~/components/common/form/CField.vue";
import CInput from "~/components/common/form/CInput.vue";
import {email, helpers, required} from "@vuelidate/validators";
import {ArrowRight} from 'lucide-vue-next'
import {Textarea} from '@/components/ui/textarea'
import Footer from "~/components/homepage/Footer.vue";

if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

const section = ref(null);
const faqRow = ref(null);
const faqTitle = ref(null);
const faqCard = ref(null);
const contactRow = ref(null);
const contactForm = ref(null);
const contactContent = ref(null);
const contactTitle = ref(null);
const contactText = ref(null);

const loading = ref(false)
const form = ref({
  email: '',
  password: ''
})

const schema = {
  email: {
    email: helpers.withMessage('Type a valid email', email),
    required: helpers.withMessage('Email is required', required)
  },
  password: {required: helpers.withMessage('Password is required', required)}
}

onMounted(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section.value,
      start: "top top",
      end: "+=2500",
      scrub: true,
      pin: true,
    },
  });

  // FAQ section animations
  tl.to(faqRow.value, {
    opacity: 1,
    duration: 0.2
  })
      .to(faqTitle.value, {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.1")
      .to(faqCard.value, {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.6")

      // Contact section animations
      .to(contactRow.value, {
        opacity: 1,
        duration: 0.2
      })
      .to(contactForm.value, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power2.out"
      }, "-=0.1")
      .to(contactContent.value, {
        opacity: 1,
        duration: 0.2
      })
      .to(contactTitle.value, {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.4")
      .to(contactText.value, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.3");
});
</script>
