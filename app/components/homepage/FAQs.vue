<template>
  <Accordion :default-value="1" class="w-full space-y-2" collapsible type="single">
    <AccordionItem v-for="(question, index) in questions" :key="index" :value="question.title">
      <AccordionTrigger class="border-0">
        <h6 class="text-base md:text-3xl">{{ question.title }}</h6>
      </AccordionTrigger>
      <AccordionContent class="text-[20px]">
        {{ question.content }}
      </AccordionContent>
    </AccordionItem>

    <div class="mt-6 text-center">
      <a href="mailto:contact@kaliva.ch">
        <Button variant="outlined" class="!rounded-full h-16 px-10 !text-3xl !border border-black
           bg-gradient-to-b from-black to-[#333]
           hover:from-white hover:to-white hover:text-black">
          nous contacter
        </Button>
      </a>
    </div>
    
  </Accordion>
</template>

<script>
import gsap from "gsap";
import { Search } from 'lucide-vue-next'
import GsapButton from '@/components/common/GsapButton.vue'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'

export default {
  components: { Search, Accordion, AccordionContent, AccordionItem, AccordionTrigger },
  data() {
    return {
      questions: [
        {
          title: 'zéro commission : combien ça coûte ?',
          content:
            'aucun pourcentage sur le prix de vente. un forfait fixe et transparent couvre la préparation du dossier, la vérification et la diffusion auprès de notre réseau d’investisseurs qualifiés.'
        },
        {
          title: 'qui voit mon bien ?',
          content:
            'diffusion off-market uniquement à nos membres vérifiés. aucune publication sur les portails publics. les offres vous sont transmises directement.'
        },
        {
          title: 'comment être sûr du sérieux des acheteurs ?',
          content:
            'accès payant à la plateforme + filtrage KYC/solvabilité. Nous ne laissons entrer que des investisseurs capables de se positionner.'
        },
        {
          title: 'prix de réserve : suis-je obligé de vendre ?',
          content:
            'non. le prix de réserve est votre filet de sécurité. s’il n’est pas atteint, vous gardez la main : accepter, négocier ou retirer.'
        },
        {
          title: 'délais',
          content:
            'mise en avant 30 jours dans notre réseau pour capter des offres fermes rapidement, sans visites à rallonge ni négociations interminables.'
        },

      ]
    }
  }
}
</script>
