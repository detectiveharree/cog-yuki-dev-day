<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <div class="d-flex align-center justify-space-between mb-4">
          <h1 class="text-h4">{{ $t('contacts.title') }}</h1>
          <v-btn color="primary" @click="openCreateModal">
            <v-icon left>mdi-plus</v-icon>
            {{ $t('contacts.add') }}
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title>
            <v-text-field
              v-model="search"
              prepend-icon="mdi-magnify"
              :label="$t('common.search')"
              single-line
              hide-details
              clearable
            />
            <v-spacer />
            <v-btn-toggle v-model="contactType" dense>
              <v-btn value="all">{{ $t('contacts.all') }}</v-btn>
              <v-btn value="customer">{{ $t('contacts.customers') }}</v-btn>
              <v-btn value="supplier">{{ $t('contacts.suppliers') }}</v-btn>
            </v-btn-toggle>
          </v-card-title>
          <v-data-table
            :headers="headers"
            :items="contacts"
            :loading="loading"
            :search="search"
            :items-per-page="25"
            @click:row="openDetail"
          >
            <template #[`item.type`]="{ item }">
              <v-chip small :color="item.type === 'customer' ? 'success' : 'info'">
                {{ $t(`contacts.type.${item.type}`) }}
              </v-chip>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, watch } from 'vue'
import { contactService, type Contact } from '@/services/contact.service'
import { useModalStore } from '@/modals/useModalStore'

export default defineComponent({
  name: 'ContactsView',
  setup() {
    const contacts = ref<Contact[]>([])
    const loading = ref(false)
    const search = ref('')
    const contactType = ref('all')
    const { openModal } = useModalStore()

    const headers = [
      { text: 'Naam', value: 'name' },
      { text: 'E-mail', value: 'email' },
      { text: 'Telefoon', value: 'phone' },
      { text: 'Type', value: 'type' },
      { text: 'Plaats', value: 'address.city' },
    ]

    async function fetchContacts(): Promise<void> {
      loading.value = true
      const type = contactType.value === 'all' ? undefined : contactType.value
      const response = await contactService.getContacts({ search: search.value, type })
      contacts.value = response.items
      loading.value = false
    }

    function openCreateModal(): void {
      openModal('contact-create')
    }

    function openDetail(contact: Contact): void {
      openModal('contact-detail', { contactId: contact.id })
    }

    onMounted(fetchContacts)
    watch([search, contactType], fetchContacts)

    return { contacts, loading, search, contactType, headers, openCreateModal, openDetail }
  },
})
</script>
