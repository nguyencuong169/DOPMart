<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { computed } from 'vue'
const router = useRouter()
const route = useRoute()

const isActive = (path: string) => route.path === path

const productImage = (name: string) => new URL('../assets/products/' + name, import.meta.url).href
</script>

<template>
  <main class="dashboard">
    <aside class="sidebar">
      <h1>Tài khoản<br>của tôi</h1>
      <nav>
        <a @click="router.push('/account')" :class="{ active: isActive('/account') }">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 11l10-8 10 8M5 9v12h5v-7h4v7h5V9" /></svg><span>Tổng quan</span>
        </a>
        <a @click="router.push('/orders')" :class="{ active: isActive('/orders') }">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 7l9-4 9 4v11l-9 4-9-4zM3 7l9 5 9-5m-9 5v10M7 5l10 5" /></svg><span>Đơn hàng của tôi</span>
        </a>
        <a href="#saved">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21l-8-8C-2 6 6 0 12 7c6-7 14-1 8 6z" /></svg><span>Sản phẩm yêu thích</span>
        </a>
        <a href="#addresses">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 22Q1 11 6 5q6-6 12 0 5 6-6 17zM14 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0" /></svg><span>Địa chỉ nhận hàng</span>
        </a>
        <a href="#payment">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 5h20v14H2zM2 10h20M5 15h4" /></svg><span>Phương thức thanh toán</span>
        </a>
        <a href="#personal">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21q0-8 9-8t9 8zM16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0" /></svg><span>Thông tin cá nhân</span>
        </a>
        <a href="#settings">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 3h6l1 3 3 1 2 4-2 3v4l-5 3-3-1-3 1-4-4 1-3-2-3 2-4 3-1zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0" /></svg><span>Cài đặt tài khoản</span>
        </a>
        <a href="#notifications">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 18h18l-3-4v-4a6 6 0 0 0-12 0v4zM10 21h4" /></svg><span>Thông báo</span>
        </a>
      </nav>
        <a class="membership" href="#" @click="router.push('/deals')">
          <img :src="productImage('classic44.webp')" alt="" />
        <div><b>Thành viên<br><em>DOP Mart</em></b><small>Tích điểm, nhận ưu đãi đặc biệt mỗi đơn hàng!</small></div><i>→</i>
      </a>
    </aside>
    <section class="overview">
      <header class="welcome">
        <img class="portrait" :src="productImage('cola-bottle.webp')" alt="" />
        <div>
          <small>Xin chào,</small>
          <h2 data-name>Nguyễn Hoàng Huy</h2>
          <strong>♛ Thành viên</strong>
          <p>☎ 0363 169 231&nbsp;&nbsp;✉ huy.dopmart@gmail.com</p>
        </div>
        <a class="profile-open" href="#personal" aria-label="Thông tin cá nhân">›</a>
      </header>
      <div class="tiles">
        <a href="#"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21q0-8 9-8t9 8 M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0" /></svg><b>Đơn hàng</b></a>
        <a href="#"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21l-8-8C-2 6 6 0 12 7c6-7 14-1 8 6z" /></svg><b>Yêu thích</b></a>
        <a href="#"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 22Q1 11 6 5q6-6 12 0 5 6-6 17zM14 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0" /></svg><b>Địa chỉ</b></a>
        <a href="#"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 5h20v14H2zM2 10h20M5 15h4" /></svg><b>Thanh toán</b></a>
      </div>
      <div class="panels">
        <div id="settings" class="panel">
          <h2>Cài đặt tài khoản</h2>
          <dl>
            <dt>Tên hiển thị</dt>
            <dd>Nguyễn Hoàng Huy</dd>
          </dl>
        </div>
        <div id="notifications" class="panel">
          <h2>Thông báo</h2>
          <dl>
            <dt>Nhận thông báo khuyến mãi</dt>
            <dd>Bật</dd>
          </dl>
        </div>
      </div>
    </section>
  </main>
</template>
