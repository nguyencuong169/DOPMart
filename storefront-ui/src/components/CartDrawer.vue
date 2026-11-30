<script setup lang="ts">
import { useCart, type Product } from '../cart'
import { products, money } from '../catalog'

const { cart, count, total, add, remove } = useCart()
const props = defineProps<{ isOpen: boolean }>()
const emit = defineEmits(['close'])
</script>

<template>
  <div v-if="isOpen" class="backdrop" @click="emit('close')"></div>
  <aside v-if="isOpen" class="cart-drawer" aria-label="Giỏ hàng">
    <button @click="emit('close')">Đóng ×</button>
    <h2>Giỏ hàng</h2>
    <p v-if="!count">Giỏ hàng đang trống.</p>
    <div v-for="p in products.filter(p => cart[p.id])" :key="p.id" class="buy">
      <span>{{ p.name }} × {{ cart[p.id] }}</span>
      <button @click="remove(p.id)">−</button>
      <button @click="add(p.id)">+</button>
    </div>
    <h3>{{ money(total) }}</h3>
  </aside>
</template>
