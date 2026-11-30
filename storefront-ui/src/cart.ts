import { reactive, computed } from 'vue'
import { products, money, type Product } from './catalog'

const state = reactive<{
  cart: Record<number, number>
  favorites: number[]
  notice: string
  open: boolean
}>({
  cart: {},
  favorites: [],
  notice: '',
  open: false,
})

export function useCart() {
  return {
    cart: state.cart,
    favorites: state.favorites,
    notice: state.notice,
    open: state.open,
    count: computed(() => Object.values(state.cart).reduce((a, b) => a + b, 0)),
    total: computed(() => products.reduce((a, p) => a + p.price * (state.cart[p.id] || 0), 0)),
    add(id: number) {
      const p = products.find(x => x.id === id)
      if (!p || (state.cart[id] || 0) >= p.stock) return
      state.cart[id] = (state.cart[id] || 0) + 1
      state.notice = 'Đã thêm vào giỏ hàng'
    },
    remove(id: number) {
      state.cart[id] = Math.max(0, (state.cart[id] || 0) - 1)
    },
    toggle(id: number) {
      state.favorites = state.favorites.includes(id)
        ? state.favorites.filter(x => x !== id)
        : [...state.favorites, id]
    },
    setNotice(msg: string) {
      state.notice = msg
    },
    setOpen(val: boolean) {
      state.open = val
    },
  }
}

export type { Product }
export { money }
