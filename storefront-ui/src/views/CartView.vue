<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCart } from '../cart'
import { products, money } from '../catalog'
import StoreHeader from '../components/StoreHeader.vue'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const { cart, count, total, add, remove, setOpen } = useCart()
const emit = defineEmits(['open-cart'])

const productImage = (name: string) => new URL('../assets/products/' + name, import.meta.url).href
const productImageForProduct = (id: number) => {
  const map: Record<number, string> = { 1: 'cola.webp', 2: 'lays.webp', 3: 'peanuts.webp', 4: 'water.webp' }
  return productImage(map[id] || 'modern.webp')
}
</script>

<template>
  <StoreHeader @open-cart="setOpen(true)" />

  <main class="basket-layout">
    <section class="intro">
      <h1>Giỏ hàng<br><em>của bạn</em></h1>
      <p id="caption">{{ count }} sản phẩm trong giỏ hàng</p>
    </section>

    <section class="items card" aria-label="Giỏ hàng">
      <div class="line headings">
        <input class="select-all" type="checkbox" aria-label="Chọn tất cả" />
        <b id="row-count">{{ count }} mục</b>
        <span>Đơn giá</span>
        <span>Số lượng</span>
        <span>Thành tiền</span>
      </div>
      <div id="rows">
        <div v-for="p in products.filter(p => cart[p.id])" :key="p.id" class="line">
          <span class="item-name">
            <img :src="productImageForProduct(p.id)" alt="" width="68" height="62" loading="lazy" />
            <b>{{ p.name }}</b>
          </span>
          <span class="amount">{{ money(p.price) }}</span>
          <div class="stepper">
            <button @click="remove(p.id)">−</button>
            <output>{{ cart[p.id] }}</output>
            <button @click="add(p.id)">+</button>
          </div>
          <span class="amount">{{ money(p.price * (cart[p.id] || 0)) }}</span>
        </div>
      </div>
      <footer>
        <label><input class="select-all" type="checkbox" /> Chọn tất cả</label>
        <button id="remove-selected">Xóa sản phẩm đã chọn</button>
        <a href="#" @click="router.push('/')">← Tiếp tục mua sắm</a>
      </footer>
    </section>

    <aside class="summary card">
      <h2>Tóm tắt đơn hàng</h2>
      <dl>
        <dt id="subtotal-label">Tạm tính</dt>
        <dd id="subtotal">{{ money(total) }}</dd>
        <dt>Phí giao hàng</dt>
        <dd id="shipping">Giao hàng miễn phí</dd>
        <dt class="discount">Ưu đãi vận chuyển</dt>
        <dd class="discount" id="discount">-0đ</dd>
      </dl>
      <div class="total"><b>Tổng cộng</b><strong id="total" aria-live="polite">{{ money(total) }}</strong></div>
      <button class="btn pay" @click="router.push('/checkout')">Thanh toán →</button>
      <details>
        <summary>Mã giảm giá <small>Chọn / Nhập mã ›</small></summary>
        <label>Nhập mã <input autocomplete="off" /></label>
      </details>
      <div class="service">
        <span>🚚 Giao nhanh<br />trong 2 giờ</span>
        <span>🛡 Thanh toán<br />an toàn</span>
        <span>♧ Hỗ trợ<br />24/7</span>
      </div>
    </aside>
  </main>

  <BottomNav @open-cart="setOpen(true)" />
</template>
