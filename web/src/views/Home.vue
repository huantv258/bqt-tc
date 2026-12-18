<script setup>
import { MENU, vnd, totals, progress, itemsOf } from '../data/index.js'

// Trang chủ chia đúng 2 phần như menu, mỗi trang một thẻ (bỏ các mục chỉ trỏ tới một phần trong trang).
// Thẻ có trang dữ liệu thì hiện thu chi và tiến độ hạng mục.
const groups = MENU.map(g => ({
  ...g,
  items: g.items.filter(i => !i.to.includes('#') && i.to.split('/').length === 2)
    .map(i => ({ ...i, t: i.page ? totals(i.page) : null, p: i.page ? progress(itemsOf(i.page)) : null })),
}))
</script>

<template>
  <header class="band">
    <div class="wrap">
      <h1>Ban Quản trị tòa TC3</h1>
      <p class="sub">Tài chính, bảo trì và kế hoạch sự kiện của cư dân</p>
    </div>
  </header>
  <section v-for="g in groups" :key="g.key" class="band grp" :style="{ '--ac': g.accent }">
    <div class="wrap">
      <div class="gh"><h2>{{ g.label }}</h2><span>{{ g.desc }}</span></div>
      <div class="grid">
        <RouterLink v-for="i in g.items" :key="i.to" :to="i.to" class="hc">
          <h3>{{ i.label }}</h3>
          <p>{{ i.hint }}</p>
          <dl v-if="i.t">
            <dt>Thu</dt><dd class="t">{{ vnd(i.t.ti) }}</dd>
            <dt>{{ i.page.est ? 'Chi thực tế' : 'Chi' }}</dt><dd>{{ vnd(i.t.ac) }}</dd>
            <dt>Quỹ còn lại</dt><dd class="q">{{ vnd(i.t.q) }}</dd>
          </dl>
          <div v-if="i.p" class="pg"><i><b :style="{ width: i.p.pct * 100 + '%' }"></b></i><span>{{ i.p.xong }}/{{ i.p.n }} hạng mục xong</span></div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grp{padding-top:0}
.gh{display:flex;align-items:baseline;gap:6px 14px;flex-wrap:wrap;border-bottom:3px solid var(--ac);padding-bottom:10px;margin-bottom:16px}
.gh h2{font-size:clamp(26px,3.6vw,36px)}
.gh span{color:var(--ink2)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}
@media(max-width:860px){.grid{grid-template-columns:minmax(0,1fr)}}
.hc{display:block;text-decoration:none;background:var(--bg2);border-radius:14px;padding:18px 20px;border-top:4px solid var(--ac);transition:transform .15s}
.hc:hover{transform:translateY(-2px)}
.hc h3{font-size:22px;color:var(--ac)}
.hc p{color:var(--ink2);margin:6px 0 12px;font-size:15px}
dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0;font-size:15px}
dt{color:var(--ink2)}dd{margin:0;text-align:end;font-weight:600;font-variant-numeric:tabular-nums}
dd.t{color:var(--grn)}dd.q{color:var(--ac)}
.pg{display:flex;align-items:center;gap:10px;margin-top:12px;font-size:13px;color:var(--ink2)}
.pg i{flex:1;height:5px;border-radius:3px;background:var(--bg3);overflow:hidden}
.pg b{display:block;height:100%;background:var(--grn)}
</style>
