<script setup>
import { vnd, totals, noel, tet } from '../data/index.js'

// Kế hoạch năm — chuyển từ "Kế hoạch năm 2027 TC3.html".
// Thu chi Noel và Tết lấy thẳng từ trang của từng dịp, nên chỉ cần sửa một chỗ.
// Thu của Tết ở đây bỏ phần dư chuyển từ Noel, để tổng thu cả năm không bị tính hai lần.
const sh = n => (n ? vnd(n) : '—')
const doy = s => { const [d, m] = s.split('/').map(Number); return (Date.UTC(2027, m - 1, d) - Date.UTC(2027, 0, 1)) / 864e5 }

// Kỳ nghỉ lễ 2027: [từ, đến, 't' = Tết]
const H = [['1/1', '3/1'], ['4/2', '10/2', 't'], ['16/4', '18/4'], ['30/4', '3/5'], ['27/7', '27/7'], ['2/9', '5/9']]
const bars = H.map(h => { const a = doy(h[0]), b = doy(h[1]) + 1; return { t: h[2], left: (a / 365 * 100).toFixed(2) + '%', width: ((b - a) / 365 * 100).toFixed(2) + '%' } })

const N = totals(noel), T = totals(tet)
// Mỗi tháng: m, y (năm nếu khác 2027), hot, h: [ngày nghỉ], a: [thời gian, sự kiện, thu, chi thực tế, link]
const M = [
  { m: 'T12', y: '2026', hot: 1, a: [['15/12 – 01/2027', 'Noel 2026', N.ti, N.ac, '/' + noel.slug]] },
  { m: 'T1', h: [['1 – 3/1', 'Tết Dương lịch, 3 ngày']], a: [] },
  { m: 'T2', hot: 1, h: [['4 – 10/2', 'Tết Nguyên đán, 7 ngày']], a: [['15/1 – 14/2', 'Tết Nguyên đán', T.ti - T.carry, T.ac, '/' + tet.slug]] },
  { m: 'T3', a: [['7/3', 'Hội nghị cư dân', 0, 0], ['8/3', 'Tặng hoa chị em cư dân', 0, 0]] },
  { m: 'T4', h: [['16 – 18/4', 'Giỗ Tổ Hùng Vương, 3 ngày'], ['30/4 – 3/5', 'Giải phóng miền Nam & Quốc tế Lao động, 4 ngày']], a: [['Trước 30/4', 'Kiểm tra PCCC', 0, 0]] },
  { m: 'T5', a: [['30/5', 'Ngày hội thiếu nhi', 0, 0]] },
  { m: 'T6', a: [['Đầu hè', 'Sinh hoạt hè', 0, 0]] },
  { m: 'T7', h: [['27/7', 'Ngày Tổ quốc tri ân, 1 ngày']], a: [['Giữa năm', 'Công khai thu chi 6 tháng', 0, 0]] },
  { m: 'T9', hot: 1, h: [['2 – 5/9', 'Quốc khánh, 4 ngày']], a: [['8/2027 – 11/9', 'Trung thu', 0, 0]] },
  { m: 'T10', a: [['20/10', 'Tặng hoa chị em, ngày Phụ nữ Việt Nam', 0, 0]] },
  { m: 'T11', h: [['24/11', 'Ngày Văn hóa Việt Nam, 1 ngày']], a: [['21/11', 'Ngày hội văn hóa cư dân', 0, 0]] },
  { m: 'T12', hot: 1, a: [['12/2027', 'Noel 2027', 0, 0], ['26/12', 'Tổng kết năm', 0, 0]] },
]

const ev = M.flatMap(x => x.a.map(a => ({ m: x.m + (x.y ? '/' + x.y : ''), name: a[1], thu: a[2], chi: a[3] })))
const ti = ev.reduce((s, a) => s + a.thu, 0), to = ev.reduce((s, a) => s + a.chi, 0)
const thuRows = ev.filter(a => a.thu)
// Chỉ liệt kê sự kiện đã có số; sự kiện chưa có thu chi không làm dài danh sách
const chiRows = ev.filter(a => a.chi)
const mx = Math.max(1, ...ev.map(a => Math.max(a.thu, a.chi)))
const w = v => (v / mx * 100).toFixed(1) + '%'
</script>

<template>
  <header class="band">
    <div class="wrap">
      <h1 class="yh">Từ Noel 2026 đến hết 2027 của cư dân TC3</h1>
      <div class="tc">
        <div class="card in yc"><h3>Thu cả năm <span>{{ vnd(ti) }}</span></h3>
          <div v-for="a in thuRows" :key="a.m + a.name" class="li"><span>{{ a.m }} · {{ a.name }}</span><b>{{ sh(a.thu) }}</b><div class="bar"><i :style="{ width: w(a.thu), background: 'var(--grn)' }"></i></div></div>
        </div>
        <div class="card out yc"><h3>Chi cả năm <span>{{ vnd(to) }}</span></h3>
          <div v-for="a in chiRows" :key="a.m + a.name" class="li"><span>{{ a.m }} · {{ a.name }}</span><b>{{ sh(a.chi) }}</b><div class="bar"><i :style="{ width: w(a.chi), background: 'var(--gold)' }"></i></div></div>
          <p v-if="!chiRows.length" class="none">Chưa có khoản chi.</p>
        </div>
      </div>
      <div class="bal yb"><span>Cân đối thu − chi</span><b>{{ vnd(ti - to) }}</b></div>
      <div class="yr" role="img" aria-label="Dải năm 2027 với các kỳ nghỉ lễ"><i v-for="b in bars" :key="b.left" :class="{ t: b.t }" :style="{ left: b.left, width: b.width }"></i></div>
      <div class="ms"><span v-for="i in 12" :key="i">T{{ i }}</span></div>
      <div class="lg"><span><i style="background:var(--pink)"></i>Kỳ nghỉ lễ</span><span><i style="background:var(--gold)"></i>Tết Nguyên đán</span></div>
    </div>
  </header>

  <section class="band" style="padding-top:8px">
    <div class="wrap">
      <h2 style="font-size:clamp(26px,4vw,36px);margin-bottom:16px">Từng tháng</h2>
      <ol id="tl">
        <li v-for="(x, i) in M" :key="i" class="r" :class="{ hot: x.hot }">
          <div class="m">{{ x.m }}<small v-if="x.y">{{ x.y }}</small></div>
          <div class="c">
            <div v-for="h in x.h || []" :key="h[0]" class="h"><b>{{ h[0] }}</b> · {{ h[1] }}</div>
            <div v-for="a in x.a" :key="a[1]" class="a">
              <div><b>{{ a[0] }}</b> · <RouterLink v-if="a[4]" :to="a[4]">{{ a[1] }}</RouterLink><template v-else>{{ a[1] }}</template></div>
              <div v-if="a[2] || a[3]" class="mo"><span>Thu</span><b :class="{ t: a[2] }">{{ sh(a[2]) }}</b><span>Chi</span><b :class="{ o: a[3] }">{{ sh(a[3]) }}</b></div>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.yh{font-size:clamp(32px,5vw,48px);margin-bottom:20px}
.yc h3{margin:0 0 6px;font-size:18px;display:flex;justify-content:space-between;gap:10px;font-family:"Be Vietnam Pro",sans-serif}
.yc h3 span{font-family:"Playfair Display",serif;font-size:28px;font-variant-numeric:tabular-nums}
.in h3{color:var(--grn)}.out h3{color:var(--gold)}
.yb b{color:var(--pink)}
.none{color:var(--ink2);font-size:14px;margin:8px 0 0}
.li{padding:7px 0}
.yr{position:relative;height:56px;background:var(--bg3);border-radius:12px;overflow:hidden;margin-top:28px}
.yr i{position:absolute;top:0;bottom:0;background:var(--pink);min-width:4px}
.yr i.t{background:var(--gold)}
.ms{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));font-size:13px;color:var(--ink2);margin-top:6px;text-align:center}
.ms span{border-left:1px solid var(--line)}
.lg{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:10px;font-size:14px;color:var(--ink2)}
.lg i{display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:-2px;margin-right:6px}
#tl{position:relative;margin:0;padding:0;list-style:none}
#tl::before{content:"";position:absolute;left:3.4em;top:6px;bottom:6px;width:2px;background:var(--line)}
.r{display:grid;grid-template-columns:3.4em minmax(0,1fr);gap:0 22px;padding:10px 0;position:relative}
.r::after{content:"";position:absolute;left:calc(3.4em - 6px);top:20px;width:14px;height:14px;border-radius:50%;background:var(--bg);border:3px solid var(--ink2)}
.r.hot::after{border-color:var(--gold);background:var(--gold)}
.m{font-family:"Playfair Display",serif;font-size:26px;color:var(--ink2);line-height:1.2;padding-right:14px}
.r.hot .m{color:var(--gold)}
.m small{display:block;font:500 13px 'Be Vietnam Pro',sans-serif;color:var(--ink2)}
.c{display:flex;flex-direction:column;gap:6px;padding-left:4px}
.h{border-radius:10px;padding:8px 12px;font-size:15px;background:#f29bb024;border-left:3px solid var(--pink)}
.h b{color:var(--pink)}
.a{display:grid;grid-template-columns:minmax(0,1fr) 11.5em;gap:4px 14px;background:var(--bg2);border-left:3px solid var(--gold);border-radius:10px;padding:9px 12px;font-size:15px}
.a>div>b{color:var(--gold)}
.a a{color:var(--ink);text-underline-offset:3px}
.mo{font-size:14px;font-variant-numeric:tabular-nums;border-left:1px solid var(--line);padding-left:12px;align-self:start;display:grid;grid-template-columns:auto 1fr;gap:0 10px}
.mo span{color:var(--ink2)}.mo b{text-align:end;font-weight:600}
.mo .t{color:var(--grn)}.mo .o{color:var(--gold)}
@media(max-width:560px){.a{grid-template-columns:minmax(0,1fr)}.mo{border-left:0;border-top:1px solid var(--line);padding:6px 0 0}}
@media(max-width:760px){
  .yh{font-size:26px;margin-bottom:14px}
  .yc h3 span{font-size:22px}
  .yr{height:40px;margin-top:20px}
  .ms{font-size:11px}
  #tl::before{left:2.6em}
  .r{grid-template-columns:2.6em minmax(0,1fr);gap:0 16px}
  .r::after{left:calc(2.6em - 6px)}
  .m{font-size:20px;padding-right:8px}
  .h,.a{font-size:14px}
}
</style>
