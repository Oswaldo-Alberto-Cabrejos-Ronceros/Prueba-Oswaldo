<script setup lang="ts">
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

const title = 'Ejemplo Tienda'

useSeoMeta({
  title,
  ogTitle: title,
})

const links = [{
  label: 'Docs',
  to: 'https://ui.nuxt.com/docs/getting-started',
  target: '_blank' as const
}, {
  label: 'Components',
  to: 'https://ui.nuxt.com/docs/components',
  target: '_blank' as const
}, {
  label: 'Templates',
  to: 'https://ui.nuxt.com/templates',
  target: '_blank' as const
}]
</script>

<template>
  <UApp>
    <div class="flex flex-col min-h-screen">
      <UMain class="flex-1 flex items-center min-h-0">
        <NuxtPage />
      </UMain>
    </div>
  </UApp>
</template>
