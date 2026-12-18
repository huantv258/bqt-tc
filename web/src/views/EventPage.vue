<script setup>
import { computed } from 'vue'
import MoneyRow from '../components/MoneyRow.vue'
import { vnd, totals } from '../data/index.js'

// Dùng chung cho Noel, Tết, Quỹ bảo trì: dữ liệu nằm trong src/data
const props = defineProps({ e: Object })
const t = computed(() => totals(props.e))
const max = computed(() => Math.max(...[...props.e.thu, ...props.e.chi].map(x => Math.abs(x[1]))))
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
              <i v-for="x in e.tl" :key="x[0] + x[1]" :class="{ k: x[2] }"><b>{{ x[0] }}</b><span>{{ x[1] }}</span></i>
            </div>
          </div>
        </div>

        <div id="chi-tiet" class="sec">
          <h3><em>Phần 2</em>{{ e.wkTitle }}</h3>
          <table class="stack">
            <thead><tr><th v-for="c in e.wkCols" :key="c">{{ c }}</th></tr></thead>
            <tbody>
              <tr v-for="r in e.wk" :key="r[0]">
                <td v-for="(c, i) in r" :key="i" :data-l="e.wkCols[i]" :class="{ eq: i === r.length - 1 }">{{ c }}</td>
              </tr>
            </tbody>
          </table>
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
      </div>
    </section>
  </div>
</template>
