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
          title: 'Pourquoi l’abonnement (CHF 2’500/an) ?',
          content:
              'Accès à des biens hors marché, dossiers vérifiés, zéro frais d’agence. Le gain de temps et l’absence de commission rentabilisent souvent l’abonnement dès la première acquisition.'
        },
        {
          title: 'Qualité & exclusivité des biens',
          content:
              'Chaque bien est visité et validé avant publication. Dossier complet pour décider vite. Off-market : ces opportunités ne sont pas sur les portails publics.'
        },
        {
          title: 'Processus d’offre : enchères ?',
          content:
              'Non. Offre confidentielle via la plateforme, transmise au vendeur et non visible des autres investisseurs — pas de surenchère artificielle.'
        },
        {
          title: 'Et si mon offre est sous le prix de réserve ?',
          content:
              'Le vendeur n’est pas tenu d’accepter. Il peut négocier ou vous contacter ; nous facilitons la mise en relation.'
        },
        {
          title: 'Y a-t-il d’autres frais ?',
          content:
              'Pas de commission d’agence. Restent les frais classiques d’acquisition (notaire, droits, financement).'
        },

      ]
    }
  }
}
</script>
