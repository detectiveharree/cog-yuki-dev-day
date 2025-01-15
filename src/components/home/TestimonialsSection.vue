<template>
  <section class="testimonials py-16">
    <v-container>
      <h2 class="text-h4 text-center font-weight-bold mb-12">Wat onze klanten zeggen</h2>
      <swiper :options="swiperOptions" class="testimonials__slider">
        <swiper-slide v-for="testimonial in testimonials" :key="testimonial.name">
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
        </swiper-slide>
      </swiper>
    </v-container>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'TestimonialsSection',
  setup() {
    const swiperOptions = {
      slidesPerView: 1,
      spaceBetween: 24,
      autoplay: { delay: 5000 },
      breakpoints: { 960: { slidesPerView: 2 } },
    }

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

    return { swiperOptions, testimonials }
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
