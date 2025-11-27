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
      <Button variant="outlined" class="!rounded-full h-16 px-10 !text-3xl !border border-black
         bg-gradient-to-b from-black to-[#333]
         hover:from-white hover:to-white hover:text-black">
        rejoindre <span class="font-dancuq">KALIVA</span>
      </Button>
    </div>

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
          title: 'pourquoi l’abonnement (CHF 2’500/an) ?',
          content:
              'accès à des biens hors marché, dossiers vérifiés, zéro frais d’agence. le gain de temps et l’absence de commission rentabilisent souvent l’abonnement dès la première acquisition.'
        },
        {
          title: 'qualité & exclusivité des biens',
          content:
              'chaque bien est visité et validé avant publication. dossier complet pour décider vite. off-market : ces opportunités ne sont pas sur les portails publics.'
        },
        {
          title: 'processus d’offre : enchères ?',
          content:
              'non. offre confidentielle via la plateforme, transmise au vendeur et non visible des autres investisseurs — pas de surenchère artificielle.'
        },
        {
          title: 'et si mon offre est sous le prix de réserve ?',
          content:
              'le vendeur n’est pas tenu d’accepter. il peut négocier ou vous contacter ; nous facilitons la mise en relation.'
        },
        {
          title: 'y a-t-il d’autres frais ?',
          content:
              'pas de commission d’agence. restent les frais classiques d’acquisition (notaire, droits, financement).'
        },

      ]
    }
  }
}
</script>
