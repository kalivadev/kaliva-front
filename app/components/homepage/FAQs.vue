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
          title: 'Comment fonctionne Kaliva pour vendre mon bien ?',
          content:
              'Zuporta is a pay-per-session support platform that connects you with certified wellness coaches in real time. Whether you’re feeling overwhelmed, facing a life transition, or simply need someone to talk to, our coaches are here to listen, guide, and support you—right when you need it most.'
        },
        {
          title: 'Que signifie "zéro commission" ? Comment Kaliva est-il rémunéré ?',
          content:
              'Zuporta is a pay-per-session support platform that connects you with certified wellness coaches in real time. Whether you’re feeling overwhelmed, facing a life transition, or simply need someone to talk to, our coaches are here to listen, guide, and support you—right when you need it most.'
        },
        {
          title: 'Mon annonce sera-t-elle visible sur les grands portails immobiliers ?',
          content:
              'Zuporta is a pay-per-session support platform that connects you with certified wellness coaches in real time. Whether you’re feeling overwhelmed, facing a life transition, or simply need someone to talk to, our coaches are here to listen, guide, and support you—right when you need it most.'
        },

      ]
    }
  }
}
</script>
