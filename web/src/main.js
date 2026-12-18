import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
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

// Hash history: chạy được trên mọi hosting tĩnh, không cần cấu hình rewrite
const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: to => (to.hash ? { el: to.hash, top: 72, behavior: 'smooth' } : { top: 0 }),
})
router.afterEach(to => { if (to.meta.title) document.title = to.meta.title })

createApp(App).use(router).mount('#app')
