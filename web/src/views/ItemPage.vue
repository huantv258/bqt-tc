<script setup>
import { computed, watchEffect } from 'vue'
import StatusTag from '../components/StatusTag.vue'
import DetailHead from '../components/DetailHead.vue'
import MomentGallery from '../components/MomentGallery.vue'
import { vnd, moneyOf, itemsOf } from '../data/index.js'

// Màn chi tiết một hạng mục: /<slug>/<id>. Gồm thông tin, thu chi của hạng mục và hóa đơn gắn với nó.
const props = defineProps({ e: Object, id: String })
const base = computed(() => '/' + props.e.slug)
const list = computed(() => itemsOf(props.e))
const i = computed(() => list.value.findIndex(h => h.id === props.id))
const h = computed(() => list.value[i.value])
const phase = computed(() => props.e.gd.find(g => g.hm?.some(x => x.id === props.id)))
const prev = computed(() => list.value[i.value - 1])
const next = computed(() => list.value[i.value + 1])
const m = computed(() => moneyOf(props.e, props.id))
const hd = computed(() => (props.e.hd || []).filter(x => x.hm === props.id))
const chiLabel = computed(() => (props.e.est ? 'Chi dự kiến' : 'Chi'))

watchEffect(() => { document.title = (h.value ? h.value.ten + ' · ' : '') + props.e.tab })
</script>

<template>
  <div :style="{ '--ac': e.accent }">
    <section class="band">
      <div class="wrap nar">
        <template v-if="h">
          <DetailHead :back="base + '#gd-' + phase.id" :back-label="e.nav" :title="h.ten" :sub="phase.ten + ' · ' + phase.moc">
            <StatusTag :tt="h.tt" />
          </DetailHead>

          <dl class="kv box">
            <dt>{{ e.cot.tg }}</dt><dd>{{ h.tg }}</dd>
            <dt>{{ e.cot.pt }}</dt><dd>{{ h.pt }}</dd>
            <dt>{{ e.cot.tb }}</dt><dd>{{ h.tb }}</dd>
            <template v-if="h.gc"><dt>Ghi chú</dt><dd>{{ h.gc }}</dd></template>
          </dl>

          <h2 class="h2">Thu chi</h2>
          <div v-if="m.thu.length || m.chi.length" class="box">
            <div v-for="x in m.thu" :key="'t' + x[0]" class="mr"><span>{{ x[0] }}<small v-if="x[2]">{{ x[2] }}</small></span><b class="inc">{{ vnd(x[1]) }}</b></div>
            <div v-for="x in m.chi" :key="'c' + x[0]" class="mr"><span>{{ x[0] }}<small v-if="x[2]">{{ x[2] }}</small></span><b :class="{ neg: x[1] < 0 }">{{ vnd(x[1]) }}</b></div>
            <div v-if="m.thu.length" class="mr tot"><span>Cộng thu</span><b class="inc">{{ vnd(m.ti) }}</b></div>
            <div v-if="m.chi.length" class="mr tot"><span>Cộng {{ chiLabel.toLowerCase() }}</span><b>{{ vnd(m.to) }}</b></div>
          </div>
          <p v-else class="none">Chưa có khoản thu chi gắn với hạng mục này.</p>

          <h2 class="h2">Hóa đơn</h2>
          <MomentGallery doc :anh="hd" empty="Chưa có ảnh hóa đơn cho hạng mục này." />

          <nav class="pn" aria-label="Hạng mục khác">
            <RouterLink v-if="prev" :to="base + '/' + prev.id" class="pv"><small>‹ Trước</small>{{ prev.ten }}</RouterLink><span v-else></span>
            <RouterLink v-if="next" :to="base + '/' + next.id" class="nx"><small>Sau ›</small>{{ next.ten }}</RouterLink>
          </nav>
        </template>

        <template v-else>
          <DetailHead :back="base" :back-label="e.nav" title="Không tìm thấy hạng mục" />
          <p class="none">Có thể hạng mục đã đổi tên. <RouterLink :to="base">Xem danh sách hạng mục</RouterLink></p>
        </template>
      </div>
    </section>
  </div>
</template>

<style scoped>
.nar{max-width:760px}
.box{background:var(--bg2);border-radius:14px;padding:14px 16px;margin-top:16px}
.kv{grid-template-columns:7em minmax(0,1fr);gap:8px 14px}
.h2{font-size:20px;margin:24px 0 0}
.h2+.box{margin-top:10px}
.h2+:deep(.gal),.h2+:deep(.note){margin-top:10px}
.mr{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--line);font-size:15px}
.mr:last-child{border-bottom:0}
.mr small{display:block;color:var(--ink2);font-size:13px}
.mr b{font-variant-numeric:tabular-nums;white-space:nowrap}
.tot{font-weight:600}
.tot b{color:var(--ac)}
.inc{color:var(--grn)!important}
.neg{color:var(--red)}
.none{color:var(--ink2);font-size:14px;margin:10px 0 0}
.pn{display:flex;justify-content:space-between;gap:12px;margin-top:28px}
.pn a{display:flex;flex-direction:column;text-decoration:none;background:var(--bg2);border-radius:12px;padding:10px 14px;max-width:48%;min-height:44px;justify-content:center}
.pn a:hover{background:#1c4433}
.pn small{color:var(--ink2);font-size:13px}
.nx{text-align:end;margin-left:auto}
</style>
