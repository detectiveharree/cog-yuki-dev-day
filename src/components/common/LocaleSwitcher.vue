<template>
  <v-menu offset-y>
    <template #activator="{ on, attrs }">
      <v-btn text small v-bind="attrs" v-on="on">
        {{ currentLocale.toUpperCase() }}
        <v-icon small right>mdi-chevron-down</v-icon>
      </v-btn>
    </template>
    <v-list dense>
      <v-list-item v-for="loc in locales" :key="loc.code" @click="switchLocale(loc.code)">
        <v-list-item-title>{{ loc.label }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script lang="ts">
import { defineComponent, computed, getCurrentInstance } from 'vue'

export default defineComponent({
  name: 'LocaleSwitcher',
  setup() {
    const instance = getCurrentInstance()
    const i18n = instance?.proxy.$i18n

    const locales = [
      { code: 'nl', label: 'NL | Nederlands' },
      { code: 'fr', label: 'FR | Français' },
      { code: 'en', label: 'EN | English' },
    ]

    const currentLocale = computed(() => i18n?.locale ?? 'nl')

    function switchLocale(code: string): void {
      if (i18n) i18n.locale = code
    }

    return { locales, currentLocale, switchLocale }
  },
})
</script>
