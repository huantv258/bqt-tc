<script setup>
import { computed, reactive, watch, nextTick } from 'vue'
import MoneyRow from '../components/MoneyRow.vue'
import StatusTag from '../components/StatusTag.vue'
import MomentGallery from '../components/MomentGallery.vue'
import SectionNav from '../components/SectionNav.vue'
import { stickOffset } from '../scroll.js'
import { vnd, totals, moneyOf, itemsOf, progress, phaseStatus } from '../data/index.js'

// Một trang cho Noel, Tết, Quỹ bảo trì. Dữ liệu trong src/data.
// openId: mở sẵn một hạng mục (link /<slug>/<id>, cũng là link cũ của trang chi tiết)
const props = defineProps({ e: Object, openId: String })

const t = computed(() => totals(props.e))
const items = computed(() => itemsOf(props.e))
const all = computed(() => progress(items.value))
const max = computed(() => Math.max(...[...props.e.thu, ...props.e.chi].map(x => Math.abs(x[1]))))
const chiLabel = computed(() => (props.e.est ? 'Chi dự kiến' : 'Chi'))

// Giai đoạn kèm tiến độ, trạng thái và thu chi cộng từ các hạng mục
const phases = computed(() => props.e.gd.map(g => {
  if (g.note) return g
  const hm = g.hm.map(h => ({ ...h, m: moneyOf(props.e, h.id) }))
  return {
    ...g, hm,
    p: progress(g.hm), tt: phaseStatus(g.hm),
    ti: hm.reduce((a, h) => a + h.m.ti, 0), to: hm.reduce((a, h) => a + h.m.to, 0),
  }
}))
const groups = computed(() => phases.value.filter(g => !g.note))
const sumAll = computed(() => groups.value.reduce((a, g) => ({ ti: a.ti + g.ti, to: a.to + g.to }), { ti: 0, to: 0 }))

// Hạng mục đang mở rộng
const open = reactive(new Set())
const toggle = id => (open.has(id) ? open.delete(id) : open.add(id))
const money = (rows, v) => (rows.length ? vnd(v) : '—')
const secs = computed(() => [['tong-quan', 'Tổng quan'], ['chi-tiet', 'Hạng mục'], ['thu-chi', 'Thu chi'], ...(props.e.anh ? [['khoanh-khac', 'Ảnh']] : [])])

watch(() => props.openId, async id => {
  if (!id) return
  open.add(id)
  await nextTick()
  const el = document.getElementById('hm-' + id)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - stickOffset() })
}, { immediate: true })
</script>

<template>
  <div :style="{ '--ac': e.accent }">
    <header class="band" style="padding-bottom:0">
      <div class="wrap">
        <h1>{{ e.title }}</h1>
        <p class="sub">{{ e.sub }}</p>
        <div class="st">
          <div><span>Thu</span><b class="t">{{ vnd(t.ti) }}</b></div>
          <div><span>{{ e.est ? 'Chi thực tế' : 'Chi' }}</span><b>{{ vnd(t.ac) }}</b></div>
          <div class="q"><span>Quỹ còn lại</span><b>{{ vnd(t.q) }}</b></div>
        </div>
        <div class="pg" :aria-label="`Tiến độ: ${all.xong} trên ${all.n} hạng mục hoàn thành`">
          <span>Tiến độ</span><i><b :style="{ width: all.pct * 100 + '%' }"></b></i><span><b>{{ all.xong }}</b>/{{ all.n }} hạng mục hoàn thành</span>
        </div>
      </div>
    </header>
    <SectionNav :key="e.slug" :secs="secs" />

    <section class="band" style="padding-top:0">
      <div class="wrap">
        <div id="tong-quan" class="sec">
          <h3><em>Phần 1</em>Kế hoạch tổng quan</h3>
          <div class="ov">
            <div class="card">
              <dl class="kv"><template v-for="x in e.ov" :key="x[0]"><dt>{{ x[0] }}</dt><dd>{{ x[1] }}</dd></template></dl>
            </div>
            <ol class="ph">
              <li v-for="g in phases" :key="g.moc + g.ten" :class="{ k: g.k, note: g.note }">
                <span v-if="g.note" class="pr"><b>{{ g.moc }}</b><span>{{ g.ten }}</span></span>
                <RouterLink v-else :to="{ hash: '#gd-' + g.id }" class="pr">
                  <b>{{ g.moc }}</b>
                  <span>{{ g.ten }}<small>{{ g.p.xong }}/{{ g.p.n }} hạng mục hoàn thành</small></span>
                  <StatusTag :tt="g.tt" />
                </RouterLink>
              </li>
            </ol>
          </div>
        </div>

        <div id="chi-tiet" class="sec">
          <h3><em>Phần 2</em>{{ e.wkTitle }}</h3>
          <div class="cols" aria-hidden="true"><span>Hạng mục</span><span>{{ e.cot.pt }}</span><span class="num">Thu</span><span class="num">{{ chiLabel }}</span><span>Trạng thái</span><span></span></div>

          <section v-for="(g, gi) in groups" :id="'gd-' + g.id" :key="g.id" class="grp">
            <header class="gh">
              <span class="gn">{{ gi + 1 }}</span>
              <div><b>{{ g.ten }}</b><small>{{ g.moc }}</small></div>
              <span class="gp"><i><b :style="{ width: g.p.pct * 100 + '%' }"></b></i>{{ g.p.xong }}/{{ g.p.n }}</span>
            </header>

            <div v-for="h in g.hm" :id="'hm-' + h.id" :key="h.id" class="it" :class="{ open: open.has(h.id) }">
              <button type="button" class="row" :aria-expanded="open.has(h.id)" :aria-controls="'hb-' + h.id" @click="toggle(h.id)">
                <span class="nm">{{ h.ten }}<small>{{ h.tg }}</small></span>
                <span class="pt">{{ h.pt }}</span>
                <span class="num" :class="{ inc: h.m.ti, dim: !h.m.thu.length }"><em>Thu</em>{{ money(h.m.thu, h.m.ti) }}</span>
                <span class="num" :class="{ neg: h.m.to < 0, dim: !h.m.chi.length }"><em>{{ chiLabel }}</em>{{ money(h.m.chi, h.m.to) }}</span>
                <span class="tt"><StatusTag :tt="h.tt" /></span>
                <span class="chev" aria-hidden="true">▾</span>
              </button>
              <div v-if="open.has(h.id)" :id="'hb-' + h.id" class="body">
                <dl class="kv">
                  <dt class="m-only">{{ e.cot.pt }}</dt><dd class="m-only">{{ h.pt }}</dd>
                  <dt>{{ e.cot.tb }}</dt><dd>{{ h.tb }}</dd>
                  <template v-if="h.gc"><dt>Ghi chú</dt><dd>{{ h.gc }}</dd></template>
                </dl>
                <div v-if="h.m.thu.length || h.m.chi.length" class="mini">
                  <div v-for="x in h.m.thu" :key="'t' + x[0]" class="mr"><span>{{ x[0] }}<small v-if="x[2]">{{ x[2] }}</small></span><b class="inc">{{ vnd(x[1]) }}</b></div>
                  <div v-for="x in h.m.chi" :key="'c' + x[0]" class="mr"><span>{{ x[0] }}<small v-if="x[2]">{{ x[2] }}</small></span><b :class="{ neg: x[1] < 0 }">{{ vnd(x[1]) }}</b></div>
                </div>
              </div>
            </div>
          </section>

          <div class="sum">
            <span>Cộng theo hạng mục</span>
            <span class="num inc"><em>Thu</em>{{ vnd(sumAll.ti) }}</span>
            <span class="num"><em>{{ chiLabel }}</em>{{ vnd(sumAll.to) }}</span>
          </div>
          <p v-if="sumAll.ti !== t.ti || sumAll.to !== t.to" class="note">Khoản chưa gắn với hạng mục nào (số dư, dự phòng…) chỉ có ở Phần 3.</p>
        </div>

        <div id="thu-chi" class="sec">
          <h3><em>Phần 3</em>Thu &amp; chi</h3>
          <div class="tc">
            <div class="card in"><h4>Thu <span>{{ vnd(t.ti) }}</span></h4><MoneyRow v-for="x in e.thu" :key="x[0]" :x="x" :max="max" color="var(--grn)" /></div>
            <div class="card out"><h4>{{ chiLabel }} <span>{{ vnd(t.to) }}</span></h4><MoneyRow v-for="x in e.chi" :key="x[0]" :x="x" :max="max" color="var(--ac)" /></div>
          </div>
          <p v-if="e.nt" class="note">{{ e.nt }}</p>
        </div>

        <div v-if="e.anh" id="khoanh-khac" class="sec">
          <h3><em>Phần 4</em>Khoảnh khắc</h3>
          <MomentGallery :anh="e.anh" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Tiến độ chung ở đầu trang */
.pg{display:flex;align-items:center;gap:12px;margin-top:14px;font-size:14px;color:var(--ink2)}
.pg>i,.gp>i{flex:1;max-width:320px;height:6px;border-radius:3px;background:var(--bg2);overflow:hidden}
.gp>i{background:var(--bg3)}
.pg>i>b,.gp>i>b{display:block;height:100%;background:var(--grn);border-radius:3px}
.pg span b{color:var(--ink)}

/* Phần 1: danh sách giai đoạn */
.ph{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.pr{display:grid;grid-template-columns:9em minmax(0,1fr) auto;gap:10px;align-items:center;background:var(--bg2);border-radius:10px;padding:9px 12px;border-left:3px solid var(--line);text-decoration:none}
.k .pr{border-left-color:var(--ac)}
.pr>b{color:var(--ac);font-weight:600}
.pr small{display:block;color:var(--ink2);font-size:13px}
a.pr:hover{background:#1c4433}
.note .pr{background:transparent;border:1px dashed var(--line);grid-template-columns:9em minmax(0,1fr)}
.note .pr>b{color:var(--pink)}
@media(max-width:480px){.pr,.note .pr{grid-template-columns:minmax(0,1fr) auto}.pr>b{grid-column:1/-1}}

/* Phần 2: hạng mục theo giai đoạn */
.cols,.row,.sum{display:grid;grid-template-columns:minmax(0,2.2fr) minmax(0,1.5fr) 8.5em 9.5em 9.5em 1.2em;gap:12px;align-items:center}
.cols{font-size:13px;color:var(--ink2);padding:0 12px 6px}
.num{text-align:end;font-variant-numeric:tabular-nums;white-space:nowrap}
.num em{display:none}
.grp{background:var(--bg2);border-radius:14px;margin-bottom:12px;overflow:hidden;scroll-margin-top:var(--stick)}
.gh{display:flex;align-items:center;gap:12px;padding:12px;border-bottom:1px solid var(--line);background:#1a3f2f}
.gn{flex:none;width:26px;height:26px;border-radius:50%;background:var(--ac);color:var(--dk);display:grid;place-items:center;font-weight:700;font-size:14px}
.gh>div{flex:1;min-width:0}
.gh b{font-family:"Playfair Display",serif;font-size:20px}
.gh small{color:var(--ink2);margin-left:10px;font-size:14px}
.gp{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink2);flex:0 1 180px}
.it{border-bottom:1px solid var(--line);scroll-margin-top:var(--stick)}
.it:last-child{border-bottom:0}
.row{all:unset;display:grid;grid-template-columns:minmax(0,2.2fr) minmax(0,1.5fr) 8.5em 9.5em 9.5em 1.2em;gap:12px;align-items:center;box-sizing:border-box;width:100%;cursor:pointer;padding:10px 12px;font-size:15px}
.row:hover{background:#1c4433}
.row:focus-visible{outline:3px solid var(--gold);outline-offset:-3px}
.nm{font-weight:600}
.nm small{display:block;font-weight:400;color:var(--ink2);font-size:13px}
.pt{color:var(--ink2);font-size:14px}
.row .num{font-weight:600}
.inc{color:var(--grn)}
.neg{color:var(--red)}
.dim{color:var(--ink2);font-weight:400!important}
.chev{color:var(--ink2);transition:transform .15s;text-align:center}
.open .chev{transform:rotate(180deg)}
.open .row{background:#1c4433}
.body{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:12px 24px;padding:4px 12px 14px;background:#1c4433;font-size:15px}
.body .kv{grid-template-columns:7.5em minmax(0,1fr);align-content:start}
.m-only{display:none}
.mini{background:var(--bg3);border-radius:10px;padding:6px 12px;align-self:start}
.mr{display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1px solid var(--line);font-size:14px}
.mr:last-child{border-bottom:0}
.mr small{display:block;color:var(--ink2);font-size:12px}
.mr b{font-variant-numeric:tabular-nums;white-space:nowrap}
.sum{padding:12px;font-weight:600;border-top:2px solid var(--line);margin-top:4px}
.sum>span:first-child{grid-column:1/3}

@media(max-width:760px){
  .cols{display:none}
  .row{grid-template-columns:minmax(0,1fr) auto 1.2em;gap:4px 10px}
  .nm{grid-column:1;grid-row:1}
  .tt{grid-column:2;grid-row:1}
  .chev{grid-column:3;grid-row:1}
  .pt{display:none}
  .row .num{grid-column:1/-1;display:flex;justify-content:space-between;font-size:14px}
  .row .num.dim{display:none}
  .num em{display:inline;font-style:normal;color:var(--ink2);font-weight:400}
  .body{grid-template-columns:minmax(0,1fr)}
  .m-only{display:block}
  .gp{flex:none}
  .gp>i{display:none}
  .gh b{font-size:18px}
  .gh small{display:block;margin-left:0}
  .sum{grid-template-columns:minmax(0,1fr)}
  .sum>span:first-child{grid-column:auto}
  .sum .num{display:flex;justify-content:space-between}
}
</style>
