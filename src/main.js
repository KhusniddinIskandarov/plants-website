import './styles/main.css'

import '@fontsource/jost/latin-400.css'
import '@fontsource/jost/latin-700.css'
import '@fontsource/lobster/latin-400.css'

import './styles/icons.css'

import { initNewsletter } from './pages/main/components/NewsletterForm'
import { initDemoCart } from './modules/demoCart'
import { MainLayout } from './layouts/MainLayout'
import { initNavbarController } from './modules/navbarController'
import { initScrollHeader } from './modules/scrollHeader'
import { initActiveLink } from './modules/scrollActiveLink'
import { initScrollUp } from './modules/scrollUp.js'
import { initScrollReveal } from './modules/scrollReveal'
import { initSwiperModule } from './modules/swiper.module'

function initApp() {
  const app = document.querySelector('#app')

  if (!app) {
    console.error('#app element not found')
    return
  }

  app.innerHTML = MainLayout()

  initDemoCart()
  initNewsletter()
  initNavbarController()
  initScrollHeader()
  initActiveLink()
  initScrollUp()
}

window.addEventListener('load', () => {
  initScrollReveal()
  initSwiperModule()
})

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initApp)
} else {
  initApp()
}
