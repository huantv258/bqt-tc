<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { MENU } from '../data/index.js'

// Máy tính: thanh trên cùng, 2 nhóm dropdown.
// Điện thoại (≤760px): thanh tab cố định dưới đáy (Trang chủ, Tài chính, Sự kiện);
// bấm một nhóm mở bảng chọn trượt lên từ dưới. Đóng khi chọn mục, bấm nền hoặc nhấn Esc.
const route = useRoute()
const open = ref(null)   // dropdown trên máy tính
const sheet = ref(null)  // bảng chọn trên điện thoại
const nav = ref(null)

const isActive = g => g.items.some(i => { const p = i.to.split('#')[0]; return route.path === p || route.path.startsWith(p + '/') })
const toggle = key => { open.value = open.value === key ? null : key }
const close = () => { open.value = null; sheet.value = null }
const sheetGroup = () => MENU.find(g => g.key === sheet.value)

watch(() => route.fullPath, close)
const onDoc = e => { if (nav.value && !nav.value.contains(e.target)) open.value = null }
const onKey = e => { if (e.key === 'Escape') close() }
onMounted(() => { document.addEventListener('click', onDoc); document.addEventListener('keydown', onKey) })
onBeforeUnmount(() => { document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey) })

// Biểu tượng tab (SVG nét đơn)
const ICON = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  'tai-chinh': 'M3 7h18v12H3zM3 7l2-3h14l2 3M16 13h2',
  'su-kien': 'M4 5h16v15H4zM4 10h16M9 3v4M15 3v4',
}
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

  <!-- Chỉ hiện trên điện thoại -->
  <nav class="tabbar" aria-label="Điều hướng">
    <RouterLink to="/" class="tab" :class="{ on: route.path === '/' && !sheet }">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="ICON.home" /></svg><span>Trang chủ</span>
    </RouterLink>
    <button v-for="g in MENU" :key="g.key" type="button" class="tab" :class="{ on: sheet ? sheet === g.key : isActive(g) }" :style="{ '--ac': g.accent }"
      :aria-expanded="sheet === g.key" @click="sheet = sheet === g.key ? null : g.key">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="ICON[g.key]" /></svg><span>{{ g.short }}</span>
    </button>
  </nav>
  <Transition name="sh">
    <div v-if="sheet" class="sheet-bg" @click.self="sheet = null">
      <div class="sheet" role="dialog" :aria-label="sheetGroup().label" :style="{ '--ac': sheetGroup().accent }">
        <div class="grab" aria-hidden="true"></div>
        <h2>{{ sheetGroup().label }}</h2>
        <RouterLink v-for="i in sheetGroup().items" :key="i.to" :to="i.to" class="si"><b>{{ i.label }}</b><small>{{ i.hint }}</small><span aria-hidden="true">›</span></RouterLink>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.nav{position:sticky;top:0;z-index:10;background:var(--bg3);border-bottom:1px solid var(--line);padding:0 max(5vw,16px)}
.nav-in{display:flex;gap:6px 22px;align-items:center;padding-block:10px;flex-wrap:wrap}
.brand{font-weight:700;font-size:18px;color:var(--gold);margin-right:auto;text-decoration:none}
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

.tabbar,.sheet-bg{display:none}

@media(max-width:760px){
  /* Thanh trên chỉ còn tên, cuộn theo trang; điều hướng chuyển xuống đáy */
  .nav{position:static;border-bottom:0;background:transparent}
  .nav-in{padding-block:12px 0}
  .dd{display:none}
  .brand{font-size:17px}

  .tabbar{display:grid;grid-template-columns:repeat(3,1fr);position:fixed;left:0;right:0;bottom:0;z-index:30;background:color-mix(in srgb,var(--bg3) 92%,transparent);backdrop-filter:blur(10px);border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)}
  .tab{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:58px;color:var(--ink2);font-size:12px;text-decoration:none;--ac:var(--gold);-webkit-tap-highlight-color:transparent}
  .tab svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}
  .tab.on{color:var(--ac)}
  .tab:focus-visible{outline:3px solid var(--gold);outline-offset:-3px}

  .sheet-bg{display:block;position:fixed;inset:0;z-index:25;background:#0009}
  .sheet{position:absolute;left:0;right:0;bottom:0;background:var(--bg2);border-radius:18px 18px 0 0;border-top:3px solid var(--ac);padding:6px 12px calc(70px + env(safe-area-inset-bottom));box-shadow:0 -12px 32px #0008}
  .grab{width:40px;height:4px;border-radius:2px;background:var(--line);margin:4px auto 10px}
  .sheet h2{font-size:20px;color:var(--ac);padding:0 8px 8px}
  .si{display:grid;grid-template-columns:1fr auto;align-items:center;gap:0 10px;text-decoration:none;padding:12px 8px;border-top:1px solid var(--line);min-height:48px}
  .si b{font-weight:600}
  .si small{grid-column:1;color:var(--ink2);font-size:13px}
  .si span{grid-column:2;grid-row:1/3;color:var(--ink2);font-size:22px}
  .si.router-link-exact-active b{color:var(--ac)}
  .sh-enter-active,.sh-leave-active{transition:opacity .2s}
  .sh-enter-active .sheet,.sh-leave-active .sheet{transition:transform .2s}
  .sh-enter-from,.sh-leave-to{opacity:0}
  .sh-enter-from .sheet,.sh-leave-to .sheet{transform:translateY(100%)}
}
</style>
