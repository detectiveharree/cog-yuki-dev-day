<template>
  <v-list dense>
    <v-list-item v-for="(item, i) in displayItems" :key="i" class="px-0">
      <v-list-item-icon class="mr-3">
        <v-icon small :color="item.color">{{ item.icon }}</v-icon>
      </v-list-item-icon>
      <v-list-item-content>
        <v-list-item-title class="text-body-2">{{ item.text }}</v-list-item-title>
        <v-list-item-subtitle class="text-caption">{{ item.time }}</v-list-item-subtitle>
      </v-list-item-content>
    </v-list-item>
  </v-list>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import type { PropType } from 'vue'

interface ActivityItem {
  text: string
  time: string
  icon: string
  color: string
}

export default defineComponent({
  name: 'ActivityFeed',
  props: {
    items: { type: Array as PropType<ActivityItem[]>, default: () => [] },
  },
  setup(props) {
    const displayItems = computed<ActivityItem[]>(() => {
      if (props.items.length) return props.items
      return [
        { text: 'Factuur #2024-089 betaald door Blinck', time: '2 minuten geleden', icon: 'mdi-check-circle', color: 'success' },
        { text: 'Bankafschrift ING verwerkt', time: '15 minuten geleden', icon: 'mdi-bank', color: 'info' },
        { text: 'Nieuwe factuur aangemaakt voor Spotler', time: '1 uur geleden', icon: 'mdi-file-document-plus', color: 'primary' },
        { text: 'BTW-aangifte Q1 ingediend', time: '3 uur geleden', icon: 'mdi-send', color: 'success' },
        { text: 'Document herkend: inkoopfactuur', time: '5 uur geleden', icon: 'mdi-scan-helper', color: 'warning' },
      ]
    })
    return { displayItems }
  },
})
</script>
