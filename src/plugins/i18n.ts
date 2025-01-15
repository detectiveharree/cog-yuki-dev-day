import Vue from 'vue'
import VueI18n from 'vue-i18n'
import nl from '@/locales/nl.json'
import fr from '@/locales/fr.json'
import en from '@/locales/en.json'

Vue.use(VueI18n)

export default new VueI18n({
  locale: 'nl',
  fallbackLocale: 'en',
  messages: { nl, fr, en },
})
