<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCart } from '../cart'
import { ref } from 'vue'
import StoreHeader from '../components/StoreHeader.vue'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const { setOpen } = useCart()
const emit = defineEmits(['open-cart'])

const productImage = (name: string) => new URL('../assets/products/' + name, import.meta.url).href

const form = ref({ topic: 'product', message: '', name: '' })
const status = ref('')

function handleSubmit() {
  status.value = 'Cảm ơn bạn đã gửi góp ý!'
  form.value = { topic: 'product', message: '', name: '' }
}
</script>

<template>
  <StoreHeader @open-cart="setOpen(true)" />

  <main class="wrap voice-layout">
    <section class="voice-intro">
      <small>DOP Voice</small>
      <h1>Góp ý cùng<br>DOP Mart</h1>
      <p>Bạn muốn có thêm món gì trên kệ? Chia sẻ với DOP Mart món bạn thích hoặc điều cửa hàng có thể làm tốt hơn.</p>
      <img :src="productImage('modern.webp')" alt="Giỏ sản phẩm DOP Mart" />
    </section>

    <form class="voice-form">
      <h2>Ý kiến của bạn</h2>
      <label>
        Chủ đề
        <select name="topic" v-model="form.topic">
          <option value="product">Gợi ý sản phẩm lên kệ</option>
          <option value="improvement">Đề xuất cải thiện</option>
          <option value="experience">Trải nghiệm mua sắm</option>
        </select>
      </label>
      <label>
        Nội dung
        <textarea name="message" v-model="form.message" rows="5" required maxlength="2000" placeholder="Ví dụ: Mình muốn có thêm sữa chua uống vị dâu…"></textarea>
      </label>
      <label>
        Tên hoặc nhóm (tùy chọn)
        <input name="name" v-model="form.name" maxlength="80" autocomplete="name" />
      </label>
      <button class="btn" type="submit" @click="handleSubmit">Gửi góp ý →</button>
      <p role="status" aria-live="polite">{{ status }}</p>
    </form>
  </main>

  <BottomNav @open-cart="setOpen(true)" />
</template>
