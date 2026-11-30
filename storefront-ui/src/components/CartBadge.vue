<script setup lang="ts">
import { useCart } from '../cart'

const { count } = useCart()
</script>

<template>
  <a id="cart" @click="$emit('open-cart')" aria-label="Giỏ hàng">
    <svg class="ui-icon" viewBox="0 0 24 24">
      <circle cx="9" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2 3h3l3 13h11l3-10H6" />
    </svg>
    <sup class="cart-count">{{ count }}</sup>
  </a>
</template>
