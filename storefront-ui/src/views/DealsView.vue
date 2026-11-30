<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCart } from '../cart'
import StoreHeader from '../components/StoreHeader.vue'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const { setOpen } = useCart()
const emit = defineEmits(['open-cart'])

const productImage = (name: string) => new URL('../assets/products/' + name, import.meta.url).href
</script>

<template>
  <StoreHeader @open-cart="setOpen(true)" />

  <main>
    <section class="offer-hero">
      <div class="offer-copy">
        <strong>Ưu đãi đặc biệt</strong>
        <div class="campaign-brand">
          <h1 class="campaign-name">DOP MART</h1>
          <p class="campaign-line" lang="en">Small Money - Big Happy</p>
        </div>
        <p>Hàng ngàn ưu đãi, combo siêu hời mỗi tuần<br>chỉ có tại DOP Mart!</p>
        <a class="btn" href="#" @click="router.push('/deals#vouchers')">Săn ưu đãi ngay →</a>
      </div>
      <img class="deal-art hero" :src="productImage('hero-art-top.webp')" alt="" />
      <div class="offer-stamp">
        <span>Giảm đến <b>30%</b></span>
        <strong>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M2 3h3l3 13h11l3-10H6" />
          </svg>
          <b>COMBO<br>SIÊU HỜI!</b>
        </strong>
      </div>
    </section>

    <section class="voucher-strip" id="vouchers" aria-labelledby="voucher-title">
      <div class="voucher-intro">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="m3 11l23-6 3 8a3 3 0 0 0 1 6l1 4-23 6-2-7a3 3 0 0 0-1-6z" />
          <path d="m17 9l1 3m1 3l1 3m1 3l1 3" />
        </svg>
        <div>
          <h2 id="voucher-title">Mã ưu đãi hôm nay</h2>
          <p>Sưu tầm mã ngay,<br>tiết kiệm khi mua sắm!</p>
        </div>
      </div>

      <article class="voucher">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M2 7h17v17H2zM19 12h6l5 7v5h-4m-7 0h2" />
          <circle cx="8" cy="25" r="3" />
          <circle cx="24" cy="25" r="3" />
        </svg>
        <div>
          <h3>FREESHIP</h3>
          <p>Đơn từ 199.000đ</p>
        </div>
        <button data-code="freeship" @click="saveCode('freeship')">Lưu mã</button>
      </article>

      <article class="voucher yellow">
        <span aria-hidden="true">%</span>
        <div>
          <h3>−10%</h3>
          <p>Đơn từ 299.000đ<br>Tối đa 30.000đ</p>
        </div>
        <button data-code="ten" @click="saveCode('ten')">Lưu mã</button>
      </article>

      <article class="voucher">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M2 13h28v6H2zM5 19v11h22V19m-11-7v18m0-17C3 14 5 1 11 5q3 1 5 8 2-7 5-8c6-4 8 9-5 8z" />
        </svg>
        <div>
          <h3>−30%</h3>
          <p>Combo chọn lọc<br>Giảm đến 30%</p>
        </div>
        <button data-code="combo" @click="saveCode('combo')">Lưu mã</button>
      </article>
    </section>

    <div class="offers">
      <section id="combos">
        <header>
          <div>
            <h2>Combo ưu đãi</h2>
            <p>Tiết kiệm hơn mỗi ngày</p>
          </div>
          <a href="#" @click="router.push('/deals#combos')">Xem tất cả combo →</a>
        </header>
        <div class="combo-grid">
          <article class="deal-combo">
            <img class="deal-art office" :src="productImage('deals/office.webp')" alt="" />
            <span class="cut">−20%</span>
            <div>
              <h3>Combo<br>Giải lao văn phòng</h3>
              <del>58.000đ</del>
              <strong>46.000đ</strong>
            </div>
            <button data-add="office" @click="addCombo('office')" aria-label="Thêm combo Giải lao văn phòng vào giỏ">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2 3h3l3 13h11l3-10H6" />
              </svg>
            </button>
          </article>
          <article class="deal-combo">
            <img class="deal-art energy" :src="productImage('deals/energy.webp')" alt="" />
            <span class="cut">−25%</span>
            <div>
              <h3>Combo<br>Năng lượng cả ngày</h3>
              <del>64.000đ</del>
              <strong>48.000đ</strong>
            </div>
            <button data-add="energy" @click="addCombo('energy')" aria-label="Thêm combo Năng lượng cả ngày vào giỏ">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2 3h3l3 13h11l3-10H6" />
              </svg>
            </button>
          </article>
          <article class="deal-combo">
            <img class="deal-art noodles" :src="productImage('deals/noodles.webp')" alt="" />
            <span class="cut">−30%</span>
            <div>
              <h3>Combo<br>Mì ăn liền tiện lợi</h3>
              <del>45.000đ</del>
              <strong>31.500đ</strong>
            </div>
            <button data-add="noodles" @click="addCombo('noodles')" aria-label="Thêm combo Mì ăn liền tiện lợi vào giỏ">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2 3h3l3 13h11l3-10H6" />
              </svg>
            </button>
          </article>
        </div>
      </section>

      <section id="categories">
        <header>
          <h2>Ưu đãi theo danh mục</h2>
          <a href="#" @click="router.push('/deals#categories')">Xem tất cả ưu đãi →</a>
        </header>
        <div class="deal-categories">
          <a href="#" class="deal-category-combo">
            <h3>Combo</h3>
            <p>Giảm đến 30%</p>
            <span>🍱</span>
            <img :src="productImage('water.webp')" alt="" />
          </a>
          <a href="#">
            <h3>Đồ uống</h3>
            <p>Giảm 10%</p>
            <span>🥤</span>
            <img :src="productImage('cola.webp')" alt="" />
          </a>
          <a href="#">
            <h3>Snack</h3>
            <p>Mua 2 tặng 1</p>
            <span>🍟</span>
            <img :src="productImage('lays.webp')" alt="" />
          </a>
          <a href="#">
            <h3>Bánh kẹo</h3>
            <p>Giảm 15%</p>
            <span>🍫</span>
            <img :src="productImage('noodle.webp')" alt="" />
          </a>
          <a href="#">
            <h3>Đồ khô</h3>
            <p>Giảm 20%</p>
            <span>🥜</span>
            <img :src="productImage('peanuts.webp')" alt="" />
          </a>
        </div>
      </section>
    </div>
  </main>

  <BottomNav @open-cart="setOpen(true)" />
</template>

<script lang="ts">
export default {
  setup() {
    function saveCode(code: string) {
      console.log('Saved code:', code)
    }
    function addCombo(combo: string) {
      console.log('Added combo:', combo)
    }
    return { saveCode, addCombo }
  },
}
</script>
