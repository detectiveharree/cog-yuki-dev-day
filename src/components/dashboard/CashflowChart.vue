<template>
  <div class="cashflow-chart">
    <canvas ref="chartRef" />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, watch } from 'vue'
import type { PropType } from 'vue'
import { Chart, registerables } from 'chart.js'

Chart.register(...registerables)

export default defineComponent({
  name: 'CashflowChart',
  props: {
    data: { type: Object as PropType<Record<string, unknown>>, default: () => ({}) },
  },
  setup(props) {
    const chartRef = ref<HTMLCanvasElement | null>(null)
    let chartInstance: Chart | null = null

    function renderChart(): void {
      if (!chartRef.value) return
      chartInstance?.destroy()

      chartInstance = new Chart(chartRef.value, {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mrt', 'Apr', 'Mei', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dec'],
          datasets: [
            {
              label: 'Inkomsten',
              data: [42000, 38000, 45000, 52000, 48000, 55000, 51000, 49000, 53000, 58000, 54000, 60000],
              borderColor: '#6B2FAD',
              backgroundColor: 'rgba(107, 47, 173, 0.1)',
              fill: true,
              tension: 0.4,
            },
            {
              label: 'Uitgaven',
              data: [28000, 31000, 29000, 33000, 30000, 35000, 32000, 34000, 31000, 36000, 33000, 38000],
              borderColor: '#F5A623',
              backgroundColor: 'rgba(245, 166, 35, 0.1)',
              fill: true,
              tension: 0.4,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
          scales: { y: { beginAtZero: true } },
        },
      })
    }

    onMounted(renderChart)
    watch(() => props.data, renderChart)

    return { chartRef }
  },
})
</script>

<style scoped>
.cashflow-chart {
  height: 300px;
}
</style>
