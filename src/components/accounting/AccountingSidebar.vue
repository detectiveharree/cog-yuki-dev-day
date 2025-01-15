<template>
  <v-card flat>
    <v-list dense nav>
      <v-list-item
        v-for="item in menuItems"
        :key="item.route"
        :to="item.route"
        exact
      >
        <v-list-item-icon>
          <v-icon small>{{ item.icon }}</v-icon>
        </v-list-item-icon>
        <v-list-item-content>
          <v-list-item-title>{{ item.label }}</v-list-item-title>
        </v-list-item-content>
      </v-list-item>
    </v-list>
  </v-card>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'AccountingSidebar',
  setup() {
    const menuItems = [
      { label: 'Facturen', route: '/boekhouding/facturen', icon: 'mdi-file-document-outline' },
      { label: 'Terugkerend', route: '/boekhouding/terugkerende-facturen', icon: 'mdi-refresh' },
      { label: 'Bankafschriften', route: '/boekhouding/bankafschriften', icon: 'mdi-bank' },
      { label: 'Grootboek', route: '/boekhouding/grootboek', icon: 'mdi-book-open-variant' },
    ]
    return { menuItems }
  },
})
</script>
