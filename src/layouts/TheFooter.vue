<template>
  <v-footer dark color="#2d1b4e" class="mt-12 pa-8">
    <v-container>
      <v-row>
        <v-col cols="12" md="3">
          <img src="/images/logo--header-white.svg" alt="Yuki" height="28" class="mb-4" />
          <p class="text-body-2 grey--text text--lighten-1">
            Yuki, hét online boekhoudprogramma voor accountants en ondernemers.
          </p>
        </v-col>
        <v-col cols="12" md="3">
          <h4 class="text-subtitle-2 white--text mb-3">Yuki</h4>
          <FooterLink to="/over-ons">Over ons</FooterLink>
          <FooterLink to="/nieuws">Nieuws</FooterLink>
          <FooterLink to="/partners">Partner Locator</FooterLink>
          <FooterLink to="/integraties">Koppelingen</FooterLink>
          <FooterLink to="/contact">Contact</FooterLink>
        </v-col>
        <v-col cols="12" md="3">
          <h4 class="text-subtitle-2 white--text mb-3">Vergelijken</h4>
          <FooterLink to="/vergelijk/exact">Yuki vs. Exact Online</FooterLink>
          <FooterLink to="/vergelijk/twinfield">Yuki vs. Twinfield</FooterLink>
          <FooterLink to="/vergelijk/afas">Yuki vs. AFAS</FooterLink>
        </v-col>
        <v-col cols="12" md="3">
          <h4 class="text-subtitle-2 white--text mb-3">Support</h4>
          <FooterLink to="/support">Helpcentrum</FooterLink>
          <FooterLink to="/demo">Demo aanvragen</FooterLink>
          <FooterLink href="https://support.yuki.nl">API documentatie</FooterLink>
        </v-col>
      </v-row>
      <v-divider dark class="my-6" />
      <v-row align="center">
        <v-col cols="12" md="6">
          <p class="text-caption grey--text text--lighten-1 mb-0">
            &copy; {{ currentYear }} The Yuki Company
          </p>
        </v-col>
        <v-col cols="12" md="6" class="text-right">
          <a href="https://www.visma.com" target="_blank" class="d-inline-block">
            <img src="/images/logo--footer-26.svg" alt="Visma" height="20" />
          </a>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import FooterLink from '@/components/common/FooterLink.vue'

export default defineComponent({
  name: 'TheFooter',
  components: { FooterLink },
  setup() {
    return { currentYear: new Date().getFullYear() }
  },
})
</script>
