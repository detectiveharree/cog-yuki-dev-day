<template>
  <div>
    <h2 class="text-h5 mb-4">{{ $t('reports.profitLoss.title') }}</h2>

    <v-card class="mb-4">
      <v-card-text>
        <v-row align="center">
          <v-col cols="auto">
            <v-text-field v-model="periodStart" type="date" label="Van" outlined dense hide-details />
          </v-col>
          <v-col cols="auto">
            <v-text-field v-model="periodEnd" type="date" label="Tot" outlined dense hide-details />
          </v-col>
          <v-col cols="auto">
            <v-btn color="primary" @click="fetchReport" :loading="loading">
              {{ $t('common.generate') }}
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <v-card v-if="report">
      <v-card-text>
        <h3 class="text-h6 mb-2">Omzet</h3>
        <v-simple-table dense>
          <tbody>
            <tr v-for="cat in report.revenue" :key="cat.code">
              <td>{{ cat.code }} - {{ cat.name }}</td>
              <td class="text-right">{{ formatCurrency(cat.amount) }}</td>
            </tr>
            <tr class="font-weight-bold">
              <td>Totaal omzet</td>
              <td class="text-right">{{ formatCurrency(report.totalRevenue) }}</td>
            </tr>
          </tbody>
        </v-simple-table>

        <h3 class="text-h6 mt-6 mb-2">Kosten</h3>
        <v-simple-table dense>
          <tbody>
            <tr v-for="cat in report.expenses" :key="cat.code">
              <td>{{ cat.code }} - {{ cat.name }}</td>
              <td class="text-right">{{ formatCurrency(cat.amount) }}</td>
            </tr>
            <tr class="font-weight-bold">
              <td>Totaal kosten</td>
              <td class="text-right">{{ formatCurrency(report.totalExpenses) }}</td>
            </tr>
          </tbody>
        </v-simple-table>

        <v-divider class="my-4" />
        <div class="d-flex justify-space-between text-h6">
          <span>Nettoresultaat</span>
          <span :class="report.netResult >= 0 ? 'success--text' : 'error--text'">
            {{ formatCurrency(report.netResult) }}
          </span>
        </div>
      </v-card-text>
    </v-card>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { reportService, type ProfitLoss } from '@/services/report.service'
import { formatCurrency } from '@/utils/formatters'

export default defineComponent({
  name: 'ProfitLossView',
  setup() {
    const periodStart = ref(new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0])
    const periodEnd = ref(new Date().toISOString().split('T')[0])
    const report = ref<ProfitLoss | null>(null)
    const loading = ref(false)

    async function fetchReport(): Promise<void> {
      loading.value = true
      report.value = await reportService.getProfitLoss(periodStart.value, periodEnd.value)
      loading.value = false
    }

    return { periodStart, periodEnd, report, loading, fetchReport, formatCurrency }
  },
})
</script>
