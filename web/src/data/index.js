import noel from './noel.js'
import tet from './tet.js'
import quyBaoTri from './quy-bao-tri.js'

// Mọi trang chi tiết (mỗi trang một route /slug)
export const PAGES = [noel, tet, quyBaoTri]
export { noel, tet, quyBaoTri }

// Menu 2 nhóm chính. Thêm trang mới: tạo file dữ liệu, thêm vào PAGES và vào items của nhóm.
// Mục có dấu # trỏ tới một phần trong trang (ke-hoach, khoanh-khac); /<slug>/thu-chi là màn thu chi & hóa đơn.
export const MENU = [
  {
    key: 'tai-chinh', label: 'Tài chính & bảo trì', short: 'Tài chính', accent: 'var(--sky)',
    desc: 'Quỹ bảo trì, vận hành và bảo trì phần sở hữu chung',
    items: [
      { to: '/' + quyBaoTri.slug, label: 'Quỹ bảo trì', hint: 'Tổng quan quỹ và lịch bảo trì', page: quyBaoTri },
      { to: '/' + quyBaoTri.slug + '#ke-hoach', label: 'Hạng mục vận hành & bảo trì', hint: 'Hạng mục theo nhóm, trạng thái' },
      { to: '/' + quyBaoTri.slug + '/thu-chi', label: 'Thu chi & hóa đơn', hint: 'Số dư, thu quảng cáo, các khoản chi' },
    ],
  },
  {
    key: 'su-kien', label: 'Kế hoạch sự kiện năm', short: 'Sự kiện', accent: 'var(--gold)',
    desc: 'Các dịp lễ, hoạt động cộng đồng và thu chi từng sự kiện',
    items: [
      { to: '/nam-2027', label: 'Lịch cả năm 2027', hint: 'Từ Noel 2026 đến hết 2027' },
      { to: '/' + noel.slug, label: noel.nav, hint: noel.sub, page: noel },
      { to: '/' + tet.slug, label: tet.nav, hint: tet.sub, page: tet },
    ],
  },
]

// Trạng thái hạng mục: mã dùng trong dữ liệu (tt) → nhãn và màu
export const STATUS = {
  xong: { label: 'Hoàn thành', color: 'var(--grn)' },
  dang: { label: 'Đang thực hiện', color: 'var(--gold)' },
  cho: { label: 'Chưa bắt đầu', color: 'var(--ink2)' },
  'cho-qd': { label: 'Chờ quyết định', color: 'var(--pink)' },
  hoan: { label: 'Tạm hoãn', color: 'var(--red)' },
}

// Mọi hạng mục của một trang (gộp từ các giai đoạn)
export const itemsOf = e => e.gd.flatMap(g => g.hm || [])

// Tiến độ: số hạng mục hoàn thành / tổng
export function progress(list) {
  const n = list.length, xong = list.filter(h => h.tt === 'xong').length
  return { n, xong, pct: n ? xong / n : 0 }
}

// Trạng thái của cả giai đoạn, suy từ các hạng mục bên trong
export function phaseStatus(list) {
  if (!list.length) return null
  if (list.every(h => h.tt === 'xong')) return 'xong'
  if (list.some(h => h.tt === 'xong' || h.tt === 'dang')) return 'dang'
  if (list.every(h => h.tt === 'hoan')) return 'hoan'
  return 'cho'
}

export const vnd = n => n.toLocaleString('vi-VN') + ' ₫'
const sum = list => list.reduce((a, x) => a + x[1], 0)

// ti: tổng thu, to: tổng chi (kể cả dự kiến), ac: chi thực tế, q: quỹ còn lại
// carry: phần thu là tiền dư chuyển từ dịp trước (dòng có cờ 'carry'), không phải tiền mới
export function totals(e) {
  const ti = sum(e.thu), to = sum(e.chi), ac = e.est ? 0 : to
  const carry = sum(e.thu.filter(x => x[3] === 'carry'))
  return { ti, to, ac, q: ti - ac, carry }
}

// Thu, chi gắn với một hạng mục: các dòng thu/chi có cột thứ 4 là id hạng mục
export function moneyOf(e, id) {
  const thu = e.thu.filter(x => x[3] === id), chi = e.chi.filter(x => x[3] === id)
  return { thu, chi, ti: sum(thu), to: sum(chi) }
}

// Dư Noel chuyển sang Tết: lấy đúng quỹ còn lại của Noel, sửa Noel là Tết tự đổi theo
tet.thu.find(x => x[3] === 'carry')[1] = totals(noel).q
