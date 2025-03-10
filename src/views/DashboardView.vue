<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4 mb-4">{{ $t('dashboard.title') }}</h1>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="3" v-for="stat in dashboardStats" :key="stat.label">
        <StatCard :label="stat.label" :value="stat.value" :icon="stat.icon" :trend="stat.trend" />
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="8">
        <v-card>
          <v-card-title>{{ $t('dashboard.cashflow') }}</v-card-title>
          <v-card-text>
            <CashflowChart :data="cashflowData" />
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>{{ $t('dashboard.recentActivity') }}</v-card-title>
          <v-card-text>
            <ActivityFeed :items="recentActivity" />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>{{ $t('dashboard.unpaidInvoices') }}</v-card-title>
          <v-card-text>
            <UnpaidInvoicesList />
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>{{ $t('dashboard.qualityMonitor') }}</v-card-title>
          <v-card-text>
            <QualityMonitor />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import StatCard from '@/components/dashboard/StatCard.vue'
import CashflowChart from '@/components/dashboard/CashflowChart.vue'
import ActivityFeed from '@/components/dashboard/ActivityFeed.vue'
import UnpaidInvoicesList from '@/components/dashboard/UnpaidInvoicesList.vue'
import QualityMonitor from '@/components/dashboard/QualityMonitor.vue'
import api from '@/services/api'

export default defineComponent({
  name: 'DashboardView',
  components: {
    StatCard,
    CashflowChart,
    ActivityFeed,
    UnpaidInvoicesList,
    QualityMonitor,
  },
  setup() {
    const dashboardStats = ref([
      { label: 'Omzet', value: '\u20AC 284.532', icon: 'mdi-trending-up', trend: 12.4 },
      { label: 'Openstaand', value: '\u20AC 18.240', icon: 'mdi-clock-outline', trend: -3.2 },
      { label: 'BTW', value: '\u20AC 6.842', icon: 'mdi-calculator', trend: 0 },
      { label: 'Kwaliteit', value: '9,3', icon: 'mdi-star', trend: 0.2 },
    ])

    const cashflowData = ref({})
    const recentActivity = ref([])

    onMounted(async () => {
      const { data } = await api.get('/dashboard/summary')
      cashflowData.value = data.cashflow
      recentActivity.value = data.recentActivity
    })

    return { dashboardStats, cashflowData, recentActivity }
  },
})
</script>
