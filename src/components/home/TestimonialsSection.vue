<template>
  <section class="testimonials py-16" v-scroll-reveal>
    <v-container>
      <h2 class="text-h4 text-center font-weight-bold mb-12">Wat onze klanten zeggen</h2>
      <v-row>
        <v-col v-for="testimonial in testimonials" :key="testimonial.name" cols="12" md="4">
          <v-card flat class="pa-8 testimonials__card">
            <p class="text-body-1 font-italic mb-4">"{{ testimonial.quote }}"</p>
            <div class="d-flex align-center">
              <v-avatar size="48" color="primary lighten-4" class="mr-3">
                <span class="primary--text text-body-2">{{ testimonial.initials }}</span>
              </v-avatar>
              <div>
                <p class="text-subtitle-2 mb-0">{{ testimonial.name }}</p>
                <p class="text-caption grey--text mb-0">{{ testimonial.role }}</p>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'TestimonialsSection',
  setup() {
    const testimonials = [
      {
        quote: 'Yuki heeft onze verwerkingstijd met 60% teruggebracht. De automatische herkenning werkt fantastisch.',
        name: 'Jan de Vries',
        role: 'Partner bij Blinck Accountants',
        initials: 'JV',
      },
      {
        quote: 'Eindelijk een boekhoudplatform dat écht samenwerken met klanten mogelijk maakt.',
        name: 'Lisa Bakker',
        role: 'Directeur EasyMKB',
        initials: 'LB',
      },
      {
        quote: 'De kwaliteitsmonitor geeft ons continue feedback over de administratie. Dat is uniek.',
        name: 'Peter Jansen',
        role: 'CFO Borgdorff Makelaars',
        initials: 'PJ',
      },
    ]

    return { testimonials }
  },
})
</script>

<style scoped lang="scss">
.testimonials {
  background: white;

  &__card {
    border: 1px solid #eee;
    border-radius: 12px;
  }
}
</style>
