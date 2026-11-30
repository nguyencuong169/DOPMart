<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { useCart, type Product } from '../cart'
import { products, money } from '../catalog'
import ProductCard from '../components/ProductCard.vue'
import Announcement from '../components/Announcement.vue'
import StoreHeader from '../components/StoreHeader.vue'
import BottomNav from '../components/BottomNav.vue'
import CartDrawer from '../components/CartDrawer.vue'
import { ref, computed } from 'vue'

const router = useRouter()
const route = useRoute()
const { cart, favorites, count, total, add, remove, toggle, setOpen, open, notice } = useCart()

const isOpen = open
const onlyFavorites = ref(false)
const category = ref('Tất cả')
const query = ref('')
const categories = ['Tất cả', 'Đồ uống', 'Snack', 'Bánh kẹo', 'Đồ khô', 'Combo']

const categoryImages: Record<string, string> = {
  'Đồ uống': 'cola.webp',
  'Snack': 'lays.webp',
  'Bánh kẹo': 'noodle.webp',
  'Đồ khô': 'peanuts.webp',
  'Combo': 'deals/office.webp',
}

const productImage = (name: string) => new URL('../assets/products/' + name, import.meta.url).href

const categoryList = computed(() => categories.filter(c => c !== 'Tất cả'))

const filtered = computed(() =>
  products.filter(
    p =>
      (!onlyFavorites.value || favorites.includes(p.id)) &&
      (category.value === 'Tất cả' || p.category === category.value) &&
      p.name.toLowerCase().includes(query.value.toLowerCase())
  )
)

const saleProducts = computed(() => products.filter(p => p.stock > 0 && p.price < 20000))
const bestSellers = computed(() => products.filter(p => [1, 2].includes(p.id)))
const comboProducts = computed(() => products.filter(p => p.category === 'Combo'))
</script>

<template>
  <Announcement />
  <StoreHeader />

  <main>
    <section class="hero" id="hero">
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <h1 class="mobile-title">
            Cửa hàng tiện lợi<br />online cho <em>mỗi ngày</em>
          </h1>
          <div class="campaign-brand">
            <h1 class="campaign-name">DOP MART</h1>
            <p class="campaign-line" lang="en">Small Money - Big Happy</p>
          </div>
          <p class="mobile-desc">Mua sắm dễ dàng – Giao nhanh – Giá tốt.</p>
          <p class="desktop-desc">
            Một chút ngon, thêm chút vui.<br />Nạp năng lượng cho ngày làm việc của bạn.
          </p>
          <div class="hero-buttons">
            <a class="btn" @click="router.push('/products')">Mua sắm ngay →</a>
            <a class="btn secondary" @click="router.push('/deals')">Khám phá ưu đãi</a>
          </div>
        </div>
      </div>
    </section>

    <div class="wrap">
      <div class="benefits card">
        <div class="benefit">
          <span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 4h12v12H2z M14 8h4l4 5v3h-8" />
              <circle cx="6" cy="17" r="2" />
              <circle cx="18" cy="17" r="2" />
            </svg>
          </span>
          <div><b>Giao nhanh</b><small>trong 2 giờ</small></div>
        </div>
        <div class="benefit">
          <span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12l9-9h8v8l-10 10z" />
              <circle cx="16" cy="7" r="1" />
            </svg>
          </span>
          <div><b>Giá tốt</b><small>mỗi ngày</small></div>
        </div>
        <div class="benefit">
          <span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2l9 4v6q0 6-9 10-9-4-9-10V6z M7 12l3 3 6-7" />
            </svg>
          </span>
          <div><b>Thanh toán</b><small>an toàn</small></div>
        </div>
        <div class="benefit">
          <span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 8h20v4H2z M4 12v9h16v-9 M12 8v13 M12 8Q3 8 6 3q3-3 6 5 3-8 6-5 3 5-6 5" />
            </svg>
          </span>
          <div><b>Ưu đãi</b><small>thành viên</small></div>
        </div>
      </div>

      <div class="categories" id="categories">
        <button
          type="button"
          id="all"
          class="category"
          :class="{ active: category === 'Tất cả' }"
          @click="category = 'Tất cả'"
        >
          <span class="filter-symbol">✦</span><span>Tất cả</span>
        </button>
        <button
          v-for="(cat, i) in categoryList"
          :key="cat"
          type="button"
          class="category"
          :data-category="i"
          :class="{ active: category === cat }"
          @click="category = cat"
        >
          <img :src="productImage(categoryImages[cat])" alt="" width="48" height="48" loading="lazy" />
          <span>{{ cat }}</span>
        </button>
      </div>

      <section id="products" class="dop-section featured-shelf" aria-labelledby="new-heading">
        <header class="arrival-intro">
          <h2 id="new-heading" class="dop-heading"><small>DOP New</small>Sản phẩm mới trên kệ</h2>
          <p>Cập nhật những sản phẩm vừa có tại DOP Mart.</p>
          <a href="#">Xem tất cả →</a>
        </header>
        <div class="shelf" data-shelf="new" tabindex="0" aria-label="Sản phẩm mới">
          <ProductCard
            v-for="p in filtered"
            :key="p.id"
            :product="p"
            :favorite="favorites.includes(p.id)"
            :quantity="cart[p.id] || 0"
            @add="add"
            @favorite="toggle"
          />
        </div>
        <p v-if="!filtered.length" class="empty">Không tìm thấy sản phẩm.</p>
      </section>

      <div class="arrival-offers">
        <a href="#" @click="router.push('/deals#combos')">Combo tiết kiệm – Xem combo</a>
        <a class="today-offer" href="#" @click="router.push('/deals')">
          <span><strong>Khuyến mãi hôm nay</strong><span>Giảm đến <b>30%</b></span></span>
        </a>
      </div>
    </div>

    <div class="wrap shelves">
      <section class="dop-section featured-shelf featured-shelf-reverse" aria-labelledby="Sales">
        <header class="arrival-intro">
          <h2 id="Sales"><small lang="en">DOP Sales</small>Sản phẩm khuyến mãi</h2>
          <p>Khám phá các sản phẩm đang giảm giá.</p>
          <a href="#" @click="router.push('/deals')">Xem tất cả →</a>
        </header>
        <div class="shelf" data-shelf="sales" tabindex="0" aria-label="Sản phẩm khuyến mãi">
          <ProductCard
            v-for="p in saleProducts"
            :key="p.id"
            :product="p"
            :favorite="favorites.includes(p.id)"
            :quantity="cart[p.id] || 0"
            @add="add"
            @favorite="toggle"
          />
        </div>
      </section>
      <section class="dop-section featured-shelf" aria-labelledby="best-sellers">
        <header class="arrival-intro">
          <h2 id="best-sellers"><small lang="en">DOP Best Sellers</small>Sản phẩm bán chạy</h2>
          <p>Những món được chọn mua nhiều tại DOP Mart.</p>
          <a href="#" @click="router.push('/products')">Xem tất cả →</a>
        </header>
        <div class="shelf" data-shelf="best" tabindex="0" aria-label="Sản phẩm bán chạy">
          <ProductCard
            v-for="p in bestSellers"
            :key="p.id"
            :product="p"
            :favorite="favorites.includes(p.id)"
            :quantity="cart[p.id] || 0"
            @add="add"
            @favorite="toggle"
          />
        </div>
      </section>
      <section class="dop-section featured-shelf" aria-labelledby="Combos">
        <h2 id="Combos"><small lang="en">DOP Combos</small>Combo tiết kiệm</h2>
        <div class="shelf" data-shelf="combos">
          <ProductCard
            v-for="p in comboProducts"
            :key="p.id"
            :product="p"
            :favorite="favorites.includes(p.id)"
            :quantity="cart[p.id] || 0"
            @add="add"
            @favorite="toggle"
          />
          <p v-if="comboProducts.length === 0" class="empty">Chưa có combo nào.</p>
        </div>
      </section>
      <section class="dop-section" aria-labelledby="News">
        <h2 id="News"><small lang="en">DOP News</small>Tin tức DOP Mart</h2>
        <p>Lịch lên kệ và tin từ cửa hàng sẽ được cập nhật tại đây.</p>
      </section>
      <aside class="feedback-invite">
        <div><b>DOP Voice</b>
          <h2>Bạn muốn DOP Mart có thêm món gì?</h2>
        </div>
        <a class="btn" href="#" @click="router.push('/feedback')">Góp ý cho DOP Mart →</a>
      </aside>
    </div>
  </main>

  <div class="toast" role="status" :hidden="!notice">{{ notice }}</div>
  <BottomNav @open-cart="setOpen(true)" />
  <CartDrawer :is-open="isOpen" @close="setOpen(false)" />
</template>
