<template>
  <section id="section12" ref="section" class="mt-20 pt-20 font-secondary bg-gradient-to-r from-black to-[#333] text-white">
    <div class="md:container px-4">
      <div ref="faqRow" class="md:flex gap-8 md:opacity-0">
        <h1 ref="faqTitle"
            class="text-3xl md:text-6xl md:leading-[70px] text-center md:text-start md:max-w-lg md:opacity-0 md:translate-x-[-50px]">
          foire aux questions <br> (faq)
        </h1>
        <div ref="faqCard"
             class="flex-1 bg-white rounded-2xl text-black p-6 max-w-xl ml-auto md:opacity-0 md:translate-x-[50px] mt-10 md:mt-0">
          <Tabs v-model="activeTab" class="w-full ">
            <TabsList class="grid w-full grid-cols-2 bg-[#E5E7EB] rounded-4xl h-14 px-2 ">
              <TabsTrigger value="tab1" class="rounded-4xl h-11 font-semibold text-xs md:text-lg">
                propriétaires
              </TabsTrigger>
              <TabsTrigger value="tab2" class="rounded-4xl h-11 font-semibold text-xs md:text-lg">
                investisseurs
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div class="mt-6">
            <FAQs v-if="activeTab == 'tab1'"/>
            <FAQs2 v-else/>
            <!-- <div class="mt-6 text-center">
              <GsapButton variant="outlined"
                          class="!rounded-full h-16 px-10 !text-3xl !border border-black bg-gradient-to-b from-black to-[#333]  hover:text-black"
              >
                nous contactez
              </GsapButton>
            </div> -->
          </div>
        </div>
      </div>

      <div ref="contactRow" class="flex flex-col md:flex-row gap-8 mt-10 md:mt-40 md:opacity-0">
        <div class="flex-1">
          <div ref="contactForm"
               class="md:max-w-2xl bg-white rounded-2xl text-black p-6 md:opacity-0 md:translate-y-10 md:scale-95">
            <CForm class="space-y-7 [&_label]:mb-4 font-medium text-muted-foreground" :initialValues="form"
                   :schema="schema">
              <CField label="nom complet" name="name">
                <CInput class="border-0 bg-[#F6F7F6] rounded-full " v-model="form.email" placeholder="votre nom"
                        type="text"/>
              </CField>
              <CField label="adresse email" name="email">
                <CInput class="border-0 bg-[#F6F7F6] rounded-full" v-model="form.email" placeholder="votre@email.com"
                        type="text"/>
              </CField>
              <CField label="message" name="email">
                <Textarea class="border-0 bg-[#F6F7F6] rounded-2xl h-40" placeholder="écrivez votre message" rows="10"/>
              </CField>

              <GsapButton
                  variant="outlined"
                  class="!rounded-full h-12 px-10 mt-6 !border border-black bg-gradient-to-b from-black to-[#333] w-full hover:text-black md:h-16 md:!text-3xl ">
                envoyer le message
                <ArrowRight class="ms-auto"/>
              </GsapButton>

            </CForm>
          </div>
        </div>

        <div ref="contactContent" class="max-w-2xl flex flex-col justify-between md:opacity-0">
          <h1 ref="contactTitle"
              class="text-3xl md:text-6xl md:leading-[70px] font-semibold ml-auto md:opacity-0 md:translate-x-[50px]">
            prêt à changer les règles de l'immobilier ?
          </h1>
          <div ref="contactText" class="space-y-6 md:space-y-12 md:opacity-0 md:translate-y-10 mt-10 md:mt-0">
            <p>que vous souhaitiez vendre votre bien en toute discrétion ou accéder à des opportunités d'investissement
              exclusives, notre équipe est à votre écoute.</p>
            <p>remplissez le formulaire ci-dessous ou écrivez-nous directement à kaliva@kaliva.ch. Nous nous engageons à
              vous répondre sous 48 heures.</p>
          </div>
        </div>
      </div>
    </div>

    <Footer id="contact" />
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
import FAQs2 from "~/components/homepage/FAQs2.vue";
import CForm from "~/components/common/form/CForm.vue";
import PasswordInput from "~/components/common/form/PasswordInput.vue";
import CField from "~/components/common/form/CField.vue";
import CInput from "~/components/common/form/CInput.vue";
import {email, helpers, required} from "@vuelidate/validators";
import {ArrowRight} from 'lucide-vue-next'
import {Textarea} from '@/components/ui/textarea'
import Footer from "~/components/homepage/Footer.vue";
import GsapButton from '@/components/common/GsapButton.vue'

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
const activeTab = ref('tab1');

const loading = ref(false)
const form = ref({
  email: '',
  password: ''
})

const schema = {
  email: {
    email: helpers.withMessage('entrer un email valide', email),
    required: helpers.withMessage('Email est requis', required)
  },
  password: {required: helpers.withMessage('Mot de passe est requis', required)}
}

onMounted(() => {
  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section.value,
        start: "top top",
        end: "+=5",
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

  })
});
</script>
