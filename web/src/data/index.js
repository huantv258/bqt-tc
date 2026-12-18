import noel from './noel.js'
import tet from './tet.js'
import quyBaoTri from './quy-bao-tri.js'

// Thứ tự ở đây là thứ tự trên thanh menu và trang chủ
export const PAGES = [noel, tet, quyBaoTri]
export { noel, tet, quyBaoTri }

export const vnd = n => n.toLocaleString('vi-VN') + ' ₫'
const sum = list => list.reduce((a, x) => a + x[1], 0)

// ti: tổng thu, to: tổng chi (kể cả dự kiến), ac: chi thực tế, q: quỹ còn lại
// carry: phần thu là tiền dư chuyển từ dịp trước (dòng có cờ 'carry'), không phải tiền mới
export function totals(e) {
  const ti = sum(e.thu), to = sum(e.chi), ac = e.est ? 0 : to
  const carry = sum(e.thu.filter(x => x[3] === 'carry'))
  return { ti, to, ac, q: ti - ac, carry }
}

// Dư Noel chuyển sang Tết: lấy đúng quỹ còn lại của Noel, sửa Noel là Tết tự đổi theo
tet.thu.find(x => x[3] === 'carry')[1] = totals(noel).q
