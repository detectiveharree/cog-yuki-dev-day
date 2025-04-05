<template>
  <div>
    <div class="d-flex align-center justify-space-between mb-4">
      <h2 class="text-h5">{{ $t('ledger.title') }}</h2>
      <v-btn color="primary" @click="createEntry">
        <v-icon left>mdi-plus</v-icon>
        {{ $t('ledger.newEntry') }}
      </v-btn>
    </div>

    <v-card class="mb-4">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="dateFrom"
              type="date"
              :label="$t('common.dateFrom')"
              outlined
              dense
              hide-details
            />
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="dateTo"
              type="date"
              :label="$t('common.dateTo')"
              outlined
              dense
              hide-details
            />
          </v-col>
          <v-col cols="12" md="4">
            <v-select
              v-model="selectedAccount"
              :items="accounts"
              item-text="name"
              item-value="id"
              :label="$t('ledger.account')"
              outlined
              dense
              hide-details
              clearable
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <v-card>
      <v-data-table
        :headers="headers"
        :items="entries"
        :loading="loading"
      >
        <template #[`item.lines`]="{ item }">
          {{ item.lines.length }} {{ $t('ledger.lines') }}
        </template>
        <template #[`item.posted`]="{ item }">
          <v-icon :color="item.posted ? 'success' : 'grey'" small>
            {{ item.posted ? 'mdi-check' : 'mdi-clock-outline' }}
          </v-icon>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch, onMounted } from 'vue'
import { ledgerService } from '@/services/ledger.service'
import { useModalStore } from '@/modals/useModalStore'
import type { LedgerAccount, JournalEntry } from '@/types/ledger'

export default defineComponent({
  name: 'LedgerView',
  setup() {
    const { openModal } = useModalStore()
    const entries = ref<JournalEntry[]>([])
    const accounts = ref<LedgerAccount[]>([])
    const loading = ref(false)
    const dateFrom = ref(new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0])
    const dateTo = ref(new Date().toISOString().split('T')[0])
    const selectedAccount = ref<string | null>(null)

    const headers = [
      { text: 'Datum', value: 'date' },
      { text: 'Omschrijving', value: 'description' },
      { text: 'Referentie', value: 'reference' },
      { text: 'Regels', value: 'lines' },
      { text: 'Geboekt', value: 'posted', align: 'center' },
    ]

    async function fetchEntries(): Promise<void> {
      loading.value = true
      entries.value = await ledgerService.getJournalEntries({
        dateFrom: dateFrom.value,
        dateTo: dateTo.value,
        accountId: selectedAccount.value ?? undefined,
      })
      loading.value = false
    }

    function createEntry(): void {
      openModal('journal-entry-create')
    }

    onMounted(async () => {
      accounts.value = await ledgerService.getAccounts()
      await fetchEntries()
    })

    watch([dateFrom, dateTo, selectedAccount], fetchEntries)

    return { entries, accounts, loading, dateFrom, dateTo, selectedAccount, headers, createEntry }
  },
})
</script>
