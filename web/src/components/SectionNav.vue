<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
// Thanh chuyển nhanh giữa các phần của trang, dính ngay dưới menu. Tự sáng phần đang xem.
// secs: [[id phần, nhãn], ...]
const props = defineProps({ secs: Array })
const cur = ref(props.secs[0]?.[0])
const bar = ref(null)
let io

onMounted(async () => {
  await nextTick()
  io = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) {
      cur.value = e.target.id
      // Giữ nút đang sáng trong tầm nhìn: chỉ cuộn ngang thanh nút.
      // Không dùng scrollIntoView vì nó cắt ngang lần cuộn mượt của cả trang.
      const b = bar.value, a = b?.querySelector(`[data-s="${e.target.id}"]`)
      if (a && (a.offsetLeft < b.scrollLeft || a.offsetLeft + a.offsetWidth > b.scrollLeft + b.clientWidth)) b.scrollLeft = a.offsetLeft - 16
    }
  }, { rootMargin: '-35% 0px -60% 0px' })
  for (const [id] of props.secs) { const el = document.getElementById(id); if (el) io.observe(el) }
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <nav ref="bar" class="sn" aria-label="Các phần của trang">
    <RouterLink v-for="[id, label] in secs" :key="id" :to="{ hash: '#' + id }" :data-s="id" :class="{ on: cur === id }" :aria-current="cur === id ? 'location' : null">{{ label }}</RouterLink>
  </nav>
</template>

<style scoped>
.sn{position:sticky;top:var(--navh);z-index:8;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:10px max(5vw,16px);margin-top:16px;background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.sn::-webkit-scrollbar{display:none}
.sn a{flex:none;text-decoration:none;font-size:14px;color:var(--ink2);border:1px solid var(--line);border-radius:99px;padding:6px 14px;min-height:20px;line-height:20px}
.sn a:hover{color:var(--ink)}
.sn a.on{background:var(--ac);border-color:var(--ac);color:var(--dk);font-weight:600}
.sn a:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
@media(min-width:761px){.sn{justify-content:center}}
@media(max-width:760px){.sn{gap:6px;padding:8px 16px;margin-top:12px}.sn a{padding:6px 12px}}
</style>
