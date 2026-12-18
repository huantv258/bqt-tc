import noel from './noel.js'
import tet from './tet.js'
import quyBaoTri from './quy-bao-tri.js'

// Thứ tự ở đây là thứ tự trên thanh menu và trang chủ
export const PAGES = [noel, tet, quyBaoTri]
export { noel, tet, quyBaoTri }

export const vnd = n => n.toLocaleString('vi-VN') + ' ₫'
const sum = list => list.reduce((a, x) => a + x[1], 0)

// ti: tổng thu, to: tổng chi (kể cả dự kiến), ac: chi thực tế, q: quỹ còn lại
export function totals(e) {
  const ti = sum(e.thu), to = sum(e.chi), ac = e.est ? 0 : to
  return { ti, to, ac, q: ti - ac }
}
