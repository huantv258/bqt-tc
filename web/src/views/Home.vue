<script setup>
import { PAGES, vnd, totals } from '../data/index.js'
const cards = PAGES.map(p => ({ p, t: totals(p) }))
</script>

<template>
  <header class="band">
    <div class="wrap">
      <h1>Ban Quản trị tòa TC3</h1>
      <p class="sub">Kế hoạch hoạt động, thu chi và quỹ bảo trì của cư dân</p>
    </div>
  </header>
  <section class="band" style="padding-top:0">
    <div class="wrap grid">
      <RouterLink to="/nam-2027" class="hc wide">
        <h2>Kế hoạch năm 2027</h2>
        <p>Từ Noel 2026 đến hết 2027: các dịp lễ, ngày nghỉ và thu chi từng sự kiện</p>
      </RouterLink>
      <RouterLink v-for="c in cards" :key="c.p.slug" :to="'/' + c.p.slug" class="hc" :style="{ '--ac': c.p.accent }">
        <h2>{{ c.p.nav }}</h2>
        <p>{{ c.p.sub }}</p>
        <dl>
          <dt>Thu</dt><dd class="t">{{ vnd(c.t.ti) }}</dd>
          <dt>{{ c.p.est ? 'Chi thực tế' : 'Chi' }}</dt><dd>{{ vnd(c.t.ac) }}</dd>
          <dt>Quỹ còn lại</dt><dd class="q">{{ vnd(c.t.q) }}</dd>
        </dl>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
@media(max-width:860px){.grid{grid-template-columns:minmax(0,1fr)}}
.hc{display:block;text-decoration:none;background:var(--bg2);border-radius:14px;padding:18px 20px;border-top:4px solid var(--ac);transition:transform .15s}
.hc:hover{transform:translateY(-2px)}
.wide{grid-column:1/-1;--ac:var(--grn)}
.hc h2{font-size:26px;color:var(--ac)}
.hc p{color:var(--ink2);margin:6px 0 12px;font-size:15px}
dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0;font-size:15px}
dt{color:var(--ink2)}dd{margin:0;text-align:end;font-weight:600;font-variant-numeric:tabular-nums}
dd.t{color:var(--grn)}dd.q{color:var(--ac)}
</style>
