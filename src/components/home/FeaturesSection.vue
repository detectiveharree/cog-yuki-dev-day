<template>
  <section class="features py-16" v-scroll-reveal>
    <v-container>
      <h2 class="text-h4 text-center font-weight-bold mb-12">Waarom Yuki?</h2>
      <v-row>
        <v-col v-for="feature in features" :key="feature.title" cols="12" md="4">
          <v-card flat class="text-center pa-6 features__card" :class="{ 'features__card--hover': hovered === feature.title }" @mouseenter="hovered = feature.title" @mouseleave="hovered = ''">
            <v-icon size="48" color="primary" class="mb-4">{{ feature.icon }}</v-icon>
            <h3 class="text-h6 mb-2">{{ feature.title }}</h3>
            <p class="text-body-2 grey--text">{{ feature.description }}</p>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
  name: 'FeaturesSection',
  setup() {
    // BUG: hover state is tracked but the --hover class has no visual effect
    const hovered = ref('')
    const features = [
      {
        icon: 'mdi-robot',
        title: 'Automatisch verwerken',
        description: 'Documenten worden automatisch herkend, verwerkt en geboekt. Geen handmatig invoerwerk meer.',
      },
      {
        icon: 'mdi-chart-timeline-variant-shimmer',
        title: 'Real-time inzicht',
        description: 'Altijd up-to-date financiële rapportages en een kwaliteitsmonitor voor je administratie.',
      },
      {
        icon: 'mdi-account-group',
        title: 'Samenwerken',
        description: 'Werk naadloos samen met je klanten, collega\'s en externe partijen in één platform.',
      },
    ]
    return { features, hovered }
  },
})
</script>

<style scoped lang="scss">
.features {
  background: $yuki-bg;

  &__card {
    border-radius: 16px;
    /* TODO: Interactive hover — the CSS transition is defined but the hover
       transform/glow effect doesn't work because the --hover class has no styles.
       Fix: Add styles for .features__card--hover that lift the card and add a glow:
         transform: translateY(-8px);
         box-shadow: 0 12px 40px rgba(107, 47, 173, 0.15);
    */
    transition: transform 0.3s ease, box-shadow 0.3s ease;

    &--hover {
      /* BUG: This class is applied on hover but has no visual styles */
    }
  }
}
</style>
