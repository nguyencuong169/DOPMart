<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <nav class="mobile-nav" aria-label="Điều hướng mobile">
    <a @click="router.push('/')">⌂<span>Trang chủ</span></a>
    <a @click="router.push('/#categories')">&#9638;<span>Danh mục</span></a>
    <a @click="router.push('/products')">♡<span>Yêu thích</span></a>
    <button @click="$emit('open-cart')">&#9635;<span>Giỏ</span></button>
  </nav>
</template>
