<script setup>
import { vnd, totals, noel, tet } from '../data/index.js'

// Kế hoạch năm — chuyển từ "Kế hoạch năm 2027 TC3.html".
// Sự kiện có trang riêng (Noel, Tết) lấy thu chi thẳng từ trang đó, nên chỉ cần sửa một chỗ.
const sh = n => (n ? vnd(n) : '—')
const monthName = m => 'Tháng ' + m.slice(1)

// Mỗi tháng: m, y (năm nếu khác 2027),
//   h: [thời gian, ngày nghỉ, ngày đặt chấm trên dải năm]
//   a: [thời gian, sự kiện, trang dữ liệu (hoặc null), ngày đặt chấm trên dải năm]
const M = [
  { m: 'T12', y: '2026', a: [['15/12 – 01/2027', 'Noel 2026', noel, '24/12/2026']] },
  { m: 'T1', h: [['1 – 3/1', 'Tết Dương lịch, 3 ngày', '1/1/2027']], a: [] },
  { m: 'T2', h: [['4 – 10/2', 'Tết Nguyên đán, 7 ngày', '6/2/2027']], a: [['15/1 – 14/2', 'Tết Nguyên đán', tet, '31/1/2027']] },
  { m: 'T3', a: [['7/3', 'Hội nghị cư dân', null, '7/3/2027'], ['8/3', 'Tặng hoa chị em cư dân', null, '8/3/2027']] },
  { m: 'T4', h: [['16 – 18/4', 'Giỗ Tổ Hùng Vương, 3 ngày', '16/4/2027'], ['30/4 – 3/5', 'Giải phóng miền Nam & Quốc tế Lao động, 4 ngày', '30/4/2027']], a: [] },
  { m: 'T5', a: [['30/5', 'Ngày hội thiếu nhi', null, '30/5/2027']] },
  { m: 'T6', a: [['Đầu hè', 'Sinh hoạt hè', null, '15/6/2027']] },
  { m: 'T7', h: [['27/7', 'Ngày Tổ quốc tri ân, 1 ngày', '27/7/2027']], a: [['Giữa năm', 'Công khai thu chi 6 tháng', null, '5/7/2027']] },
  { m: 'T9', h: [['2 – 5/9', 'Quốc khánh, 4 ngày', '2/9/2027']], a: [['8/2027 – 11/9', 'Trung thu', null, '11/9/2027']] },
  { m: 'T10', a: [['20/10', 'Tặng hoa chị em, ngày Phụ nữ Việt Nam', null, '20/10/2027']] },
  { m: 'T11', h: [['24/11', 'Ngày Văn hóa Việt Nam, 1 ngày', '24/11/2027']], a: [['21/11', 'Ngày hội văn hóa cư dân', null, '21/11/2027']] },
  { m: 'T12', a: [['12/2027', 'Noel 2027', null, '24/12/2027'], ['26/12', 'Tổng kết năm', null, '26/12/2027']] },
]
const monId = x => 'm-' + (x.y || '2027') + '-' + x.m.slice(1)

// Dải cả năm: 1/12/2026 → 31/12/2027 trên một đường kẻ; chấm đặc là sự kiện, chấm rỗng là ngày nghỉ
const T0 = Date.UTC(2026, 11, 1), T1 = Date.UTC(2028, 0, 1)
const pct = s => { const [d, m, y] = s.split('/').map(Number); return ((Date.UTC(y, m - 1, d) - T0) / (T1 - T0) * 100).toFixed(2) + '%' }
const dots = M.flatMap(x => [
  ...(x.h || []).map(h => ({ hol: 1, at: pct(h[2]), name: h[0] + ' · ' + h[1], to: monId(x) })),
  ...x.a.map(a => ({ hol: 0, at: pct(a[3]), name: a[0] + ' · ' + a[1], to: monId(x) })),
])
const ticks = Array.from({ length: 13 }, (_, i) => {
  const y = i ? 2027 : 2026, m = i ? i : 12
  return { at: ((Date.UTC(y, m - 1, 1) - T0) / (T1 - T0) * 100).toFixed(2) + '%', label: 'T' + m + (i ? '' : '/26') }
})

// Thu chi từng sự kiện có trang: thu, chi thực tế, còn lại, số hóa đơn
const money = p => { const t = totals(p); return { ...t, hd: (p.hd || []).length, est: p.est, link: '/' + p.slug } }
const ev = M.flatMap(x => x.a.filter(a => a[2]).map(a => ({ m: x.m + (x.y ? '/' + x.y : ''), name: a[1], ...money(a[2]) })))
// Tổng cả năm: thu mới (bỏ phần dư chuyển từ dịp trước để không cộng hai lần) và chi thực tế
const ti = ev.reduce((s, a) => s + a.ti - a.carry, 0), to = ev.reduce((s, a) => s + a.ac, 0)
</script>

<template>
  <header class="band">
    <div class="wrap">
      <h1 class="yh">Từ Noel 2026 đến hết 2027 của cư dân TC3</h1>
      <div class="sum">
        <div><small>Thu cả năm</small><b>{{ vnd(ti) }}</b></div>
        <div><small>Chi cả năm</small><b>{{ vnd(to) }}</b></div>
        <div class="q"><small>Còn lại</small><b>{{ vnd(ti - to) }}</b></div>
      </div>
      <p class="note">Thu cả năm không tính lại tiền dư chuyển từ dịp trước sang dịp sau.</p>
      <div class="ytl" aria-label="Dòng thời gian từ tháng 12/2026 đến tháng 12/2027">
        <i class="ln" aria-hidden="true"></i>
        <span v-for="t in ticks" :key="t.label" class="tk" :style="{ left: t.at }" aria-hidden="true"></span>
        <RouterLink v-for="d in dots" :key="d.name" :to="{ hash: '#' + d.to }" class="dot" :class="{ hol: d.hol }" :style="{ left: d.at }" :title="d.name" :aria-label="d.name"></RouterLink>
      </div>
      <div class="ms"><span v-for="t in ticks" :key="t.label" :style="{ left: t.at }">{{ t.label }}</span></div>
      <div class="lg"><span><i class="e"></i>Sự kiện</span><span><i class="h"></i>Ngày nghỉ lễ</span></div>
    </div>
  </header>

  <section class="band" style="padding-top:8px">
    <div class="wrap">
      <h2 class="h2">Từng tháng</h2>
      <div class="months">
      <section v-for="(x, i) in M" :id="monId(x)" :key="i" class="mon">
        <h3 class="mh">{{ monthName(x.m) }}<small v-if="x.y"> · {{ x.y }}</small></h3>
        <!-- Dòng thời gian: đường kẻ dọc, mỗi mục một chấm; chấm rỗng là ngày nghỉ, chấm đặc là sự kiện -->
        <ul class="ev">
          <li v-for="h in x.h || []" :key="h[0]" class="hol"><span class="d">{{ h[0] }}</span> {{ h[1] }}</li>
          <li v-for="a in x.a" :key="a[1]" class="act">
            <div class="an">
              <span><span class="d">{{ a[0] }}</span> <b>{{ a[1] }}</b></span>
              <RouterLink v-if="a[2]" :to="'/' + a[2].slug" class="more">Xem chi tiết ›</RouterLink>
            </div>
            <dl v-if="a[2]" class="mo">
              <dt>Thu</dt><dd>{{ sh(totals(a[2]).ti) }}</dd>
              <dt>{{ a[2].est ? 'Chi thực tế' : 'Chi' }}</dt><dd>{{ sh(totals(a[2]).ac) }}</dd>
              <dt>Còn lại</dt><dd>{{ vnd(totals(a[2]).q) }}</dd>
            </dl>
          </li>
          <li v-if="!x.a.length && !(x.h || []).length" class="hol">Chưa có sự kiện</li>
        </ul>
      </section>
      </div>
    </div>
  </section>
</template>

<style scoped>
.yh{font-size:clamp(28px,4.4vw,42px);margin-bottom:16px}
.sum{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.sum div{background:var(--bg2);border:1px solid var(--line);border-radius:12px;padding:10px 14px}
.sum small{display:block;color:var(--ink2);font-size:13px}
.sum b{font-size:clamp(18px,2.6vw,26px);font-variant-numeric:tabular-nums}
.ytl{position:relative;height:30px;margin:22px 8px 0}
.ln{position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:var(--line)}
.tk{position:absolute;top:50%;width:1px;height:10px;margin-top:-5px;background:var(--ink2);opacity:.5}
.dot{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--ink);box-sizing:border-box}
.dot.hol{background:var(--bg);border:2px solid var(--ink2)}
.dot:hover,.dot:focus-visible{transform:scale(1.4)}
.ms{position:relative;height:18px;margin:2px 8px 0;font-size:12px;color:var(--ink2)}
.ms span{position:absolute;white-space:nowrap}
.lg{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:12px;font-size:14px;color:var(--ink2)}
.lg i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;box-sizing:border-box}
.lg i.e{background:var(--ink)}
.lg i.h{border:2px solid var(--ink2)}
.mon{scroll-margin-top:var(--stick);break-inside:avoid}
/* Máy tính: các tháng chia 2 cột */
@media(min-width:1000px){.months{columns:2;column-gap:40px}.mon{display:inline-block;width:100%}}
.h2{font-size:clamp(22px,3vw,30px);margin-bottom:12px}

/* Từng tháng: tháng làm tiêu đề; mục bên dưới là dòng thời gian có chấm */
.mon{padding:10px 0 6px}
.mh{font-size:17px;padding:6px 0;border-bottom:1px solid var(--line)}
.mh small{font-weight:400;color:var(--ink2);font-size:14px}
.ev{list-style:none;margin:10px 0 4px;padding:0 0 0 22px;position:relative}
.ev::before{content:"";position:absolute;left:6px;top:8px;bottom:8px;width:2px;background:var(--line)}
.ev li{position:relative;padding:4px 0 10px}
.ev li::before{content:"";position:absolute;left:-21px;top:9px;width:10px;height:10px;border-radius:50%;box-sizing:border-box}
.act::before{background:var(--ink)}
.hol::before{background:var(--bg);border:2px solid var(--ink2)}
.hol{font-size:14px;color:var(--ink2)}
.d{color:var(--ink2);font-size:14px;margin-right:4px}
.an{display:flex;justify-content:space-between;align-items:baseline;gap:4px 12px}
.an b{font-weight:600}
.more{flex:none;font-size:14px;color:var(--ink2);text-decoration:none;white-space:nowrap}
.more:hover{color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.mo{display:grid;grid-template-columns:repeat(3,minmax(0,max-content));justify-content:start;gap:2px 24px;margin:6px 0 0;font-variant-numeric:tabular-nums}
.mo dt{grid-row:1;color:var(--ink2);font-size:13px}
.mo dd{grid-row:2;margin:0;font-weight:600;white-space:nowrap}
@media(max-width:760px){
  .sum{grid-template-columns:1fr 1fr}
  .sum .q{grid-column:1/-1;display:flex;justify-content:space-between;align-items:baseline}
  .sum b{font-size:clamp(16px,4.8vw,20px)}
  .ms{font-size:10px}
  .ms span:nth-child(even){display:none}
  .ev li{font-size:15px}
  .mo{grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 10px;justify-content:stretch}
  .mo dd{font-size:13px}
}
</style>
