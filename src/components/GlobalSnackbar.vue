<template>
  <v-snackbar
    v-model="ui.snackbar.visible"
    :color="ui.snackbar.type"
    timeout="4000"
    top
    right
  >
    {{ ui.snackbar.message }}
    <template #action="{ attrs }">
      <v-btn text v-bind="attrs" @click="ui.hideSnackbar()">Sluiten</v-btn>
    </template>
  </v-snackbar>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useUiStore } from '@/stores/ui'

export default defineComponent({
  name: 'GlobalSnackbar',
  setup() {
    const ui = useUiStore()
    return { ui }
  },
})
</script>
