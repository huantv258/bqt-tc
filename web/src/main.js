import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Home from './views/Home.vue'
import YearPlan from './views/YearPlan.vue'
import EventPage from './views/EventPage.vue'
import ItemPage from './views/ItemPage.vue'
import { PAGES } from './data/index.js'
import './style.css'

const routes = [
  { path: '/', component: Home, meta: { title: 'Ban Quản trị TC3' } },
  { path: '/nam-2027', component: YearPlan, meta: { title: 'Kế hoạch năm 2027 TC3' } },
  ...PAGES.map(p => ({ path: '/' + p.slug, component: EventPage, props: { e: p }, meta: { title: p.tab } })),
  // Chi tiết từng hạng mục; tiêu đề tab do ItemPage tự đặt
  ...PAGES.map(p => ({ path: '/' + p.slug + '/:id', component: ItemPage, props: r => ({ e: p, id: r.params.id }) })),
  { path: '/:p(.*)*', redirect: '/' },
]

// Link cũ dạng /#/noel-2026 → /noel-2026, để link đã chia sẻ trước đây vẫn mở đúng trang
if (location.hash.startsWith('#/')) history.replaceState(null, '', location.hash.slice(1))

// Đường dẫn sạch (/quy-bao-tri/pccc). Hosting cần trả index.html cho mọi đường dẫn: xem web/vercel.json
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: (to, from, saved) => saved || (to.hash ? { el: to.hash, top: 72, behavior: 'smooth' } : { top: 0 }),
})
router.afterEach(to => {
  if (to.meta.title) document.title = to.meta.title
  // Link tới một phần trong trang (#chi-tiet, #thu-chi) chỉ dùng để cuộn tới; sau đó bỏ # khỏi thanh địa chỉ
  if (to.hash) setTimeout(() => history.replaceState(history.state, '', to.path), 0)
})

createApp(App).use(router).mount('#app')
