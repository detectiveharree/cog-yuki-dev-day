<template>
  <div>
    <p v-if="label" class="text-subtitle-2 grey--text mb-1">{{ label }}</p>
    <div v-for="cat in categories" :key="cat.code" class="mb-1">
      <div class="d-flex justify-space-between">
        <span>{{ cat.code }} - {{ cat.name }}</span>
        <span>{{ formatCurrency(cat.amount) }}</span>
      </div>
      <div v-if="cat.children.length" class="pl-4">
        <div v-for="child in cat.children" :key="child.code" class="d-flex justify-space-between text-body-2 grey--text">
          <span>{{ child.code }} - {{ child.name }}</span>
          <span>{{ formatCurrency(child.amount) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import type { BalanceCategory } from '@/services/report.service'
import { formatCurrency } from '@/utils/formatters'

export default defineComponent({
  name: 'BalanceCategoryTree',
  props: {
    categories: { type: Array as PropType<BalanceCategory[]>, required: true },
    label: { type: String, default: '' },
  },
  setup() {
    return { formatCurrency }
  },
})
</script>
