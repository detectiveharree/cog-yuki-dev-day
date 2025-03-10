<template>
  <v-dialog :value="true" max-width="800" persistent @click:outside="$emit('close')">
    <v-card>
      <v-card-title>
        {{ $t('invoices.create') }}
        <v-spacer />
        <v-btn icon @click="$emit('close')"><v-icon>mdi-close</v-icon></v-btn>
      </v-card-title>
      <v-card-text>
        <v-form ref="form" v-model="valid">
          <v-row>
            <v-col cols="12" md="6">
              <v-autocomplete
                v-model="form.contactId"
                :items="contacts"
                item-text="name"
                item-value="id"
                :label="$t('invoices.contact')"
                :rules="[rules.required]"
                outlined
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="form.issueDate"
                type="date"
                :label="$t('invoices.issueDate')"
                :rules="[rules.required]"
                outlined
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="form.dueDate"
                type="date"
                :label="$t('invoices.dueDate')"
                :rules="[rules.required]"
                outlined
              />
            </v-col>
          </v-row>

          <h3 class="text-subtitle-1 mb-2">{{ $t('invoices.lines') }}</h3>
          <InvoiceLineEditor v-model="form.lines" />
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn text @click="$emit('close')">{{ $t('common.cancel') }}</v-btn>
        <v-btn color="primary" @click="save" :loading="saving" :disabled="!valid">
          {{ $t('common.save') }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import { invoiceService } from '@/services/invoice.service'
import { contactService, type Contact } from '@/services/contact.service'
import { useUiStore } from '@/stores/ui'
import InvoiceLineEditor from '@/modules/invoices/components/InvoiceLineEditor.vue'

export default defineComponent({
  name: 'InvoiceCreateModal',
  components: { InvoiceLineEditor },
  emits: ['close'],
  setup(_, { emit }) {
    const ui = useUiStore()
    const contacts = ref<Contact[]>([])
    const valid = ref(false)
    const saving = ref(false)

    const form = ref({
      contactId: '',
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: '',
      lines: [{ description: '', quantity: 1, unitPrice: 0, vatRate: 21, ledgerAccountCode: '' }],
    })

    const rules = {
      required: (v: string) => !!v || 'Verplicht',
    }

    onMounted(async () => {
      const response = await contactService.getContacts({ type: 'customer' })
      contacts.value = response.items
    })

    async function save(): Promise<void> {
      saving.value = true
      await invoiceService.createInvoice(form.value)
      ui.showSnackbar('Factuur aangemaakt', 'success')
      emit('close')
      saving.value = false
    }

    return { form, contacts, valid, saving, rules, save }
  },
})
</script>
