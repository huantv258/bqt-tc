<script setup>
import { ref } from 'vue'
// Lưới ảnh Khoảnh khắc; bấm ảnh để xem lớn, mũi tên trái/phải để chuyển, Esc hoặc bấm nền để đóng
// doc: chế độ chứng từ (hóa đơn) — ô ảnh canh theo đầu ảnh, chú thích có ngày
const props = defineProps({ anh: Array, doc: Boolean, empty: { type: String, default: 'Ảnh sẽ được cập nhật sau sự kiện.' } })
const dlg = ref(null)
const cur = ref(0)
const show = i => { cur.value = i; dlg.value.showModal() }
const go = d => { cur.value = (cur.value + d + props.anh.length) % props.anh.length }
const onKey = e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
const onBg = e => { if (e.target === dlg.value) dlg.value.close() }
// Vuốt ngang trên điện thoại để chuyển ảnh, vuốt xuống để đóng
let x0 = null, y0 = null
const onTs = e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY }
const onTe = e => {
  if (x0 === null) return
  const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
  else if (dy > 80) dlg.value.close()
  x0 = null
}
</script>

<template>
  <div v-if="anh.length" class="gal" :class="{ doc }">
    <button v-for="(a, i) in anh" :key="a.src" type="button" class="ph" :class="{ wide: a.w > a.h }" @click="show(i)">
      <img :src="a.src" :alt="a.alt" :width="a.w" :height="a.h" loading="lazy" decoding="async">
      <span><b v-if="a.ngay">{{ a.ngay }} · </b>{{ a.ten || a.alt }}</span>
    </button>
  </div>
  <p v-else class="note">{{ empty }}</p>

  <dialog ref="dlg" class="lb" aria-label="Xem ảnh" @keydown="onKey" @click="onBg" @touchstart.passive="onTs" @touchend="onTe">
    <figure v-if="anh.length">
      <img :src="anh[cur].src" :alt="anh[cur].alt">
      <figcaption><template v-if="anh[cur].ngay">{{ anh[cur].ngay }} · </template>{{ anh[cur].alt }} · {{ cur + 1 }}/{{ anh.length }}</figcaption>
    </figure>
    <button type="button" class="x" aria-label="Đóng" @click="dlg.close()">✕</button>
    <template v-if="anh.length > 1">
      <button type="button" class="nv pv" aria-label="Ảnh trước" @click="go(-1)">‹</button>
      <button type="button" class="nv nx" aria-label="Ảnh sau" @click="go(1)">›</button>
    </template>
  </dialog>
</template>

<style scoped>
.gal{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:clamp(220px,30vw,360px);gap:12px;grid-auto-flow:dense}
@media(max-width:800px){.gal{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:clamp(200px,60vw,320px)}}
@media(max-width:760px){
  .gal{gap:8px}
  .lb figure{padding:56px 8px 24px}
  .lb img{max-height:calc(100vh - 120px)}
  .nv{display:none!important}
}
.ph{all:unset;cursor:zoom-in;position:relative;border-radius:14px;overflow:hidden;background:var(--bg2)}
.ph.wide{grid-column:span 2}
.doc .ph.wide{grid-column:auto}
.doc .ph img{object-position:top}
.doc{grid-auto-rows:auto}
.doc .ph{display:flex;flex-direction:column}
.doc .ph img{height:clamp(180px,48vw,300px);flex:none}
.doc .ph span{position:static;background:none;padding:8px 10px;font-size:13px;line-height:1.35}
.doc .ph span b{color:var(--ink2);font-weight:400}
.ph:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.ph img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .3s}
.ph:hover img{transform:scale(1.03)}
.ph span{position:absolute;left:0;right:0;bottom:0;padding:24px 12px 10px;font-size:13px;background:linear-gradient(transparent,#000a)}
.lb{border:0;padding:0;background:transparent;max-width:100vw;max-height:100vh;width:100vw;height:100vh;color:var(--ink)}
.lb::backdrop{background:#000d}
.lb figure{margin:0;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:48px 56px 20px;pointer-events:none}
.lb img{max-width:100%;max-height:calc(100vh - 110px);object-fit:contain;border-radius:8px;pointer-events:auto}
.lb figcaption{font-size:14px;color:var(--ink2)}
.lb button{all:unset;cursor:pointer;position:fixed;color:var(--ink);background:#0008;border-radius:50%;width:44px;height:44px;display:grid;place-items:center;font-size:24px}
.lb button:focus-visible{outline:3px solid var(--gold)}
.x{top:12px;right:12px;font-size:18px!important}
.nv{top:50%;transform:translateY(-50%);font-size:34px!important}
.pv{left:8px}.nx{right:8px}
</style>
