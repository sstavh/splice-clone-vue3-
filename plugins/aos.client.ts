import AOS from 'aos'
import 'aos/dist/aos.css'

export default defineNuxtPlugin(() => {
  if (import.meta.client) {
    AOS.init({
      duration: 2300, // тривалість анімації (мс)
      once: false,     // лише один раз
      offset: 120     // коли починає спрацьовувати
    })
  }
})
