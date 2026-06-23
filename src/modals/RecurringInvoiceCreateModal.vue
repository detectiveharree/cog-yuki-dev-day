<template>
  <v-dialog :value="true" max-width="500" @click:outside="$emit('close')">
    <v-card>
      <v-card-title>RecurringInvoiceCreateModal<v-spacer /><v-btn icon @click="$emit('close')"><v-icon>mdi-close</v-icon></v-btn></v-card-title>
      <v-card-text><p>Coming soon</p></v-card-text>
    </v-card>
  </v-dialog>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'RecurringInvoiceCreateModal', emits: ['close'] })
</script>
