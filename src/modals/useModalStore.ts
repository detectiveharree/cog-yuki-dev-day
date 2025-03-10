import { defineStore } from 'pinia'
import { ref } from 'vue'

export type ModalName =
  | 'contact-create'
  | 'contact-detail'
  | 'invoice-create'
  | 'invoice-import-csv'
  | 'recurring-invoice-create'
  | 'recurring-invoice-edit'
  | 'recurring-invoice-toggle'
  | 'journal-entry-create'
  | 'bank-statement-detail'
  | 'bank-statement-import'

interface ModalState {
  name: ModalName | null
  props: Record<string, unknown>
}

export const useModalStore = defineStore('modals', () => {
  const current = ref<ModalState>({ name: null, props: {} })

  function openModal(name: ModalName, props: Record<string, unknown> = {}): void {
    current.value = { name, props }
  }

  function closeModal(): void {
    current.value = { name: null, props: {} }
  }

  return { current, openModal, closeModal }
})
