<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()

const productImage = (name: string) => new URL('../assets/products/' + name, import.meta.url).href
</script>

<template>
  <main class="orders-layout">
    <aside class="side">
      <section class="panel">
        <div class="profile">
          <img class="avatar" :src="productImage('cola.webp')" alt="" />
          <div>
            Xin chào,
            <h2>Nguyễn Hoàng Huy</h2>
            <strong>♛ Thành viên DOP</strong>
          </div>
        </div>
        <nav class="account-links" aria-label="Tài khoản">
          <a @click="router.push('/account')">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
              <path d="M3 21q0-8 9-8t9 8 M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0" />
            </svg>Tài khoản của tôi
          </a>
          <a @click="router.push('/orders')" aria-current="page">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
              <path d="M3 8l9-5 9 5v10l-9 5-9-5z M3 8l9 5 9-5m-9 5v10" />
            </svg>Đơn hàng của tôi
          </a>
          <a href="account.html#saved">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
              <path d="M12 21 3 12C-2 4 7 0 12 7c5-7 14-3 9 5z" />
            </svg>Yêu thích
          </a>
          <a href="deals.html#vouchers">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
              <path d="M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4z" />
            </svg>Voucher của tôi
          </a>
          <a href="account.html#addresses">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
              <path d="M12 22Q1 12 5 6q7-10 14 0 4 6-7 16z" />
            </svg>Thông tin giao hàng
          </a>
          <a href="account.html#payment">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
              <path d="M2 5h20v14H2z M2 10h20" />
            </svg>Phương thức thanh toán
          </a>
          <a href="account.html#settings">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
              <path d="M12 3v4m0 10v4M3 12h4m10 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3" />
            </svg>Cài đặt
          </a>
        </nav>
      </section>
      <section class="member">
        <img class="member-art" :src="productImage('hero-bottom.webp')" alt="" />
        <b>DOP Mart</b>
        <h2>Thành viên<br>đặc quyền</h2>
        <p>Tích điểm, nhận ưu đãi<br>và quà tặng riêng!</p>
        <a href="#" @click="router.push('/deals')">Xem quyền lợi →</a>
      </section>
    </aside>

    <section class="history">
      <header class="history-hero">
        <div>
          <h1>Đơn hàng của tôi</h1>
          <p>Theo dõi đơn hàng, trạng thái giao hàng và mua lại nhanh chóng.</p>
        </div>
        <img :src="productImage('modern.webp')" alt="" />
      </header>

      <nav id="tabs" aria-label="Trạng thái đơn hàng"></nav>

      <form class="filters" id="filters">
        <input type="search" name="query" aria-label="Tìm theo mã đơn hoặc sản phẩm" placeholder="Tìm theo mã đơn, sản phẩm..." />
        <button type="button" class="mobile-filter-toggle" aria-expanded="false" aria-label="Bộ lọc đơn hàng" aria-controls="order-dates order-state order-reset">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
            <path d="M3 7h10m4 0h4M3 17h3m4 0h11" />
            <circle cx="15" cy="7" r="2" />
            <circle cx="8" cy="17" r="2" />
          </svg>Bộ lọc
        </button>
        <div class="dates" id="order-dates">
          <label class="date-field"><span>Từ ngày</span><input type="date" name="from" aria-label="Từ ngày" /></label>
          <span>→</span>
          <label class="date-field"><span>Đến ngày</span><input type="date" name="to" aria-label="Đến ngày" /></label>
        </div>
        <select id="order-state" name="state" aria-label="Trạng thái"></select>
        <button id="order-reset" type="reset">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
            <path d="M20 10A8 8 0 1 0 19 18M20 4v6h-6" />
          </svg> Làm mới
        </button>
      </form>

      <div id="list" aria-live="polite"></div>
      <footer class="pager">
        <span id="count"></span>
        <nav id="pages" aria-label="Trang đơn hàng"></nav>
      </footer>
    </section>
  </main>

  <dialog id="detail">
    <h2></h2>
    <div></div>
    <form method="dialog"><button class="btn">Đóng</button></form>
  </dialog>
</template>
