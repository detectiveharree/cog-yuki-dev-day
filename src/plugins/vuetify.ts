import Vue from 'vue'
import Vuetify from 'vuetify'
import 'vuetify/dist/vuetify.min.css'

Vue.use(Vuetify)

export default new Vuetify({
  theme: {
    themes: {
      light: {
        primary: '#6B2FAD',
        secondary: '#F5A623',
        accent: '#00B8A9',
        error: '#E53935',
        warning: '#FF8F00',
        info: '#1E88E5',
        success: '#43A047',
        background: '#FAFAFA',
      },
    },
    options: {
      customProperties: true,
    },
  },
  icons: {
    iconfont: 'mdi',
  },
})
