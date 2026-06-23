<template>
  <section class="pricing-cta py-16" v-scroll-reveal>
    <v-container>
      <v-card flat class="pricing-cta__card pa-12 text-center">
        <h2 class="text-h4 white--text font-weight-bold mb-4">Klaar om te starten?</h2>
        <p class="text-body-1 white--text mb-6" style="opacity: 0.9">
          Ontdek hoe Yuki jouw boekhouding eenvoudiger maakt. Vraag een gratis demo aan.
        </p>
        <v-btn large color="white" class="primary--text" to="/demo">Boek een demo</v-btn>
      </v-card>
    </v-container>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({ name: 'PricingCta' })
</script>

<style scoped lang="scss">
.pricing-cta {
  &__card {
    background: linear-gradient(135deg, $yuki-purple 0%, $yuki-purple-dark 100%);
    border-radius: 24px;
  }
}
</style>
