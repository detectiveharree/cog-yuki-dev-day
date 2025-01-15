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
import mapboxgl from 'mapbox-gl'

export default defineComponent({
  name: 'PartnerMap',
  setup() {
    const mapContainer = ref<HTMLElement | null>(null)
    let map: mapboxgl.Map | null = null

    onMounted(() => {
      const token = import.meta.env.VITE_MAPBOX_TOKEN
      if (!token || !mapContainer.value) return

      mapboxgl.accessToken = token
      map = new mapboxgl.Map({
        container: mapContainer.value,
        style: 'mapbox://styles/yukisoftware/cmm1rubj8005701qp1e7fe2sa',
        center: [5.2913, 52.1326],
        zoom: 7,
      })

      map.addControl(new mapboxgl.NavigationControl(), 'top-right')
    })

    onBeforeUnmount(() => {
      map?.remove()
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
