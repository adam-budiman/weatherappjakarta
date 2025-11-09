import { createApp } from 'vue'
import { IonicVue } from '@ionic/vue'
import App from './App.vue'

// Ionic core styles
import '@ionic/vue/css/core.css'
import '@ionic/vue/css/normalize.css'
import '@ionic/vue/css/structure.css'
import '@ionic/vue/css/typography.css'

// Optional utilities for better spacing and layout
import '@ionic/vue/css/padding.css'
import '@ionic/vue/css/float-elements.css'
import '@ionic/vue/css/text-alignment.css'
import '@ionic/vue/css/text-transformation.css'
import '@ionic/vue/css/flex-utils.css'
import '@ionic/vue/css/display.css'

// Project styles
import './style.css'

createApp(App)
  .use(IonicVue, { mode: 'ios' })
  .mount('#app')
