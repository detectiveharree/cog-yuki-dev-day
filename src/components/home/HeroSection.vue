<template>
  <section class="hero">
    <v-container>
      <v-row align="center">
        <v-col cols="12" md="6">
          <h1 class="hero__title">
            Yuki, hét <span class="hero__highlight">online boekhoudprogramma</span>
            voor accountants en ondernemers
          </h1>
          <p class="hero__subtitle mt-4">
            Een geautomatiseerde boekhouding zorgt ervoor dat jij kan focussen op wat écht telt:
            je kantoor of bedrijf laten groeien.
          </p>
          <ul class="hero__benefits mt-4">
            <li v-for="benefit in benefits" :key="benefit">
              <v-icon color="success" small class="mr-2">mdi-check</v-icon>
              {{ benefit }}
            </li>
          </ul>
          <div class="mt-6">
            <v-btn color="primary" large to="/demo" class="mr-3">Ontdek de voordelen</v-btn>
            <v-btn outlined large to="/demo">Starten met Yuki</v-btn>
          </div>
        </v-col>
        <v-col cols="12" md="6">
          <img
            src="/images/ATL-header-08-2-1280x968.png-1.webp"
            alt="Yuki platform"
            class="hero__image"
          />
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'HeroSection',
  setup() {
    const benefits = [
      'Je boekhouding efficiënter en eenvoudiger maken',
      'Klanten nog beter van dienst zijn',
      'Je administratie tot een minimum beperken',
    ]
    return { benefits }
  },
})
</script>

<style scoped lang="scss">
.hero {
  padding: 80px 0;
  background: linear-gradient(135deg, #f8f6fc 0%, #ffffff 100%);

  &__title {
    font-size: 2.5rem;
    font-weight: 800;
    line-height: 1.2;
    color: #1a1a2e;
  }

  &__highlight {
    background: linear-gradient(135deg, $yuki-purple, $yuki-orange);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  &__subtitle {
    font-size: 1.125rem;
    color: #4a4a6a;
    line-height: 1.6;
  }

  &__benefits {
    list-style: none;
    padding: 0;

    li {
      padding: 6px 0;
      font-weight: 500;
    }
  }

  &__image {
    width: 100%;
    height: auto;
    border-radius: 12px;
  }
}
</style>
