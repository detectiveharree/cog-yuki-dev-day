<template>
  <div>
    <v-simple-table dense>
      <thead>
        <tr>
          <th>Omschrijving</th>
          <th style="width: 80px">Aantal</th>
          <th style="width: 120px">Prijs</th>
          <th style="width: 80px">BTW %</th>
          <th style="width: 40px"></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(line, index) in value" :key="index">
          <td>
            <v-text-field v-model="line.description" dense hide-details single-line />
          </td>
          <td>
            <v-text-field v-model.number="line.quantity" type="number" dense hide-details single-line />
          </td>
          <td>
            <v-text-field v-model.number="line.unitPrice" type="number" step="0.01" dense hide-details single-line />
          </td>
          <td>
            <v-select v-model="line.vatRate" :items="[0, 9, 21]" dense hide-details single-line />
          </td>
          <td>
            <v-btn icon x-small @click="removeLine(index)" :disabled="value.length <= 1">
              <v-icon small>mdi-close</v-icon>
            </v-btn>
          </td>
        </tr>
      </tbody>
    </v-simple-table>
    <v-btn text small color="primary" class="mt-2" @click="addLine">
      <v-icon small left>mdi-plus</v-icon>
      Regel toevoegen
    </v-btn>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { PropType } from 'vue'

interface LineForm {
  description: string
  quantity: number
  unitPrice: number
  vatRate: number
  ledgerAccountCode: string
}

export default defineComponent({
  name: 'InvoiceLineEditor',
  props: {
    value: { type: Array as PropType<LineForm[]>, required: true },
  },
  emits: ['input'],
  setup(props, { emit }) {
    function addLine(): void {
      emit('input', [...props.value, { description: '', quantity: 1, unitPrice: 0, vatRate: 21, ledgerAccountCode: '' }])
    }

    function removeLine(index: number): void {
      const updated = [...props.value]
      updated.splice(index, 1)
      emit('input', updated)
    }

    return { addLine, removeLine }
  },
})
</script>
