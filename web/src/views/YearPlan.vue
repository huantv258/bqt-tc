<script setup>
import { vnd, totals, noel, tet } from '../data/index.js'

// Kế hoạch năm — chuyển từ "Kế hoạch năm 2027 TC3.html".
// Sự kiện có trang riêng (Noel, Tết) lấy thu chi thẳng từ trang đó, nên chỉ cần sửa một chỗ.
const sh = n => (n ? vnd(n) : '—')
const monthName = m => 'Tháng ' + m.slice(1)
const doy = s => { const [d, m] = s.split('/').map(Number); return (Date.UTC(2027, m - 1, d) - Date.UTC(2027, 0, 1)) / 864e5 }

// Kỳ nghỉ lễ 2027: [từ, đến, 't' = Tết]
const H = [['1/1', '3/1'], ['4/2', '10/2', 't'], ['16/4', '18/4'], ['30/4', '3/5'], ['27/7', '27/7'], ['2/9', '5/9']]
const bars = H.map(h => { const a = doy(h[0]), b = doy(h[1]) + 1; return { t: h[2], left: (a / 365 * 100).toFixed(2) + '%', width: ((b - a) / 365 * 100).toFixed(2) + '%' } })

// Mỗi tháng: m, y (năm nếu khác 2027), h: [ngày nghỉ], a: [thời gian, sự kiện, trang dữ liệu nếu có]
const M = [
  { m: 'T12', y: '2026', a: [['15/12 – 01/2027', 'Noel 2026', noel]] },
  { m: 'T1', h: [['1 – 3/1', 'Tết Dương lịch, 3 ngày']], a: [] },
  { m: 'T2', h: [['4 – 10/2', 'Tết Nguyên đán, 7 ngày']], a: [['15/1 – 14/2', 'Tết Nguyên đán', tet]] },
  { m: 'T3', a: [['7/3', 'Hội nghị cư dân'], ['8/3', 'Tặng hoa chị em cư dân']] },
  { m: 'T4', h: [['16 – 18/4', 'Giỗ Tổ Hùng Vương, 3 ngày'], ['30/4 – 3/5', 'Giải phóng miền Nam & Quốc tế Lao động, 4 ngày']], a: [] },
  { m: 'T5', a: [['30/5', 'Ngày hội thiếu nhi']] },
  { m: 'T6', a: [['Đầu hè', 'Sinh hoạt hè']] },
  { m: 'T7', h: [['27/7', 'Ngày Tổ quốc tri ân, 1 ngày']], a: [['Giữa năm', 'Công khai thu chi 6 tháng']] },
  { m: 'T9', h: [['2 – 5/9', 'Quốc khánh, 4 ngày']], a: [['8/2027 – 11/9', 'Trung thu']] },
  { m: 'T10', a: [['20/10', 'Tặng hoa chị em, ngày Phụ nữ Việt Nam']] },
  { m: 'T11', h: [['24/11', 'Ngày Văn hóa Việt Nam, 1 ngày']], a: [['21/11', 'Ngày hội văn hóa cư dân']] },
  { m: 'T12', a: [['12/2027', 'Noel 2027'], ['26/12', 'Tổng kết năm']] },
]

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
      <div class="yr" role="img" aria-label="Dải năm 2027 với các kỳ nghỉ lễ"><i v-for="b in bars" :key="b.left" :class="{ t: b.t }" :style="{ left: b.left, width: b.width }"></i></div>
      <div class="ms"><span v-for="i in 12" :key="i">T{{ i }}</span></div>
      <div class="lg"><span><i></i>Kỳ nghỉ lễ</span><span><i class="t"></i>Tết Nguyên đán</span></div>
    </div>
  </header>

  <section class="band" style="padding-top:8px">
    <div class="wrap">
      <h2 class="h2">Từng tháng</h2>
      <section v-for="(x, i) in M" :key="i" class="mon">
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
  </section>
</template>

<style scoped>
.yh{font-size:clamp(28px,4.4vw,42px);margin-bottom:16px}
.sum{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.sum div{background:var(--bg2);border:1px solid var(--line);border-radius:12px;padding:10px 14px}
.sum small{display:block;color:var(--ink2);font-size:13px}
.sum b{font-size:clamp(18px,2.6vw,26px);font-variant-numeric:tabular-nums}
.yr{position:relative;height:44px;background:var(--bg3);border-radius:10px;overflow:hidden;margin-top:22px}
.yr i{position:absolute;top:0;bottom:0;background:var(--ink2);opacity:.55;min-width:4px}
.yr i.t{background:var(--ink);opacity:.9}
.ms{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));font-size:13px;color:var(--ink2);margin-top:6px;text-align:center}
.ms span{border-left:1px solid var(--line)}
.lg{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:10px;font-size:14px;color:var(--ink2)}
.lg i{display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:-2px;margin-right:6px;background:var(--ink2);opacity:.55}
.lg i.t{background:var(--ink);opacity:.9}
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
  .yr{height:34px}
  .ms{font-size:11px}
  .ev li{font-size:15px}
  .mo{grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 10px;justify-content:stretch}
  .mo dd{font-size:13px}
}
</style>
