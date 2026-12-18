<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { MENU } from '../data/index.js'

// Thanh menu 2 nhóm, mỗi nhóm một dropdown. Bấm để mở; đóng khi chọn mục, bấm ra ngoài hoặc nhấn Esc.
const route = useRoute()
const open = ref(null)
const nav = ref(null)

const isActive = g => g.items.some(i => { const p = i.to.split('#')[0]; return route.path === p || route.path.startsWith(p + '/') })
const toggle = key => { open.value = open.value === key ? null : key }
const close = () => { open.value = null }

watch(() => route.fullPath, close)
const onDoc = e => { if (nav.value && !nav.value.contains(e.target)) close() }
const onKey = e => { if (e.key === 'Escape') close() }
onMounted(() => { document.addEventListener('click', onDoc); document.addEventListener('keydown', onKey) })
onBeforeUnmount(() => { document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey) })
</script>

<template>
  <nav ref="nav" class="nav" aria-label="Menu chính">
    <div class="wrap nav-in">
      <RouterLink to="/" class="brand">BQT TC3</RouterLink>
      <div v-for="g in MENU" :key="g.key" class="dd" :class="{ on: isActive(g), open: open === g.key }" :style="{ '--ac': g.accent }">
        <button type="button" :aria-expanded="open === g.key" :aria-controls="'dd-' + g.key" @click="toggle(g.key)">
          {{ g.label }}<span class="car" aria-hidden="true">▾</span>
        </button>
        <ul v-show="open === g.key" :id="'dd-' + g.key" class="menu">
          <li v-for="i in g.items" :key="i.to">
            <RouterLink :to="i.to" @click="close"><b>{{ i.label }}</b><small>{{ i.hint }}</small></RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.nav{position:sticky;top:0;z-index:10;background:var(--bg3);border-bottom:1px solid var(--line);padding:0 max(5vw,16px)}
.nav-in{display:flex;gap:6px 22px;align-items:center;padding-block:10px;flex-wrap:wrap}
.brand{font-family:"Playfair Display",serif;font-weight:700;font-size:19px;color:var(--gold);margin-right:auto;text-decoration:none}
.dd{position:relative}
.dd button{all:unset;cursor:pointer;color:var(--ink2);font-size:15px;padding:6px 0;border-bottom:2px solid transparent;display:flex;gap:6px;align-items:center}
.dd button:hover,.dd.open button{color:var(--ink)}
.dd button:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.dd.on button{color:var(--ink);border-bottom-color:var(--ac)}
.car{font-size:12px;transition:transform .15s}
.dd.open .car{transform:rotate(180deg)}
.menu{position:absolute;right:0;top:calc(100% + 8px);min-width:300px;margin:0;padding:6px;list-style:none;background:var(--bg2);border:1px solid var(--line);border-top:3px solid var(--ac);border-radius:12px;box-shadow:0 12px 32px #0008}
.menu a{display:block;text-decoration:none;padding:9px 12px;border-radius:8px}
.menu a:hover,.menu a:focus-visible{background:var(--bg3)}
.menu a.router-link-exact-active b{color:var(--ac)}
.menu b{display:block;font-weight:600;font-size:15px}
.menu small{display:block;color:var(--ink2);font-size:13px;line-height:1.4}
@media(max-width:600px){
  .nav-in{gap:2px 14px;padding-block:8px}
  .brand{flex-basis:100%;font-size:17px}
  .dd{position:static}
  .dd button{font-size:14px;gap:4px}
  .menu{left:max(5vw,16px);right:max(5vw,16px);min-width:0}
}
</style>
