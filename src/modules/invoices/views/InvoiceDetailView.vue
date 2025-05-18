<template>
  <div v-if="invoice">
    <div class="d-flex align-center mb-4">
      <v-btn icon @click="$router.back()">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <h2 class="text-h5 ml-2">{{ $t('invoices.invoice') }} {{ invoice.number }}</h2>
      <v-spacer />
      <InvoiceStatusChip :status="invoice.status" class="mr-4" />
      <v-btn text @click="sendInvoice" :disabled="invoice.status !== 'open'">
        <v-icon left>mdi-send</v-icon>
        {{ $t('invoices.send') }}
      </v-btn>
      <v-btn text @click="markPaid" :disabled="invoice.status === 'paid'">
        <v-icon left>mdi-check</v-icon>
        {{ $t('invoices.markPaid') }}
      </v-btn>
    </div>

    <v-row>
      <v-col cols="12" md="8">
        <v-card>
          <v-card-text>
            <InvoiceHeader :invoice="invoice" />
            <v-divider class="my-4" />
            <InvoiceLineTable :lines="invoice.lines" />
            <v-divider class="my-4" />
            <InvoiceTotals :invoice="invoice" />
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card class="mb-4">
          <v-card-title>{{ $t('invoices.details') }}</v-card-title>
          <v-card-text>
            <DetailRow :label="$t('invoices.contact')" :value="invoice.contactName" />
            <DetailRow :label="$t('invoices.issueDate')" :value="formatDate(invoice.issueDate)" />
            <DetailRow :label="$t('invoices.dueDate')" :value="formatDate(invoice.dueDate)" />
            <DetailRow :label="$t('invoices.ledgerAccount')" :value="invoice.ledgerAccountId" />
          </v-card-text>
        </v-card>
        <v-card>
          <v-card-title>{{ $t('invoices.attachments') }}</v-card-title>
          <v-card-text>
            <AttachmentList :attachments="invoice.attachments" />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import { invoiceService } from '@/services/invoice.service'
import { formatDate } from '@/utils/formatters'
import InvoiceStatusChip from '../components/InvoiceStatusChip.vue'
import InvoiceHeader from '../components/InvoiceHeader.vue'
import InvoiceLineTable from '../components/InvoiceLineTable.vue'
import InvoiceTotals from '../components/InvoiceTotals.vue'
import DetailRow from '@/components/common/DetailRow.vue'
import AttachmentList from '@/components/common/AttachmentList.vue'
import type { Invoice } from '@/types/invoice'

export default defineComponent({
  name: 'InvoiceDetailView',
  components: {
    InvoiceStatusChip,
    InvoiceHeader,
    InvoiceLineTable,
    InvoiceTotals,
    DetailRow,
    AttachmentList,
  },
  props: {
    id: { type: String, required: true },
  },
  setup(props) {
    const invoice = ref<Invoice | null>(null)

    onMounted(async () => {
      invoice.value = await invoiceService.getInvoice(props.id)
    })

    async function sendInvoice(): Promise<void> {
      await invoiceService.sendInvoice(props.id)
      invoice.value = await invoiceService.getInvoice(props.id)
    }

    async function markPaid(): Promise<void> {
      const today = new Date().toISOString().split('T')[0]
      invoice.value = await invoiceService.markAsPaid(props.id, today)
    }

    return { invoice, sendInvoice, markPaid, formatDate }
  },
})
</script>
