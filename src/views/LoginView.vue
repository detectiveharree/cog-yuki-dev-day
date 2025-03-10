<template>
  <v-container class="login-view fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card elevation="8">
          <v-card-text class="pa-8">
            <div class="text-center mb-6">
              <img src="/images/logo--header.svg" alt="Yuki" width="120" />
            </div>
            <v-form @submit.prevent="handleLogin" ref="form">
              <v-text-field
                v-model="email"
                :label="$t('login.email')"
                type="email"
                prepend-icon="mdi-email"
                :rules="[rules.required, rules.email]"
                outlined
              />
              <v-text-field
                v-model="password"
                :label="$t('login.password')"
                :type="showPassword ? 'text' : 'password'"
                prepend-icon="mdi-lock"
                :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                @click:append="showPassword = !showPassword"
                :rules="[rules.required]"
                outlined
              />
              <v-btn
                type="submit"
                color="primary"
                block
                large
                :loading="loading"
                class="mt-4"
              >
                {{ $t('login.submit') }}
              </v-btn>
            </v-form>
            <div class="text-center mt-4">
              <a href="#" @click.prevent="forgotPassword">{{ $t('login.forgotPassword') }}</a>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRoute } from '@/composables/useRoute'

export default defineComponent({
  name: 'LoginView',
  setup() {
    const auth = useAuthStore()
    const { router, route } = useRoute()

    const email = ref('')
    const password = ref('')
    const showPassword = ref(false)
    const loading = ref(false)

    const rules = {
      required: (v: string) => !!v || 'Verplicht veld',
      email: (v: string) => /.+@.+\..+/.test(v) || 'Ongeldig e-mailadres',
    }

    async function handleLogin(): Promise<void> {
      loading.value = true
      await auth.login(email.value, password.value)
      const redirect = route.value?.query?.redirect as string
      router.push(redirect || '/dashboard')
      loading.value = false
    }

    function forgotPassword(): void {
      router.push({ name: 'forgot-password' })
    }

    return { email, password, showPassword, loading, rules, handleLogin, forgotPassword }
  },
})
</script>

<style scoped lang="scss">
.login-view {
  background: linear-gradient(135deg, var(--v-primary-base) 0%, #4a1a7a 100%);
}
</style>
