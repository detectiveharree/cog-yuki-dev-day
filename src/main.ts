import '@mdi/font/css/materialdesignicons.css'
import Vue from 'vue'
import { createPinia, PiniaVuePlugin } from 'pinia'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'
import i18n from './plugins/i18n'
import scrollReveal from './directives/scrollReveal'
import './assets/styles/main.scss'

Vue.use(PiniaVuePlugin)
Vue.directive('scroll-reveal', scrollReveal)

const pinia = createPinia()

Vue.config.productionTip = false

new Vue({
  router,
  vuetify,
  pinia,
  i18n,
  render: (h) => h(App),
}).$mount('#app')
