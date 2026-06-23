<template>
  <section class="logo-wall py-12" v-scroll-reveal>
    <v-container>
      <p class="text-center text-body-1 grey--text text--darken-1 mb-8">
        Meer dan <AnimatedCounter :target="136524" /> bedrijven geloven al in de kracht van Yuki's online boekhoudprogramma.
        <br />Ben jij de volgende?
      </p>
      <div class="logo-wall__grid">
        <img v-for="logo in logos" :key="logo.src" :src="logo.src" :alt="logo.alt" class="logo-wall__item" />
      </div>
    </v-container>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import AnimatedCounter from '@/components/common/AnimatedCounter.vue'

export default defineComponent({
  name: 'LogoWall',
  components: { AnimatedCounter },
  setup() {
    const logos = [
      { src: '/images/Logowall_NL_bentacera.png', alt: 'Bentacera' },
      { src: '/images/bamboek-logo-2.png', alt: 'Bamboek' },
      { src: '/images/Logowall_NL_oamkb.png', alt: 'OA MKB' },
      { src: '/images/Blinck-accountants-adviseurs.png', alt: 'Blinck' },
      { src: '/images/Logowall_NL_Spotler.png', alt: 'Spotler' },
      { src: '/images/Logowall_NL_Kippie.png', alt: 'Kippie' },
      { src: '/images/Logo-Practical.png', alt: 'Practical' },
      { src: '/images/easymkb-logo-1-440x440.png', alt: 'EasyMKB' },
    ]
    return { logos }
  },
})
</script>

<style scoped lang="scss">
.logo-wall {
  background: white;

  &__grid {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 40px;
  }

  &__item {
    height: 40px;
    width: auto;
    filter: grayscale(100%);
    opacity: 0.6;
    transition: all 0.2s ease;

    &:hover {
      filter: grayscale(0%);
      opacity: 1;
    }
  }
}
</style>
