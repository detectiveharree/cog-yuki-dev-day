<template>
  <section class="partner-map py-16">
    <v-container>
      <h2 class="text-h4 text-center font-weight-bold mb-4">Vind een Yuki-partner bij jou in de buurt</h2>
      <p class="text-center text-body-1 grey--text mb-8">
        Meer dan 700 accountantskantoren in Nederland en België werken met Yuki.
      </p>
      <div ref="mapContainer" class="partner-map__container" />
    </v-container>
  </section>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, onBeforeUnmount } from 'vue'
// TODO: mapbox-gl import disabled until VITE_MAPBOX_TOKEN is configured
// import mapboxgl from 'mapbox-gl'

export default defineComponent({
  name: 'PartnerMap',
  setup() {
    const mapContainer = ref<HTMLElement | null>(null)
    let map: any = null

    onMounted(() => {
      // Map initialization disabled — requires VITE_MAPBOX_TOKEN
      if (mapContainer.value) {
        mapContainer.value.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;background:#e8e0f0;border-radius:12px;"><p style="color:#6B2FAD;font-size:1.1rem;">Kaart laden... (Mapbox token vereist)</p></div>'
      }
    })

    onBeforeUnmount(() => {
      // cleanup
    })

    return { mapContainer }
  },
})
</script>

<style scoped lang="scss">
.partner-map {
  background: $yuki-bg;

  &__container {
    width: 100%;
    height: 480px;
    border-radius: 12px;
    overflow: hidden;
  }
}
</style>
