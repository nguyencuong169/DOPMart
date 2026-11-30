<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCart, type Product } from '../cart'
import { products, money } from '../catalog'
import ProductCard from '../components/ProductCard.vue'
import StoreHeader from '../components/StoreHeader.vue'
import BottomNav from '../components/BottomNav.vue'
import CartBadge from '../components/CartBadge.vue'
import { ref, computed } from 'vue'

const router = useRouter()
const { toggle, add, setOpen, open } = useCart()
const sort = ref('default')
const query = ref('')
const activeCategory = ref('Tất cả')

const categories = ['Tất cả', 'Đồ uống', 'Snack', 'Bánh kẹo', 'Đồ khô', 'Combo']

const categoryImages: Record<string, string> = {
  'Đồ uống': 'cola.webp',
  'Snack': 'lays.webp',
  'Bánh kẹo': 'noodle.webp',
  'Đồ khô': 'peanuts.webp',
  'Combo': 'water.webp',
}

const productImage = (name: string) => new URL('../assets/products/' + name, import.meta.url).href
const searchIcon = new URL('../assets/products/ui-icons.svg#search', import.meta.url).href

const categoryList = computed(() => categories.filter(c => c !== 'Tất cả'))

const filtered = computed(() =>
  products.filter(p => {
    const matchCat = activeCategory.value === 'Tất cả' || p.category === activeCategory.value
    const matchQuery = p.name.toLowerCase().includes(query.value.toLowerCase())
    return matchCat && matchQuery
  })
)

const sorted = computed(() => {
  const items = [...filtered.value]
  if (sort.value === 'asc') items.sort((a, b) => a.price - b.price)
  if (sort.value === 'desc') items.sort((a, b) => b.price - a.price)
  return items
})

const sortLabels: Record<string, string> = {
  default: 'Mặc định',
  asc: 'Giá tăng dần',
  desc: 'Giá giảm dần',
}

const clearQuery = () => { query.value = '' }
</script>

<template>
  <StoreHeader data-page="products" @open-cart="setOpen(true)" />

  <main class="wrap catalog">
    <div class="catalog-heading">
      <h1>Sản phẩm</h1>
      <div class="catalog-controls">
        <label class="sort-label" for="sort">Sắp xếp</label>
        <select v-model="sort" id="sort" class="sort-select">
          <option value="default">Mặc định</option>
          <option value="asc">Giá tăng dần</option>
          <option value="desc">Giá giảm dần</option>
        </select>
        <div class="search-wrap" role="search" aria-label="Tìm sản phẩm">
          <svg class="ui-icon search-icon" viewBox="0 0 24 24"><use :href="searchIcon" /></svg>
          <input
            v-model="query"
            type="search"
            name="q"
            aria-label="Tìm sản phẩm, danh mục…"
            placeholder="Tìm sản phẩm, danh mục…"
            class="search-input"
            @input="clearQuery"
          />
          <button
            v-if="query"
            type="button"
            class="search-clear"
            aria-label="Xóa từ khóa tìm kiếm"
            @click="clearQuery"
          >
            ×
          </button>
        </div>
      </div>
    </div>

    <div class="catalog-layout">
      <aside id="categories" aria-label="Danh mục sản phẩm">
        <h2>Danh mục</h2>
        <div class="filters">
          <button
            type="button"
            id="all"
            :class="{ active: activeCategory === 'Tất cả' }"
            @click="activeCategory = 'Tất cả'"
          >
            <span class="filter-symbol">✦</span><span>Tất cả</span>
          </button>
          <button
            v-for="(cat, i) in categoryList"
            :key="cat"
            type="button"
            class="category"
            :class="{ active: activeCategory === cat }"
            :data-category="i"
            @click="activeCategory = cat"
          >
            <img :src="productImage(categoryImages[cat])" :alt="cat" />
            <span>{{ cat }}</span>
          </button>
        </div>
      </aside>

      <section id="catalog-results" aria-live="polite">
        <section id="combo-section" class="catalog-group" hidden aria-labelledby="combo-heading">
          <h2 id="combo-heading"><span>DOP Combos</span>Combo tiết kiệm</h2>
          <div class="catalog-grid combo-grid" id="combo-grid"></div>
        </section>
        <section id="product-section" class="catalog-group" aria-labelledby="product-heading">
          <h2 id="product-heading"><span>DOP Sản phẩm</span>Danh sách sản phẩm</h2>
          <div class="catalog-grid" id="product-grid">
            <ProductCard
              v-for="p in sorted"
              :key="p.id"
              :product="p"
              :favorite="false"
              :quantity="0"
              @add="add"
              @favorite="toggle"
            />
          </div>
        </section>
        <p v-if="!sorted.length" class="empty" :hidden="sorted.length > 0">Không tìm thấy sản phẩm.</p>
      </section>
    </div>
  </main>

  <CartBadge @open-cart="setOpen(true)" />
  <BottomNav @open-cart="setOpen(true)" />
</template>

<style scoped>
.catalog-controls { display: flex; align-items: center; gap: 10px; }
.sort-label { font-size: 13px; color: var(--muted); white-space: nowrap; }
.sort-select { font: inherit; font-size: 13px; border: 1px solid var(--border); background: var(--surface); border-radius: 10px; padding: 8px 10px; color: var(--ink); cursor: pointer; outline: none; }
.sort-select:focus-visible { box-shadow: 0 0 0 3px color-mix(in srgb, var(--brand) 35%, transparent); border-color: var(--brand); }
.search-wrap { position: relative; display: flex; align-items: center; border: 1px solid var(--border); background: var(--surface); border-radius: 10px; padding: 2px 8px; min-width: 200px; }
.search-wrap:focus-within { border-color: var(--brand); box-shadow: 0 0 0 3px color-mix(in srgb, var(--brand) 35%, transparent); }
.search-icon { flex: none; width: 18px; height: 18px; fill: none; stroke: var(--muted); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.search-input { border: none; background: transparent; color: var(--ink); font: inherit; font-size: 13px; width: 100%; min-width: 0; outline: none; padding: 6px 0; }
.search-input::placeholder { color: var(--muted); }
.search-clear { display: grid; place-items: center; width: 26px; height: 26px; border: none; border-radius: 50%; background: transparent; color: var(--muted); font-size: 16px; line-height: 1; cursor: pointer; }
.search-clear:hover { background: #f5eee5; color: var(--brand); }
.search-clear:focus-visible { box-shadow: 0 0 0 3px color-mix(in srgb, var(--brand) 35%, transparent); }
</style>
