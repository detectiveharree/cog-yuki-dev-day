<template>
  <component
    v-if="modalStore.current.name"
    :is="currentModalComponent"
    v-bind="modalStore.current.props"
    @close="modalStore.closeModal()"
  />
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import { useModalStore } from './useModalStore'
import type { ModalName } from './useModalStore'

const MODAL_COMPONENTS: Record<ModalName, () => Promise<unknown>> = {
  'contact-create': () => import('./ContactCreateModal.vue'),
  'contact-detail': () => import('./ContactDetailModal.vue'),
  'invoice-create': () => import('./InvoiceCreateModal.vue'),
  'invoice-import-csv': () => import('./InvoiceImportCsvModal.vue'),
  'recurring-invoice-create': () => import('./RecurringInvoiceCreateModal.vue'),
  'recurring-invoice-edit': () => import('./RecurringInvoiceEditModal.vue'),
  'recurring-invoice-toggle': () => import('./RecurringInvoiceToggleModal.vue'),
  'journal-entry-create': () => import('./JournalEntryCreateModal.vue'),
  'bank-statement-detail': () => import('./BankStatementDetailModal.vue'),
  'bank-statement-import': () => import('./BankStatementImportModal.vue'),
}

export default defineComponent({
  name: 'ModalContainer',
  setup() {
    const modalStore = useModalStore()

    const currentModalComponent = computed(() => {
      const name = modalStore.current.name
      if (!name) return null
      return () => MODAL_COMPONENTS[name]()
    })

    return { modalStore, currentModalComponent }
  },
})
</script>
