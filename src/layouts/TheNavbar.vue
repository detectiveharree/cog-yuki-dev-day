<template>
  <v-app-bar app color="white" elevation="1">
    <v-app-bar-nav-icon @click="ui.toggleSidebar()" />
    <router-link to="/" class="d-flex align-center text-decoration-none">
      <img src="/images/logo--header.svg" alt="Yuki" height="32" />
    </router-link>

    <v-spacer />

    <v-btn text to="/dashboard" v-if="auth.isAuthenticated">
      <v-icon left>mdi-view-dashboard</v-icon>
      Dashboard
    </v-btn>

    <v-menu offset-y v-if="auth.isAuthenticated">
      <template #activator="{ on, attrs }">
        <v-btn text v-bind="attrs" v-on="on">
          <v-icon left>mdi-domain</v-icon>
          {{ currentDomainName }}
          <v-icon right>mdi-chevron-down</v-icon>
        </v-btn>
      </template>
      <v-list>
        <v-list-item
          v-for="domain in auth.user?.domains"
          :key="domain.id"
          @click="auth.switchDomain(domain.id)"
        >
          <v-list-item-title>{{ domain.name }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>

    <LocaleSwitcher class="mx-2" />

    <v-menu offset-y v-if="auth.isAuthenticated">
      <template #activator="{ on, attrs }">
        <v-btn icon v-bind="attrs" v-on="on">
          <v-avatar size="36" color="primary">
            <span class="white--text text-body-2">{{ initials }}</span>
          </v-avatar>
        </v-btn>
      </template>
      <v-list>
        <v-list-item to="/instellingen">
          <v-list-item-icon><v-icon>mdi-cog</v-icon></v-list-item-icon>
          <v-list-item-title>Instellingen</v-list-item-title>
        </v-list-item>
        <v-list-item @click="auth.logout()">
          <v-list-item-icon><v-icon>mdi-logout</v-icon></v-list-item-icon>
          <v-list-item-title>Uitloggen</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>

    <v-btn v-else color="primary" to="/login">Inloggen</v-btn>
  </v-app-bar>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import LocaleSwitcher from '@/components/common/LocaleSwitcher.vue'

export default defineComponent({
  name: 'TheNavbar',
  components: { LocaleSwitcher },
  setup() {
    const auth = useAuthStore()
    const ui = useUiStore()

    const initials = computed(() => {
      if (!auth.user) return ''
      return `${auth.user.firstName[0]}${auth.user.lastName[0]}`
    })

    const currentDomainName = computed(() => {
      const domain = auth.user?.domains.find((d) => d.id === auth.currentDomain)
      return domain?.name ?? ''
    })

    return { auth, ui, initials, currentDomainName }
  },
})
</script>
