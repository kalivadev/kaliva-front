<template>
  <Accordion :default-value="1" class="w-full space-y-2" collapsible type="single">
    <AccordionItem v-for="(question, index) in questions" :key="index" :value="question.title">
      <AccordionTrigger class="border-0">
        <h6 class="text-base md:text-xl">{{ question.title }}</h6>
      </AccordionTrigger>
      <AccordionContent>
        {{ question.content }}
      </AccordionContent>
    </AccordionItem>
  </Accordion>

</template>

<script>
import { Search } from 'lucide-vue-next'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'

export default {
  components: {Search, Accordion, AccordionContent, AccordionItem, AccordionTrigger},
  data() {
    return {
      questions: [
        {
          title: 'Zéro commission : combien ça coûte ?',
          content:
              'Aucun pourcentage sur le prix de vente. Un forfait fixe et transparent couvre la préparation du dossier, la vérification et la diffusion auprès de notre réseau d’investisseurs qualifiés.'
        },
        {
          title: 'Qui voit mon bien ?',
          content:
              'Diffusion off-market uniquement à nos membres vérifiés. Aucune publication sur les portails publics. Les offres vous sont transmises directement.'
        },
        {
          title: 'Comment être sûr du sérieux des acheteurs ?',
          content:
              'Accès payant à la plateforme + filtrage KYC/solvabilité. Nous ne laissons entrer que des investisseurs capables de se positionner.'
        },
        {
          title: 'Prix de réserve : suis-je obligé de vendre ?',
          content:
              'Non. Le prix de réserve est votre filet de sécurité. S’il n’est pas atteint, vous gardez la main : accepter, négocier ou retirer.'
        },
        {
          title: 'Délais',
          content:
              'Mise en avant 30 jours dans notre réseau pour capter des offres fermes rapidement, sans visites à rallonge ni négociations interminables.'
        },

      ]
    }
  }
}
</script>
