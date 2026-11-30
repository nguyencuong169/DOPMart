import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import AccountView from '../views/AccountView.vue'
import CartView from '../views/CartView.vue'
import CheckoutView from '../views/CheckoutView.vue'
import ProductView from '../views/ProductView.vue'
import ProductsView from '../views/ProductsView.vue'
import OrdersView from '../views/OrdersView.vue'
import DealsView from '../views/DealsView.vue'
import FeedbackView from '../views/FeedbackView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/account', name: 'account', component: AccountView },
  { path: '/cart', name: 'cart', component: CartView },
  { path: '/checkout', name: 'checkout', component: CheckoutView },
  { path: '/product/:id', name: 'product', component: ProductView },
  { path: '/products', name: 'products', component: ProductsView },
  { path: '/orders', name: 'orders', component: OrdersView },
  { path: '/deals', name: 'deals', component: DealsView },
  { path: '/feedback', name: 'feedback', component: FeedbackView },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
