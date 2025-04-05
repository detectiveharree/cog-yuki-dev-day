<template>
  <div>
    <h2 class="text-h5 mb-4">{{ $t('reports.balance.title') }}</h2>

    <v-card class="mb-4">
      <v-card-text>
        <v-row align="center">
          <v-col cols="auto">
            <v-text-field v-model="date" type="date" label="Peildatum" outlined dense hide-details />
          </v-col>
          <v-col cols="auto">
            <v-btn color="primary" @click="fetchReport" :loading="loading">
              {{ $t('common.generate') }}
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <v-row v-if="report">
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>Activa</v-card-title>
          <v-card-text>
            <BalanceCategoryTree :categories="report.assets" />
            <v-divider class="my-2" />
            <div class="d-flex justify-space-between font-weight-bold">
              <span>Totaal activa</span>
              <span>{{ formatCurrency(report.totalAssets) }}</span>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>Passiva</v-card-title>
          <v-card-text>
            <BalanceCategoryTree :categories="report.liabilities" label="Schulden" />
            <BalanceCategoryTree :categories="report.equity" label="Eigen vermogen" class="mt-4" />
            <v-divider class="my-2" />
            <div class="d-flex justify-space-between font-weight-bold">
              <span>Totaal passiva</span>
              <span>{{ formatCurrency(report.totalLiabilitiesAndEquity) }}</span>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { reportService, type BalanceSheet } from '@/services/report.service'
import { formatCurrency } from '@/utils/formatters'
import BalanceCategoryTree from '../components/BalanceCategoryTree.vue'

export default defineComponent({
  name: 'BalanceSheetView',
  components: { BalanceCategoryTree },
  setup() {
    const date = ref(new Date().toISOString().split('T')[0])
    const report = ref<BalanceSheet | null>(null)
    const loading = ref(false)

    async function fetchReport(): Promise<void> {
      loading.value = true
      report.value = await reportService.getBalanceSheet(date.value)
      loading.value = false
    }

    return { date, report, loading, fetchReport, formatCurrency }
  },
})
</script>
