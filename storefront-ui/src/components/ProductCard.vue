<script setup lang="ts">
import {money,type Product} from '../cart'
import {useCart} from '../cart'
import { computed } from 'vue'

const props = defineProps<{product:Product;favorite:boolean;quantity:number}>()
defineEmits<{add:[id:number];favorite:[id:number]}>()

const {toggle} = useCart()

const productImage = (name: string) => new URL('../assets/products/' + name, import.meta.url).href
const productImageForProduct = (id: number) => {
  const map: Record<number, string> = { 1: 'cola.webp', 2: 'lays.webp', 3: 'peanuts.webp', 4: 'redbull.webp', 5: 'deals/office.webp', 6: 'deals/energy.webp', 7: 'deals/noodles.webp' }
  return productImage(map[id] || 'modern.webp')
}
const heartIcon = new URL('../assets/products/ui-icons.svg#heart', import.meta.url).href
const cartIcon = new URL('../assets/products/ui-icons.svg#cart', import.meta.url).href

const newArrivals = [2, 3, 4]
const productTag = computed(() => {
  if (newArrivals.includes(props.product.id)) return 'Mới'
  if (props.product.category === 'Combo') return 'Combo'
  return null
})
</script>

<template>
  <article class="merch-card">
    <div class="merch-tools">
      <span v-if="productTag" class="merch-chip chip-new">{{ productTag }}</span>
      <button class="merch-heart" :aria-label="'Yêu thích '+product.name" :aria-pressed="favorite" @click="$emit('favorite',product.id)">
        <svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24">
          <use :href="heartIcon" />
        </svg>
      </button>
    </div>
    <a href="#" class="merch-link" @click.prevent="$emit('add',product.id)">
      <span class="merch-art"><img :src="productImageForProduct(product.id)" alt="" loading="lazy" /></span>
      <b :title="product.name">{{ product.name }}</b>
    </a>
    <footer>
      <div><strong>{{ money(product.price) }}</strong></div>
      <button class="merch-add" :disabled="quantity>=product.stock" :aria-label="'Thêm '+product.name" @click="$emit('add',product.id)">
        <svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24">
          <use :href="cartIcon" />
        </svg>
      </button>
    </footer>
  </article>
</template>
