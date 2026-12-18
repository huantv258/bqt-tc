<script setup>
import { computed } from 'vue'
import StatusTag from '../components/StatusTag.vue'
import MomentGallery from '../components/MomentGallery.vue'
import { vnd, totals, itemsOf, progress, phaseStatus } from '../data/index.js'

// Trang sự kiện (Noel, Tết, Quỹ bảo trì), bản gọn: tóm tắt → kế hoạch → ảnh.
// Chi tiết hạng mục và thu chi đầy đủ nằm ở màn riêng: /<slug>/<id hạng mục>, /<slug>/thu-chi
const props = defineProps({ e: Object })

const t = computed(() => totals(props.e))
const all = computed(() => progress(itemsOf(props.e)))
const base = computed(() => '/' + props.e.slug)
// Giai đoạn kèm số thứ tự (bỏ qua mốc chỉ để xem), tiến độ và trạng thái
const phases = computed(() => {
  let n = 0
  return props.e.gd.map(g => (g.note ? g : { ...g, n: ++n, p: progress(g.hm), tt: phaseStatus(g.hm) }))
})
</script>

<template>
  <div :style="{ '--ac': e.accent }">
    <header class="band hd">
      <div class="wrap">
        <h1>{{ e.title }}</h1>
        <p class="sub">{{ e.sub }}</p>
      </div>
    </header>

    <section class="band" style="padding-top:0">
      <div class="wrap">
        <!-- Máy tính: cột trái (tiền, tiến độ, thông tin) dính khi cuộn, cột phải là kế hoạch. Điện thoại: xếp dọc. -->
        <div class="lay">
          <aside class="side">
            <RouterLink :to="base + '/thu-chi'" class="money" aria-label="Xem thu chi và hóa đơn">
              <span><small>Thu</small><b class="t">{{ vnd(t.ti) }}</b></span>
              <span><small>{{ e.est ? 'Chi thực tế' : 'Chi' }}</small><b>{{ vnd(t.ac) }}</b></span>
              <span class="q"><small>Còn lại</small><b>{{ vnd(t.q) }}</b></span>
              <em>Thu chi · Hóa đơn: {{ (e.hd || []).length }} ›</em>
            </RouterLink>

            <div class="pg" :aria-label="`Tiến độ: ${all.xong} trên ${all.n} hạng mục hoàn thành`">
              <i><b :style="{ width: all.pct * 100 + '%' }"></b></i><span><b>{{ all.xong }}</b>/{{ all.n }} hạng mục xong</span>
            </div>

            <dl class="info"><template v-for="x in e.ov" :key="x[0]"><dt>{{ x[0] }}</dt><dd>{{ x[1] }}</dd></template></dl>
          </aside>

          <div id="ke-hoach" class="sec plan">
            <h2 class="st2">{{ e.wkTitle }}</h2>
            <template v-for="g in phases" :key="g.moc + g.ten">
              <p v-if="g.note" class="nt"><b>{{ g.moc }}</b> · {{ g.ten }}</p>
              <section v-else :id="'gd-' + g.id" class="grp">
                <header class="gh">
                  <span class="gn">{{ g.n }}</span>
                  <div><b>{{ g.ten }}</b><small>{{ g.moc }}</small></div>
                  <span class="gp">{{ g.p.xong }}/{{ g.p.n }}</span>
                </header>
                <RouterLink v-for="h in g.hm" :key="h.id" :to="base + '/' + h.id" class="it">
                  <span class="nm">{{ h.ten }}<small>{{ h.tg }}</small></span>
                  <StatusTag :tt="h.tt" />
                  <span class="go" aria-hidden="true">›</span>
                </RouterLink>
              </section>
            </template>
          </div>
        </div>

        <div v-if="e.anh" id="khoanh-khac" class="sec">
          <h2 class="st2">Khoảnh khắc</h2>
          <MomentGallery :anh="e.anh" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hd{padding-bottom:4px}
/* Bố cục máy tính: 2 cột */
.lay{display:grid;grid-template-columns:minmax(0,1fr)}
@media(min-width:1000px){
  .lay{grid-template-columns:340px minmax(0,1fr);gap:28px;align-items:start}
  .side{position:sticky;top:calc(var(--navh) + 16px)}
  .side .money{margin-top:8px}
  .plan{margin-top:8px}
  .info{grid-template-columns:6em minmax(0,1fr)}
}
/* Khối tiền tóm tắt: một thẻ, bấm để vào màn thu chi */
.money{display:grid;grid-template-columns:1fr;gap:6px;margin-top:14px;padding:14px 16px;background:var(--bg2);border-radius:14px;text-decoration:none;border:1px solid var(--line)}
.money:hover{border-color:var(--ac)}
.money>span{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.money small{color:var(--ink2);font-size:14px}
.money .q{border-top:1px solid var(--line);padding-top:8px}
.money b{font-size:20px;white-space:nowrap;font-variant-numeric:tabular-nums;line-height:1.25}
.money em{grid-column:1/-1;font-style:normal;font-size:13px;color:var(--ink2);text-align:end}
.pg{display:flex;align-items:center;gap:12px;margin-top:12px;font-size:14px;color:var(--ink2)}
.pg>i{flex:1;max-width:320px;height:6px;border-radius:3px;background:var(--bg2);overflow:hidden}
.pg>i>b{display:block;height:100%;background:var(--ink2);border-radius:3px}
.pg span b{color:var(--ink)}
.info{display:grid;grid-template-columns:6.5em minmax(0,1fr);gap:4px 12px;margin:16px 0 0;font-size:15px}
.info dt{color:var(--ink2)}.info dd{margin:0}

.st2{font-size:clamp(22px,3vw,30px);margin-bottom:12px}
.nt{margin:0 0 12px;padding:8px 12px;border:1px dashed var(--line);border-radius:10px;font-size:14px;color:var(--ink2)}
.nt b{color:var(--ink)}
.grp{background:var(--bg3);border:1px solid var(--line);border-radius:14px;margin-bottom:12px;overflow:hidden;scroll-margin-top:var(--stick)}
.gh{display:flex;align-items:center;gap:12px;padding:12px;background:#24533e}
.gn{flex:none;width:26px;height:26px;border-radius:50%;background:var(--ink);color:var(--bg);display:grid;place-items:center;font-weight:700;font-size:14px}
.gh>div{flex:1;min-width:0}
.gh b{font-size:17px;font-weight:700}
.gh small{color:var(--ink2);margin-left:10px;font-size:14px}
.gp{font-size:13px;color:var(--ink2)}
.it{display:grid;grid-template-columns:minmax(0,1fr) auto 1em;gap:10px;align-items:center;padding:11px 12px 11px 50px;border-top:1px solid var(--line);text-decoration:none;min-height:48px;box-sizing:border-box}
.it:hover{background:var(--bg2)}
.it:focus-visible{outline:3px solid var(--gold);outline-offset:-3px}
.nm{font-weight:600}
.nm small{display:block;font-weight:400;color:var(--ink2);font-size:13px}
.go{color:var(--ink2);font-size:20px;text-align:center}

@media(max-width:760px){
  .money{padding:12px 14px}
  .money b{font-size:18px}
  .gh small{display:block;margin-left:0}
  .info{font-size:14px;grid-template-columns:6em minmax(0,1fr)}
}
</style>
