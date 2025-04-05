<template>
  <div>
    <h2 class="text-h5 mb-4">{{ $t('reports.vat.title') }}</h2>

    <v-card class="mb-4">
      <v-card-text>
        <v-row align="center">
          <v-col cols="auto">
            <v-select
              v-model="year"
              :items="years"
              label="Jaar"
              outlined
              dense
              hide-details
            />
          </v-col>
          <v-col cols="auto">
            <v-select
              v-model="quarter"
              :items="quarters"
              label="Kwartaal"
              outlined
              dense
              hide-details
            />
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
        <v-simple-table>
          <tbody>
            <tr>
              <td class="font-weight-medium">Omzet BTW</td>
              <td class="text-right">{{ formatCurrency(report.salesVat) }}</td>
            </tr>
            <tr>
              <td class="font-weight-medium">Voorbelasting</td>
              <td class="text-right">{{ formatCurrency(report.purchaseVat) }}</td>
            </tr>
            <tr class="font-weight-bold">
              <td>Te betalen / ontvangen</td>
              <td class="text-right">{{ formatCurrency(report.vatDue) }}</td>
            </tr>
          </tbody>
        </v-simple-table>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn text @click="exportReport">
          <v-icon left>mdi-download</v-icon>
          Exporteren
        </v-btn>
        <v-btn color="primary" @click="submitReport" :disabled="report.submitted">
          {{ report.submitted ? 'Ingediend' : 'Indienen bij Belastingdienst' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { reportService, type VatReport } from '@/services/report.service'
import { formatCurrency } from '@/utils/formatters'
import { saveAs } from 'file-saver'

export default defineComponent({
  name: 'VatReportView',
  setup() {
    const currentYear = new Date().getFullYear()
    const year = ref(currentYear)
    const quarter = ref(Math.ceil((new Date().getMonth() + 1) / 3))
    const report = ref<VatReport | null>(null)
    const loading = ref(false)

    const years = Array.from({ length: 5 }, (_, i) => currentYear - i)
    const quarters = [
      { text: 'Q1 (jan-mrt)', value: 1 },
      { text: 'Q2 (apr-jun)', value: 2 },
      { text: 'Q3 (jul-sep)', value: 3 },
      { text: 'Q4 (okt-dec)', value: 4 },
    ]

    async function fetchReport(): Promise<void> {
      loading.value = true
      report.value = await reportService.getVatReport(year.value, quarter.value)
      loading.value = false
    }

    async function submitReport(): Promise<void> {
      await reportService.submitVatReport(year.value, quarter.value)
      await fetchReport()
    }

    async function exportReport(): Promise<void> {
      const blob = await reportService.exportReport('vat', {
        year: String(year.value),
        quarter: String(quarter.value),
      })
      saveAs(blob, `btw-aangifte-${year.value}-Q${quarter.value}.pdf`)
    }

    return { year, quarter, report, loading, years, quarters, fetchReport, submitReport, exportReport, formatCurrency }
  },
})
</script>
