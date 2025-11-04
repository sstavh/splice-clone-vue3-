// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },


  components: [
    { path: '~/components', pathPrefix: false },
    {path: '~/components', pathPrefix: false}

  ],

  modules: ['@nuxtjs/google-fonts', '@nuxt/image'],

  googleFonts: {
    families: {
      Roboto: [400, 500, 700],
    },
    display: 'swap',
    preconnect: true
  }, 
  image: {
  
    dir: 'public/images', 
    format: ['svg', 'png', 'jpg'],
    screens: {
      sm: 320,
      md: 640,
      lg: 1024,
      xl: 1280
    }
  }
})
