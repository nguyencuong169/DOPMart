<script setup lang="ts">
import { useCart } from '../cart'

const { notice } = useCart()
</script>

<template>
  <div class="announcement" v-if="notice">{{ notice }}</div>
</template>
