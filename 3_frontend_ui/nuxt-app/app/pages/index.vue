<script setup lang="ts">
import type { Producto } from '~/types/producto'

const productos: Producto[] = [
  {
    id: 1,
    nombre: 'Coca Cola',
    descripcion: 'Bebida Clásica Gasificada',
    imagen: 'https://media.istockphoto.com/id/487787108/es/foto/can-of-coca-cola-sobre-hielo.jpg?s=612x612&w=0&k=20&c=P9lW89YLz4kdzrvj4TItEAS10J_wDAq3fAd21vVdk-c='
  },
  {
    id: 2,
    nombre: 'Coca Cola',
    descripcion: 'Bebida Clásica Gasificada',
    imagen: 'https://media.istockphoto.com/id/487787108/es/foto/can-of-coca-cola-sobre-hielo.jpg?s=612x612&w=0&k=20&c=P9lW89YLz4kdzrvj4TItEAS10J_wDAq3fAd21vVdk-c='
  },
  {
    id: 3,
    nombre: 'Coca Cola',
    descripcion: 'Bebida Clásica Gasificada',
    imagen: 'https://media.istockphoto.com/id/487787108/es/foto/can-of-coca-cola-sobre-hielo.jpg?s=612x612&w=0&k=20&c=P9lW89YLz4kdzrvj4TItEAS10J_wDAq3fAd21vVdk-c='
  },
  {
    id: 4,
    nombre: 'Coca Cola',
    descripcion: 'Bebida Clásica Gasificada',
    imagen: 'https://media.istockphoto.com/id/487787108/es/foto/can-of-coca-cola-sobre-hielo.jpg?s=612x612&w=0&k=20&c=P9lW89YLz4kdzrvj4TItEAS10J_wDAq3fAd21vVdk-c='
  },
  {
    id: 5,
    nombre: 'Coca Cola',
    descripcion: 'Bebida Clásica Gasificada',
    imagen: 'https://media.istockphoto.com/id/487787108/es/foto/can-of-coca-cola-sobre-hielo.jpg?s=612x612&w=0&k=20&c=P9lW89YLz4kdzrvj4TItEAS10J_wDAq3fAd21vVdk-c='
  }
]
</script>

<template>
  <UContainer class="py-8 w-full">
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <ProductoCard
        v-for="producto in productos"
        :key="producto.id"
        :producto="producto"
      />
    </div>
  </UContainer>
</template>
