<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { useCart } from '../cart'
import { ref } from 'vue'
import StoreHeader from '../components/StoreHeader.vue'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const route = useRoute()
const { toggle, setOpen } = useCart()
const emit = defineEmits(['open-cart'])

const productId = ref(route.params.id as string)

const productImage = (name: string) => new URL('../assets/products/' + name, import.meta.url).href
</script>

<template>
  <StoreHeader @open-cart="setOpen(true)" />

  <main class="wrap detail">
    <section class="gallery" aria-label="Hình ảnh sản phẩm">
      <nav class="thumbs" aria-label="Chọn sản phẩm"></nav>
      <div class="photo"><img id="photo" :src="productImage('cola.webp')" alt="" /></div>
    </section>

    <section class="details">
      <h1 id="name">Tên sản phẩm</h1>
      <p class="detail-price">0đ</p>
      <p id="stock">Còn hàng</p>
      <div class="buy-row">
        <div class="stepper">
          <button id="less" aria-label="Giảm số lượng">−</button>
          <output id="quantity">1</output>
          <button id="more" aria-label="Tăng số lượng">+</button>
        </div>
        <button class="btn" id="buy">Thêm vào giỏ</button>
        <button id="save" aria-label="Yêu thích" aria-pressed="false">
          <svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24">
            <path d="M20 4L15.5 9L12 13L8.5 9L4 4H0V20C0 21.6 1.4 23 3 23H12C13.6 23 15 21.6 15 20V11H17V20C17 21.6 18.4 23 20 23H21C22.6 23 24 21.6 24 20V4L20 4Z" fill="currentColor" />
          </svg>
        </button>
      </div>
      <div class="sections">
        <button data-section="description">Mô tả</button>
        <button data-section="info">Thông tin</button>
        <button data-section="reviews">Đánh giá</button>
      </div>
      <p id="copy"></p>
    </section>

    <div class="recommendations">
      <section class="dop-section" aria-labelledby="Related">
        <h2 id="Related"><small lang="en">DOP Related</small>Sản phẩm cùng danh mục</h2>
        <div class="shelf" data-shelf="related"></div>
      </section>
      <section class="dop-section" aria-labelledby="Pairings">
        <h2 id="Pairings"><small lang="en">DOP Pairings</small>Thường mua kèm</h2>
        <div class="shelf" data-shelf="pairs"></div>
      </section>
    </div>
  </main>

  <BottomNav @open-cart="setOpen(true)" />
</template>
