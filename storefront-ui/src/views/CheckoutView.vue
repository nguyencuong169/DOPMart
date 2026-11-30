<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCart } from '../cart'
import { products, money } from '../catalog'
import { ref } from 'vue'

const router = useRouter()
const { count, add, cart } = useCart()
const paymentMethod = ref(0)

interface DeliveryForm {
  name: string
  phone: string
  city: string
  cityOther?: string
  ward: string
  wardOther?: string
  street: string
  remember: boolean
}

const delivery = ref<DeliveryForm>({
  name: '',
  phone: '',
  city: '',
  ward: '',
  street: '',
  remember: false,
})
const status = ref('')

function handleSubmit() {
  status.value = 'Đang xử lý đơn hàng...'
}

function handlePlaceOrder() {
  status.value = 'Đang đặt hàng...'
}
</script>

<template>
  <main class="checkout">
    <section class="lead">
      <h1>Thanh toán<br><em>đơn hàng</em></h1>
      <p>Hoàn tất đơn hàng và nhận ngay sản phẩm từ DOP Mart!</p>
      <svg class="bag" viewBox="0 0 240 190" aria-hidden="true">
        <path fill="#ffd45c" d="M0 130Q10 60 60 70T150 38Q198 5 240 16V190H0Z" />
        <path fill="#ff6842" d="m49 77l112-4 17 103-142 2z" />
        <path fill="none" stroke="#f59738" stroke-width="10" d="M76 82V64q0-48 43-19 9 8 9 34" />
        <path fill="#fffaf2" d="m133 34l50 6-7 57-53-8z" />
        <circle cx="173" cy="72" r="17" fill="#69b74d" />
        <path d="m163 71 7 7 13-15" fill="none" stroke="white" stroke-width="5" />
        <text x="101" y="126" text-anchor="middle" fill="white" font-size="25" font-weight="bold">DOP</text>
        <text x="101" y="152" text-anchor="middle" fill="white" font-size="23" font-weight="bold">Mart</text>
      </svg>
    </section>

    <div class="middle">
      <nav class="steps" aria-label="Tiến trình">
        <a href="#" @click="router.push('/cart')">✓ Giỏ hàng</a>
        <i></i>
        <b aria-current="step">&#9313; Thanh toán</b>
        <i></i>
        <span>&#9314; Hoàn tất</span>
      </nav>

      <form id="delivery" @submit.prevent="handleSubmit" class="card panel">
        <h2><b>1</b> Thông tin giao hàng</h2>
        <div class="fields">
          <label>Họ và tên *<input name="name" v-model="delivery.name" autocomplete="name" placeholder="Họ và tên" required /></label>
          <label>Số điện thoại *<input name="phone" v-model="delivery.phone" autocomplete="tel" type="tel" placeholder="Số điện thoại" required /></label>
          <fieldset>
            <legend>Địa chỉ nhận hàng *</legend>
            <div class="fields">
              <div class="address-choice">
                <select v-model="delivery.city" aria-label="Tỉnh, thành phố" data-field="city" required>
                  <option value="">Tỉnh, thành phố</option>
                  <option>Thành phố Hà Nội</option>
                  <option value="other">Nhập tỉnh, thành phố khác…</option>
                </select>
                <input v-if="delivery.city === 'other'" name="city" v-model="delivery.cityOther" aria-label="Tỉnh, thành phố cụ thể" placeholder="Tỉnh, thành phố" />
              </div>
              <div class="address-choice">
                <select v-model="delivery.ward" aria-label="Phường, xã" data-field="ward" required>
                  <option value="">Phường, xã</option>
                  <option>Phường Tây Hồ</option>
                  <option value="other">Nhập phường, xã khác…</option>
                </select>
                <input v-if="delivery.ward === 'other'" name="ward" v-model="delivery.wardOther" aria-label="Phường, xã cụ thể" placeholder="Phường, xã" />
              </div>
              <input class="wide" v-model="delivery.street" name="street" autocomplete="street-address" aria-label="Địa chỉ cụ thể" placeholder="Số nhà, tên đường" required />
            </div>
          </fieldset>
        </div>
        <label class="remember"><input name="remember" type="checkbox" v-model="delivery.remember" /> Lưu địa chỉ này cho lần mua sau</label>
      </form>

      <section class="card panel">
        <h2><b>2</b> Phương thức thanh toán</h2>
        <div class="methods">
          <label>
            <input form="delivery" type="radio" name="payment" value="0" v-model="paymentMethod" />
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 7h14l1 14H4zM9 8V6a3 3 0 0 1 6 0v2m-6 6l2 2 4-4" />
            </svg>Thanh toán khi nhận hàng (COD)
          </label>
          <label>
            <input form="delivery" type="radio" name="payment" value="1" v-model="paymentMethod" />
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="m2 8l10-5 10 5H2zm2 12h16M6 10v7m4-7v7m4-7v7m4-7v7" />
            </svg>Chuyển khoản ngân hàng
          </label>
          <label>
            <input form="delivery" type="radio" name="payment" value="2" v-model="paymentMethod" />
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="5" width="18" height="15" rx="3" />
              <path d="M15 11h6v5h-6z" />
            </svg>Ví điện tử (MoMo, ZaloPay)
          </label>
          <label>
            <input form="delivery" type="radio" name="payment" value="3" v-model="paymentMethod" />
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="5" width="20" height="15" rx="3" />
              <path d="M2 10h20M6 16h4" />
            </svg>Thẻ ngân hàng (ATM / Visa / Mastercard)
          </label>
        </div>
      </section>
    </div>

    <aside class="card summary">
      <h2><b>3</b> Đơn hàng của bạn</h2>
      <div id="lines">
        <div v-for="p in products.filter(p => products.some(x => x.id === p.id && cart[p.id]))" :key="p.id">
          {{ p.name }} × {{ cart[p.id] }} - {{ money(p.price * cart[p.id]) }}
        </div>
      </div>
      <dl>
        <dt>Tạm tính</dt>
        <dd id="subtotal">{{ money(0) }}</dd>
        <dt>Phí giao hàng</dt>
        <dd id="fee">0đ</dd>
        <dt class="discount">Ưu đãi vận chuyển</dt>
        <dd class="discount" id="offer">0đ</dd>
      </dl>
      <div class="total"><strong>Tổng thanh toán</strong><strong id="total">0đ</strong></div>
      <button class="btn" id="place" form="delivery" @click="handlePlaceOrder">Đặt hàng →</button>
      <p role="status" id="status">{{ status }}</p>
    </aside>
  </main>
</template>
