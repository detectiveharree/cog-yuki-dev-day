<template>
  <div class="home">
    <HeroSection />
    <LogoWall />
    <FeaturesSection />
    <TestimonialsSection />
    <PricingCta />
    <PartnerMap />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import HeroSection from '@/components/home/HeroSection.vue'
import LogoWall from '@/components/home/LogoWall.vue'
import FeaturesSection from '@/components/home/FeaturesSection.vue'
import TestimonialsSection from '@/components/home/TestimonialsSection.vue'
import PricingCta from '@/components/home/PricingCta.vue'
import PartnerMap from '@/components/home/PartnerMap.vue'

export default defineComponent({
  name: 'HomeView',
  components: {
    HeroSection,
    LogoWall,
    FeaturesSection,
    TestimonialsSection,
    PricingCta,
    PartnerMap,
  },
})
</script>
