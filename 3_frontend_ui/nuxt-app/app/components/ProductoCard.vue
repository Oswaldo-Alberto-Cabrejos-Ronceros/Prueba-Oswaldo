<script setup lang="ts">
import type { Producto } from '~/types/producto'

const props = defineProps<{
  producto: Producto
}>()



const cantidad = ref(0)

</script>

<template>
  <UCard :ui="{ body: 'p-4', footer: 'p-4' }">
    <img
      :src="producto.imagen"
      :alt="producto.nombre"
      class="w-full h-44 object-cover rounded-sm"
    >

    <template #footer>
      <div class="flex items-start justify-between gap-4">
        <div class="min-w-0">
          <h3 class="font-semibold text-base text-highlighted truncate">
            {{ producto.nombre }}
          </h3>
          <p class="mt-1 text-sm text-muted">
            {{ producto.descripcion }}
          </p>
        </div>

        <div class="flex flex-col items-end gap-2 shrink-0">
          <UButton
            label="Agregar"
            color="primary"
            size="sm"
            class="px-4"
          />

          <UInputNumber
            v-model="cantidad"
            :min="0"
            size="sm"
            class="w-24"
          />
        </div>
      </div>
    </template>
  </UCard>
</template>
