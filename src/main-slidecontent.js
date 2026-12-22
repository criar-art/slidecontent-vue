import SlideContent from './components/SlideContent.vue'
import SlideItem from './components/SlideItem.vue'

export { SlideContent, SlideItem }

// app.use(SlideContentVue) registers both components globally
export default {
  install(app) {
    app.component('SlideContent', SlideContent)
    app.component('SlideItem', SlideItem)
  },
}
