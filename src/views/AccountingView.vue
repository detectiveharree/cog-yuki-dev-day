<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12" md="2">
        <AccountingSidebar />
      </v-col>
      <v-col cols="12" md="10">
        <router-view />
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import AccountingSidebar from '@/components/accounting/AccountingSidebar.vue'

export default defineComponent({
  name: 'AccountingView',
  components: { AccountingSidebar },
})
</script>
