<template>
  <div>
    <div class="d-flex align-center justify-space-between mb-4">
      <h2 class="text-h5">{{ $t('banking.statements') }}</h2>
      <v-btn color="primary" @click="importStatement">
        <v-icon left>mdi-bank-transfer-in</v-icon>
        {{ $t('banking.import') }}
      </v-btn>
    </div>

    <v-card>
      <v-card-title>
        <v-select
          v-model="selectedAccount"
          :items="bankAccounts"
          item-text="name"
          item-value="id"
          :label="$t('banking.selectAccount')"
          outlined
          dense
          hide-details
          style="max-width: 300px"
        />
      </v-card-title>
      <v-data-table
        :headers="headers"
        :items="statements"
        :loading="loading"
        @click:row="openStatement"
      >
        <template #[`item.reconciled`]="{ item }">
          <v-icon :color="item.reconciled ? 'success' : 'warning'" small>
            {{ item.reconciled ? 'mdi-check-circle' : 'mdi-alert-circle' }}
          </v-icon>
        </template>
        <template #[`item.closingBalance`]="{ item }">
          {{ formatCurrency(item.closingBalance) }}
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch, onMounted } from 'vue'
import { ledgerService } from '@/services/ledger.service'
import { formatCurrency } from '@/utils/formatters'
import { useModalStore } from '@/modals/useModalStore'
import type { BankStatement } from '@/types/ledger'

export default defineComponent({
  name: 'BankStatementListView',
  setup() {
    const { openModal } = useModalStore()
    const statements = ref<BankStatement[]>([])
    const loading = ref(false)
    const selectedAccount = ref('')
    const bankAccounts = ref([
      { id: 'acc-1', name: 'ING Zakelijk - NL91INGB0001234567' },
      { id: 'acc-2', name: 'Rabobank - NL20RABO0123456789' },
    ])

    const headers = [
      { text: 'Periode', value: 'startDate' },
      { text: 'Einddatum', value: 'endDate' },
      { text: 'Eindsaldo', value: 'closingBalance', align: 'end' },
      { text: 'Afgestemd', value: 'reconciled', align: 'center' },
    ]

    async function fetchStatements(): Promise<void> {
      if (!selectedAccount.value) return
      loading.value = true
      statements.value = await ledgerService.getBankStatements(selectedAccount.value)
      loading.value = false
    }

    function openStatement(statement: BankStatement): void {
      openModal('bank-statement-detail', { statementId: statement.id })
    }

    function importStatement(): void {
      openModal('bank-statement-import')
    }

    onMounted(() => {
      selectedAccount.value = bankAccounts.value[0].id
    })

    watch(selectedAccount, fetchStatements)

    return {
      statements,
      loading,
      selectedAccount,
      bankAccounts,
      headers,
      openStatement,
      importStatement,
      formatCurrency,
    }
  },
})
</script>
