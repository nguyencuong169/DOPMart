<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCart } from '../cart'

const router = useRouter()
const { count, setOpen } = useCart()
const emit = defineEmits(['open-cart'])

const isActive = (path: string) => router.currentRoute.value.path === path

const logoSrc = new URL('../assets/products/dop-mart.svg', import.meta.url).href

const menuIcon = new URL('../assets/products/ui-icons.svg#menu', import.meta.url).href
const searchIcon = new URL('../assets/products/ui-icons.svg#search', import.meta.url).href
const heartIcon = new URL('../assets/products/ui-icons.svg#heart', import.meta.url).href
const accountIcon = new URL('../assets/products/ui-icons.svg#account', import.meta.url).href
const cartIcon = new URL('../assets/products/ui-icons.svg#cart', import.meta.url).href

const productImage = (name: string) => new URL('../assets/products/' + name, import.meta.url).href

const drawerCategories = [
  { label: 'Tất cả sản phẩm', symbol: '✦', path: '/products', image: null },
  { label: 'Đồ uống', image: 'cola.webp', path: '/products' },
  { label: 'Snack', image: 'lays.webp', path: '/products' },
  { label: 'Bánh kẹo', image: 'noodle.webp', path: '/products' },
  { label: 'Đồ khô', image: 'peanuts.webp', path: '/products' },
  { label: 'Combo', image: 'water.webp', path: '/deals#combos' },
  { label: 'Yêu thích', symbol: '♡', path: '/products#favorites', image: null },
  { label: 'Ưu đãi', image: 'cola.webp', path: '/deals' },
]
</script>

<template>
  <header class="store-header">
    <div class="store-bar">
      <button class="store-menu" type="button" aria-label="Mở danh mục" aria-expanded="false">
        <svg class="ui-icon" viewBox="0 0 24 24"><use :href="menuIcon" /></svg>
      </button>
      <a class="store-logo" @click="router.push('/')" aria-label="DOP Mart – Trang chủ">
        <img :src="logoSrc" alt="DOP Mart" />
      </a>
      <nav aria-label="Điều hướng chính">
        <a @click="router.push('/products')" :class="{ 'aria-current': isActive('/products') }">Sản phẩm</a>
        <a @click="router.push('/#categories')">Danh mục</a>
        <a @click="router.push('/deals#combos')">Combo</a>
        <a @click="router.push('/deals')">Ưu đãi</a>
        <a @click="router.push('/#hero')">Về DOP Mart</a>
      </nav>
      <form class="store-search" role="search" id="header-search">
        <svg class="ui-icon" viewBox="0 0 24 24"><use :href="searchIcon" /></svg>
        <input type="search" name="q" aria-label="Tìm sản phẩm" placeholder="Tìm sản phẩm, danh mục…" />
      </form>
      <div class="store-actions">
        <button class="store-search-toggle" aria-controls="header-search" aria-expanded="false" aria-label="Tìm kiếm">
          <svg class="ui-icon" viewBox="0 0 24 24"><use :href="searchIcon" /></svg>
        </button>
        <a href="#" @click="router.push('/products#favorites')" aria-label="Yêu thích">
          <svg class="ui-icon" viewBox="0 0 24 24"><use :href="heartIcon" /></svg>
        </a>
        <a href="#" @click="router.push('/login')" aria-label="Tài khoản">
          <svg class="ui-icon" viewBox="0 0 24 24"><use :href="accountIcon" /></svg>
        </a>
        <a id="cart" @click="setOpen(true); emit('open-cart')" aria-label="Giỏ hàng">
          <svg class="ui-icon" viewBox="0 0 24 24"><use :href="cartIcon" /></svg>
          <sup class="cart-count is-empty">{{ count }}</sup>
        </a>
      </div>
    </div>

    <div class="store-drawer" id="store-drawer" hidden>
      <button class="store-drawer-backdrop" type="button" aria-label="Đóng menu"></button>
      <section class="store-drawer-panel" role="dialog" aria-modal="true" aria-label="Menu DOP Mart">
        <div class="store-drawer-head">
          <strong>Khám phá DOP Mart</strong>
          <button class="store-drawer-close" type="button" aria-label="Đóng menu">×</button>
        </div>
        <a
          v-for="cat in drawerCategories"
          :key="cat.label"
          class="drawer-link"
          :class="{ 'drawer-all': cat.label === 'Tất cả sản phẩm', 'aria-current': isActive(cat.path) }"
          href="#"
          :aria-current="isActive(cat.path) ? 'page' : undefined"
          @click="router.push(cat.path)"
        >
          <span v-if="cat.symbol" class="drawer-symbol">{{ cat.symbol }}</span>
          <img v-else-if="cat.image" :src="productImage(cat.image)" :alt="cat.label" width="40" height="40" />
          <span>{{ cat.label }}</span>
        </a>
      </section>
    </div>
  </header>
</template>
