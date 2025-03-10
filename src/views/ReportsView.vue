<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12" md="3">
        <v-card>
          <v-list dense>
            <v-list-item
              v-for="report in reportLinks"
              :key="report.route"
              :to="report.route"
              exact
            >
              <v-list-item-icon>
                <v-icon>{{ report.icon }}</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title>{{ report.label }}</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
      <v-col cols="12" md="9">
        <router-view />
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'ReportsView',
  setup() {
    const reportLinks = [
      { label: 'BTW-aangifte', route: '/rapportages/btw', icon: 'mdi-percent' },
      { label: 'Balans', route: '/rapportages/balans', icon: 'mdi-scale-balance' },
      { label: 'Winst & Verlies', route: '/rapportages/winst-verlies', icon: 'mdi-chart-line' },
    ]
    return { reportLinks }
  },
})
</script>
