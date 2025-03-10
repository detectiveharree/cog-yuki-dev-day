<template>
  <v-container fluid>
    <h1 class="text-h4 mb-6">{{ $t('settings.title') }}</h1>
    <v-tabs v-model="activeTab">
      <v-tab>{{ $t('settings.general') }}</v-tab>
      <v-tab>{{ $t('settings.users') }}</v-tab>
      <v-tab>{{ $t('settings.integrations') }}</v-tab>
      <v-tab>{{ $t('settings.billing') }}</v-tab>
    </v-tabs>
    <v-tabs-items v-model="activeTab">
      <v-tab-item>
        <GeneralSettings />
      </v-tab-item>
      <v-tab-item>
        <UserManagement />
      </v-tab-item>
      <v-tab-item>
        <IntegrationSettings />
      </v-tab-item>
      <v-tab-item>
        <BillingSettings />
      </v-tab-item>
    </v-tabs-items>
  </v-container>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import GeneralSettings from '@/components/settings/GeneralSettings.vue'
import UserManagement from '@/components/settings/UserManagement.vue'
import IntegrationSettings from '@/components/settings/IntegrationSettings.vue'
import BillingSettings from '@/components/settings/BillingSettings.vue'

export default defineComponent({
  name: 'SettingsView',
  components: { GeneralSettings, UserManagement, IntegrationSettings, BillingSettings },
  setup() {
    const activeTab = ref(0)
    return { activeTab }
  },
})
</script>
