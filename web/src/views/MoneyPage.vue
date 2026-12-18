<script setup>
import { computed, ref, watchEffect } from 'vue'
import DetailHead from '../components/DetailHead.vue'
import MomentGallery from '../components/MomentGallery.vue'
import { vnd, totals, itemsOf } from '../data/index.js'

// Màn thu chi đầy đủ của một trang: /<slug>/thu-chi. Tab Thu / Chi, mỗi khoản chi dẫn tới hạng mục của nó; cuối là hóa đơn.
const props = defineProps({ e: Object })
const base = computed(() => '/' + props.e.slug)
const t = computed(() => totals(props.e))
const chiLabel = computed(() => (props.e.est ? 'Chi dự kiến' : 'Chi'))
const names = computed(() => Object.fromEntries(itemsOf(props.e).map(h => [h.id, h.ten])))
const tab = ref('chi')
const rows = computed(() => (tab.value === 'thu' ? props.e.thu : props.e.chi))

watchEffect(() => { document.title = 'Thu chi · ' + props.e.tab })
</script>

<template>
  <div :style="{ '--ac': e.accent }">
    <section class="band">
      <div class="wrap nar">
        <DetailHead :back="base" :back-label="e.nav" title="Thu chi & hóa đơn" />

        <div class="sum">
          <div><small>Thu</small><b class="inc">{{ vnd(t.ti) }}</b></div>
          <div><small>{{ chiLabel }}</small><b>{{ vnd(t.to) }}</b></div>
          <div class="q"><small>Còn lại</small><b>{{ vnd(t.q) }}</b></div>
        </div>
        <p v-if="e.est" class="none">Các khoản chi còn là dự kiến, chưa trừ vào quỹ.</p>

        <div class="tabs" role="tablist" aria-label="Thu hoặc chi">
          <button type="button" role="tab" :aria-selected="tab === 'chi'" :class="{ on: tab === 'chi' }" @click="tab = 'chi'">{{ chiLabel }} · {{ e.chi.length }}</button>
          <button type="button" role="tab" :aria-selected="tab === 'thu'" :class="{ on: tab === 'thu' }" @click="tab = 'thu'">Thu · {{ e.thu.length }}</button>
        </div>

        <div class="box" role="tabpanel">
          <template v-for="x in rows" :key="x[0]">
            <RouterLink v-if="names[x[3]]" :to="base + '/' + x[3]" class="mr lk">
              <span>{{ x[0] }}<small>{{ names[x[3]] }}<template v-if="x[2]"> · {{ x[2] }}</template></small></span>
              <b :class="{ inc: tab === 'thu' && x[1], neg: x[1] < 0 }">{{ vnd(x[1]) }}</b><i aria-hidden="true">›</i>
            </RouterLink>
            <div v-else class="mr">
              <span>{{ x[0] }}<small v-if="x[2]">{{ x[2] }}</small></span>
              <b :class="{ inc: tab === 'thu' && x[1], neg: x[1] < 0 }">{{ vnd(x[1]) }}</b><i></i>
            </div>
          </template>
        </div>
        <p v-if="e.nt" class="none">{{ e.nt }}</p>

        <h2 class="h2">Hóa đơn <small v-if="e.hd?.length">{{ e.hd.length }}</small></h2>
        <MomentGallery doc :anh="e.hd || []" empty="Chưa có ảnh hóa đơn. BQT sẽ cập nhật sau khi chi." />
      </div>
    </section>
  </div>
</template>

<style scoped>
.nar{max-width:760px}
.sum{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}
.sum div{background:var(--bg2);border-radius:12px;padding:10px 14px}
.sum small{display:block;color:var(--ink2);font-size:13px}
.sum b{font-family:"Playfair Display",serif;font-size:clamp(18px,4.6vw,26px);font-variant-numeric:tabular-nums}
.sum .q{grid-column:1/-1;display:flex;justify-content:space-between;align-items:baseline;background:var(--ac);color:var(--dk)}
.sum .q small{color:#3b3a2c}
.tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:20px;background:var(--bg3);border-radius:12px;padding:4px}
.tabs button{all:unset;cursor:pointer;text-align:center;padding:10px;border-radius:9px;color:var(--ink2);font-weight:600;font-size:15px}
.tabs button.on{background:var(--bg2);color:var(--ink)}
.tabs button:focus-visible{outline:3px solid var(--gold)}
.box{background:var(--bg2);border-radius:14px;padding:4px 16px;margin-top:10px}
.mr{display:grid;grid-template-columns:minmax(0,1fr) auto 1em;gap:12px;align-items:center;padding:11px 0;border-bottom:1px solid var(--line);font-size:15px;text-decoration:none;min-height:44px;box-sizing:border-box}
.mr:last-child{border-bottom:0}
.mr small{display:block;color:var(--ink2);font-size:13px}
.mr b{font-variant-numeric:tabular-nums;white-space:nowrap;font-weight:600}
.mr i{color:var(--ink2);font-style:normal;font-size:20px;text-align:center}
.lk:hover span{color:var(--ac)}
.inc{color:var(--grn)}
.neg{color:var(--red)}
.none{color:var(--ink2);font-size:14px;margin:10px 0 0}
.h2{font-size:20px;margin:24px 0 10px;display:flex;align-items:center;gap:8px}
.h2 small{font:600 13px "Be Vietnam Pro",sans-serif;background:var(--ac);color:var(--dk);border-radius:99px;padding:1px 8px}
</style>
