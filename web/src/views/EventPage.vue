<script setup>
import { computed } from 'vue'
import MoneyRow from '../components/MoneyRow.vue'
import StatusTag from '../components/StatusTag.vue'
import MomentGallery from '../components/MomentGallery.vue'
import { vnd, totals, STATUS, moneyOf } from '../data/index.js'

// Dùng chung cho Noel, Tết, Quỹ bảo trì: dữ liệu nằm trong src/data
const props = defineProps({ e: Object })
const t = computed(() => totals(props.e))
const max = computed(() => Math.max(...[...props.e.thu, ...props.e.chi].map(x => Math.abs(x[1]))))
const byId = computed(() => Object.fromEntries(props.e.hm.map(h => [h.id, h])))
const link = id => `/${props.e.slug}/${id}`
// Thu chi theo từng hạng mục; "—" khi hạng mục chưa có khoản nào gắn vào
const money = computed(() => Object.fromEntries(props.e.hm.map(h => [h.id, moneyOf(props.e, h.id)])))
const cell = (rows, v) => (rows.length ? vnd(v) : '—')
const sumAll = computed(() => Object.values(money.value).reduce((a, m) => ({ ti: a.ti + m.ti, to: a.to + m.to }), { ti: 0, to: 0 }))
const chiLabel = computed(() => (props.e.est ? 'Chi dự kiến' : 'Chi'))
// Đếm số hạng mục theo trạng thái, theo thứ tự trong STATUS
const counts = computed(() => Object.keys(STATUS)
  .map(k => ({ k, n: props.e.hm.filter(h => h.tt === k).length }))
  .filter(x => x.n))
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
      </div>
    </header>

    <section class="band" style="padding-top:8px">
      <div class="wrap">
        <div id="tong-quan" class="sec">
          <h3><em>Phần 1</em>Kế hoạch tổng quan</h3>
          <div class="ov">
            <div class="card">
              <dl class="kv"><template v-for="x in e.ov" :key="x[0]"><dt>{{ x[0] }}</dt><dd>{{ x[1] }}</dd></template></dl>
            </div>
            <div class="tl">
              <template v-for="x in e.tl" :key="x.moc + (x.hm || x.ten)">
                <RouterLink v-if="x.hm" :to="link(x.hm)" class="ti" :class="{ k: x.k }">
                  <b>{{ x.moc }}</b><span>{{ byId[x.hm].ten }}</span><StatusTag :tt="byId[x.hm].tt" />
                </RouterLink>
                <div v-else class="ti" :class="{ k: x.k }"><b>{{ x.moc }}</b><span>{{ x.ten }}</span></div>
              </template>
            </div>
          </div>
        </div>

        <div id="chi-tiet" class="sec">
          <h3><em>Phần 2</em>{{ e.wkTitle }}</h3>
          <p class="cnt">{{ e.hm.length }} hạng mục<template v-for="c in counts" :key="c.k"> · <StatusTag :tt="c.k" /> {{ c.n }}</template></p>
          <table class="stack">
            <thead><tr><th v-for="c in e.wkCols" :key="c">{{ c }}</th><th class="num">Thu</th><th class="num">{{ chiLabel }}</th><th>Trạng thái</th></tr></thead>
            <tbody>
              <tr v-for="h in e.hm" :key="h.id">
                <td :data-l="e.wkCols[0]"><RouterLink :to="link(h.id)" class="hl">{{ h.ten }}</RouterLink></td>
                <td :data-l="e.wkCols[1]">{{ h.tg }}</td>
                <td :data-l="e.wkCols[2]">{{ h.pt }}</td>
                <td :data-l="e.wkCols[3]" class="eq">{{ h.tb }}</td>
                <td data-l="Thu" class="num" :class="{ inc: money[h.id].ti, dim: !money[h.id].thu.length }">{{ cell(money[h.id].thu, money[h.id].ti) }}</td>
                <td :data-l="chiLabel" class="num" :class="{ neg: money[h.id].to < 0, dim: !money[h.id].chi.length }">{{ cell(money[h.id].chi, money[h.id].to) }}</td>
                <td data-l="Trạng thái"><StatusTag :tt="h.tt" /></td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td :colspan="e.wkCols.length" data-l="">Cộng theo hạng mục</td>
                <td data-l="Thu" class="num inc">{{ vnd(sumAll.ti) }}</td>
                <td :data-l="chiLabel" class="num">{{ vnd(sumAll.to) }}</td>
                <td class="ft"></td>
              </tr>
            </tfoot>
          </table>
          <p v-if="sumAll.ti !== t.ti || sumAll.to !== t.to" class="note">Các khoản chưa gắn với hạng mục nào (như dự phòng, số dư quỹ) chỉ có trong Phần 3, nên tổng ở đây có thể nhỏ hơn.</p>
        </div>

        <div id="thu-chi" class="sec">
          <h3><em>Phần 3</em>Thu &amp; chi</h3>
          <div class="tc">
            <div class="card in"><h4>Thu <span>{{ vnd(t.ti) }}</span></h4><MoneyRow v-for="x in e.thu" :key="x[0]" :x="x" :max="max" color="var(--grn)" /></div>
            <div class="card out"><h4>{{ e.est ? 'Chi dự kiến' : 'Chi' }} <span>{{ vnd(t.to) }}</span></h4><MoneyRow v-for="x in e.chi" :key="x[0]" :x="x" :max="max" color="var(--ac)" /></div>
          </div>
          <div class="bal"><span>Quỹ còn lại</span><b>{{ vnd(t.q) }}</b></div>
          <p v-if="e.nt" class="note">{{ e.nt }}</p>
        </div>

        <!-- Chỉ trang sự kiện có khóa anh (kể cả mảng rỗng) mới có phần này -->
        <div v-if="e.anh" id="khoanh-khac" class="sec">
          <h3><em>Phần 4</em>Khoảnh khắc</h3>
          <MomentGallery :anh="e.anh" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ti{display:grid;grid-template-columns:9.5em minmax(0,1fr) auto;gap:10px;align-items:center;background:var(--bg2);border-radius:10px;padding:9px 12px;border-left:3px solid var(--line);text-decoration:none}
.ti.k{border-left-color:var(--ac)}
.ti b{color:var(--ac);font-weight:600}
a.ti:hover{background:#1c4433}
a.ti:hover span{text-decoration:underline;text-underline-offset:3px}
@media(max-width:480px){.ti{grid-template-columns:minmax(0,1fr) auto}.ti b{grid-column:1/-1}}
.cnt{margin:-4px 0 6px;color:var(--ink2);font-size:14px;display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center}
.hl{color:var(--ink);text-underline-offset:3px;text-decoration-color:var(--ac)}
.hl:hover{color:var(--ac)}
.num{text-align:end;white-space:nowrap;font-variant-numeric:tabular-nums}
td.num{font-weight:600}
td.inc{color:var(--grn)}
#chi-tiet td:first-child{min-width:9.5em}
td.neg{color:var(--red)}
td.dim{color:var(--ink2);font-weight:400}
tfoot td{font-weight:600;border-bottom:0;border-top:2px solid var(--line)}
@media(max-width:640px){
  .num{text-align:start}
  tfoot tr{border-bottom:0}
  tfoot td[colspan]{padding-inline-start:0}
  tfoot td[colspan]::before,tfoot td.ft{display:none}
}
</style>
