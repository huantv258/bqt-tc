import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Home from './views/Home.vue'
import YearPlan from './views/YearPlan.vue'
import EventPage from './views/EventPage.vue'
import ItemPage from './views/ItemPage.vue'
import MoneyPage from './views/MoneyPage.vue'
import { PAGES } from './data/index.js'
import './style.css'
import { stickOffset } from './scroll.js'

const routes = [
  { path: '/', component: Home, meta: { title: 'Ban Quản trị TC3' } },
  { path: '/nam-2027', component: YearPlan, meta: { title: 'Kế hoạch năm 2027 TC3' } },
  ...PAGES.map(p => ({ path: '/' + p.slug, component: EventPage, props: { e: p }, meta: { title: p.tab } })),
  // Màn chi tiết: thu chi & hóa đơn của cả trang, và từng hạng mục (tiêu đề tab do màn tự đặt)
  ...PAGES.map(p => ({ path: '/' + p.slug + '/thu-chi', component: MoneyPage, props: { e: p } })),
  ...PAGES.map(p => ({ path: '/' + p.slug + '/:id', component: ItemPage, props: r => ({ e: p, id: r.params.id }) })),
  { path: '/:p(.*)*', redirect: '/' },
]

// Link cũ dạng /#/noel-2026 → /noel-2026, để link đã chia sẻ trước đây vẫn mở đúng trang
if (location.hash.startsWith('#/')) history.replaceState(null, '', location.hash.slice(1))

// Đường dẫn sạch (/quy-bao-tri/pccc). Hosting cần trả index.html cho mọi đường dẫn: xem web/vercel.json
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: (to, from, saved) => {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: stickOffset(), behavior: 'smooth' }
    return { top: 0 }
  },
})
router.afterEach(to => {
  if (to.meta.title) document.title = to.meta.title
  // Link tới một phần trong trang (#chi-tiet, #thu-chi) chỉ dùng để cuộn tới; sau đó bỏ # khỏi thanh địa chỉ
  if (to.hash) setTimeout(() => history.replaceState(history.state, '', to.path), 0)
})

createApp(App).use(router).mount('#app')
