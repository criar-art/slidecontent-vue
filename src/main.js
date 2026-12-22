import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import setupI18n, { i18nReady } from './i18n'

const i18n = setupI18n()

// Mount only after the translations load, so the page never shows raw keys
i18nReady().then(() => {
  createApp(App)
    .use(i18n)
    .use(router)
    .mount('#app')
})
