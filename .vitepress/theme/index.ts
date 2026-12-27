import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import HomeHero from './components/HomeHero.vue'
import HomeSections from './components/HomeSections.vue'
import BlogList from './components/BlogList.vue'
import DownloadPicker from './components/DownloadPicker.vue'
import DownloadThanks from './components/DownloadThanks.vue'
import PricingPlans from './components/PricingPlans.vue'
import './custom.css'
import './refine.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomeHero', HomeHero)
    app.component('HomeSections', HomeSections)
    app.component('BlogList', BlogList)
    app.component('DownloadPicker', DownloadPicker)
    app.component('DownloadThanks', DownloadThanks)
    app.component('PricingPlans', PricingPlans)
  },
} satisfies Theme
