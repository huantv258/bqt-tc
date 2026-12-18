<script setup>
import { computed, watchEffect } from 'vue'
import StatusTag from '../components/StatusTag.vue'
import { vnd, groupOf, moneyOf } from '../data/index.js'

// Trang chi tiết một hạng mục: /<slug trang>/<id hạng mục>
const props = defineProps({ e: Object, id: String })
const base = computed(() => '/' + props.e.slug)
const i = computed(() => props.e.hm.findIndex(h => h.id === props.id))
const h = computed(() => props.e.hm[i.value])
const prev = computed(() => props.e.hm[i.value - 1])
const next = computed(() => props.e.hm[i.value + 1])
const group = computed(() => groupOf(props.e))
const mocs = computed(() => props.e.tl.filter(x => x.hm === props.id))
const m = computed(() => moneyOf(props.e, props.id))

watchEffect(() => { document.title = (h.value ? h.value.ten + ' · ' : '') + props.e.tab })
</script>

<template>
  <div :style="{ '--ac': e.accent }">
    <section class="band">
      <div class="wrap">
        <nav class="bc" aria-label="Vị trí">
          <span v-if="group">{{ group.label }}</span>
          <RouterLink :to="base">{{ e.nav }}</RouterLink>
          <RouterLink :to="base + '#chi-tiet'">{{ e.wkTitle }}</RouterLink>
        </nav>

        <template v-if="h">
          <div class="hd">
            <h1>{{ h.ten }}</h1>
            <StatusTag :tt="h.tt" class="big" />
          </div>

          <div class="grid">
            <div class="card">
              <dl class="kv">
                <dt>{{ e.wkCols[1] }}</dt><dd>{{ h.tg }}</dd>
                <dt>{{ e.wkCols[2] }}</dt><dd>{{ h.pt }}</dd>
                <dt>{{ e.wkCols[3] }}</dt><dd>{{ h.tb }}</dd>
                <template v-if="h.gc"><dt>Ghi chú</dt><dd>{{ h.gc }}</dd></template>
              </dl>
            </div>

            <div class="side">
              <div class="card">
                <h2>Mốc trong kế hoạch</h2>
                <ul v-if="mocs.length" class="ml"><li v-for="m in mocs" :key="m.moc"><b>{{ m.moc }}</b><span v-if="m.k" class="km">mốc quan trọng</span></li></ul>
                <p v-else class="none">Không có mốc riêng; theo {{ e.wkCols[1].toLowerCase() }} ở bên cạnh.</p>
              </div>
              <div class="card">
                <h2>Thu &amp; {{ e.est ? 'chi dự kiến' : 'chi' }}</h2>
                <div class="sum">
                  <span>Thu</span><b class="ti">{{ m.thu.length ? vnd(m.ti) : '—' }}</b>
                  <span>{{ e.est ? 'Chi dự kiến' : 'Chi' }}</span><b>{{ m.chi.length ? vnd(m.to) : '—' }}</b>
                </div>
                <template v-if="m.thu.length">
                  <h3 class="sh">Khoản thu</h3>
                  <div v-for="x in m.thu" :key="x[0]" class="li"><span>{{ x[0] }}</span><b class="ti">{{ vnd(x[1]) }}</b><small v-if="x[2]">{{ x[2] }}</small></div>
                </template>
                <template v-if="m.chi.length">
                  <h3 class="sh">Khoản chi</h3>
                  <div v-for="x in m.chi" :key="x[0]" class="li"><span>{{ x[0] }}</span><b :class="{ neg: x[1] < 0 }">{{ vnd(x[1]) }}</b><small v-if="x[2]">{{ x[2] }}</small></div>
                </template>
                <p v-if="!m.thu.length && !m.chi.length" class="none">Chưa có khoản thu chi gắn với hạng mục này.</p>
              </div>
            </div>
          </div>

          <div class="pn">
            <RouterLink v-if="prev" :to="base + '/' + prev.id" class="pv"><small>← Hạng mục trước</small>{{ prev.ten }}</RouterLink><span v-else></span>
            <RouterLink v-if="next" :to="base + '/' + next.id" class="nx"><small>Hạng mục sau →</small>{{ next.ten }}</RouterLink>
          </div>
        </template>

        <div v-else class="card">
          <h1 style="font-size:28px">Không tìm thấy hạng mục</h1>
          <p class="none">Có thể hạng mục đã đổi tên. <RouterLink :to="base + '#chi-tiet'">Xem danh sách hạng mục</RouterLink></p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.bc{display:flex;flex-wrap:wrap;gap:4px 8px;font-size:14px;color:var(--ink2);margin-bottom:14px}
.bc>*+*::before{content:"›";margin-right:8px;color:var(--line)}
.bc a{color:var(--ink2);text-underline-offset:3px}
.bc a:hover{color:var(--ac)}
.hd{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;border-bottom:3px solid var(--ac);padding-bottom:12px;margin-bottom:20px}
.hd h1{font-size:clamp(30px,4.6vw,46px)}
.big{font-size:14px;padding:4px 12px}
.grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:16px;align-items:start}
@media(max-width:800px){.grid{grid-template-columns:minmax(0,1fr)}}
.kv{grid-template-columns:8em minmax(0,1fr);gap:10px 14px}
.side{display:flex;flex-direction:column;gap:16px}
.side h2{font:600 16px "Be Vietnam Pro",sans-serif;color:var(--ac);margin-bottom:8px}
.ml{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.ml li{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.km{font-size:12px;color:var(--dk);background:var(--ac);border-radius:99px;padding:1px 8px}
.none{color:var(--ink2);font-size:14px;margin:0}
.li .neg{color:var(--red)}
.sum{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-variant-numeric:tabular-nums;padding-bottom:6px}
.sum span{color:var(--ink2)}.sum b{text-align:end}
.ti{color:var(--grn)}
.sh{font:600 13px "Be Vietnam Pro",sans-serif;color:var(--ink2);margin:12px 0 0;text-transform:uppercase;letter-spacing:.04em}
.pn{display:flex;justify-content:space-between;gap:12px;margin-top:24px}
.pn a{display:flex;flex-direction:column;text-decoration:none;background:var(--bg2);border-radius:12px;padding:10px 14px;max-width:48%}
.pn a:hover{background:#1c4433}
.pn small{color:var(--ink2);font-size:13px}
.nx{text-align:end;margin-left:auto}
</style>
