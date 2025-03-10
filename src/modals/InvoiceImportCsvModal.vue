<template>
  <v-dialog :value="true" max-width="500" @click:outside="$emit('close')">
    <v-card>
      <v-card-title>
        {{ $t('invoices.importCsv') }}
        <v-spacer />
        <v-btn icon @click="$emit('close')"><v-icon>mdi-close</v-icon></v-btn>
      </v-card-title>
      <v-card-text>
        <p class="mb-4">{{ $t('invoices.importCsvDescription') }}</p>
        <v-file-input
          v-model="file"
          accept=".csv"
          :label="$t('invoices.selectCsvFile')"
          prepend-icon="mdi-file-delimited"
          outlined
          show-size
        />
        <v-alert v-if="result" :type="result.errors.length ? 'warning' : 'success'" dense>
          {{ result.imported }} facturen geïmporteerd.
          <span v-if="result.errors.length">{{ result.errors.length }} fouten.</span>
        </v-alert>
        <v-list v-if="result?.errors.length" dense>
          <v-list-item v-for="(error, i) in result.errors" :key="i">
            <v-list-item-icon><v-icon color="error" small>mdi-alert</v-icon></v-list-item-icon>
            <v-list-item-content>{{ error }}</v-list-item-content>
          </v-list-item>
        </v-list>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn text @click="$emit('close')">{{ $t('common.close') }}</v-btn>
        <v-btn color="primary" @click="importFile" :loading="importing" :disabled="!file">
          {{ $t('common.import') }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { useInvoiceStore } from '@/stores/invoices'

export default defineComponent({
  name: 'InvoiceImportCsvModal',
  emits: ['close'],
  setup() {
    const store = useInvoiceStore()
    const file = ref<File | null>(null)
    const importing = ref(false)
    const result = ref<{ imported: number; errors: string[] } | null>(null)

    async function importFile(): Promise<void> {
      if (!file.value) return
      importing.value = true
      result.value = await store.importFromCsv(file.value)
      importing.value = false
    }

    return { file, importing, result, importFile }
  },
})
</script>
