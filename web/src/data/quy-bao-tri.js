// Quỹ bảo trì phần sở hữu chung. Cấu trúc giống noel.js; giai đoạn ở đây là nhóm hạng mục.
// Hạng mục và lịch là khung đề xuất. Số dư quỹ 120 tỷ; các khoản khác để 0, BQT điền theo sổ quỹ.
// est: 1 = các khoản chi còn là dự kiến, chưa trừ vào quỹ. Khi đã chi thật, bỏ est.
export default {
  slug: 'quy-bao-tri', nav: 'Quỹ bảo trì', tab: 'Quỹ bảo trì TC3', accent: 'var(--sky)', est: 1,
  title: 'Quỹ bảo trì tòa TC3',
  sub: 'Kinh phí bảo trì phần sở hữu chung · kế hoạch năm 2027',
  ov: [
    ['Nguồn quỹ', 'Kinh phí bảo trì 2% giá trị căn hộ do chủ đầu tư bàn giao, thu quảng cáo và lãi tiền gửi'],
    ['Quản lý', 'Ban Quản trị, tài khoản riêng tại ngân hàng'],
    ['Công khai', 'Báo cáo tại Hội nghị nhà chung cư và công khai 6 tháng một lần'],
  ],
  cot: { tg: 'Chu kỳ', pt: 'Thực hiện', tb: 'Nội dung' },
  wkTitle: 'Hạng mục vận hành & bảo trì',
  gd: [
    { id: 'ke-hoach', ten: 'Kế hoạch & phê duyệt', moc: 'Tháng 1 – 7/3', k: 1, hm: [
      { id: 'ke-hoach', ten: 'Kế hoạch bảo trì năm 2027', tg: 'Tháng 1', pt: 'BQT + kỹ thuật BQL', tb: 'Rà soát hiện trạng thiết bị và khu vực chung; dự toán chi phí từng hạng mục', tt: 'cho' },
      { id: 'phe-duyet', ten: 'Phê duyệt kế hoạch tại Hội nghị cư dân', tg: '7/3', pt: 'BQT', tb: 'Báo cáo số dư quỹ, kế hoạch và dự toán bảo trì năm', tt: 'cho' },
    ] },
    { id: 'ky-thuat', ten: 'Hệ thống kỹ thuật', moc: 'Định kỳ cả năm', k: 1, hm: [
      { id: 'thang-may', ten: 'Thang máy', tg: 'Hằng tháng; kiểm định hằng năm', pt: 'Đơn vị bảo trì thang máy', tb: 'Bảo dưỡng cáp, phanh, cửa tầng; thay vật tư hao mòn', tt: 'cho' },
      { id: 'pccc', ten: 'Hệ thống PCCC', tg: '6 tháng; kiểm tra trước 30/4', pt: 'Đơn vị PCCC có chứng chỉ', tb: 'Bơm chữa cháy, đầu báo khói, sprinkler, bình chữa cháy, đèn thoát hiểm', tt: 'cho' },
      { id: 'cap-thoat-nuoc', ten: 'Hệ thống cấp thoát nước', tg: '6 tháng (tháng 6 & 12)', pt: 'BQL + đơn vị vệ sinh bể', tb: 'Vệ sinh bể ngầm, bể mái; bảo dưỡng máy bơm, van, đường ống', tt: 'cho' },
      { id: 'dien', ten: 'Hệ thống điện & máy phát', tg: 'Hằng quý', pt: 'Kỹ thuật BQL', tb: 'Tủ điện tổng, chiếu sáng chung, chạy thử máy phát dự phòng', tt: 'cho' },
    ] },
    { id: 'ket-cau', ten: 'Kết cấu & an ninh', moc: 'Theo mùa, khi hỏng', hm: [
      { id: 'chong-tham', ten: 'Mái, tường & chống thấm', tg: 'Hằng năm, sau mùa mưa', pt: 'Nhà thầu xây dựng', tb: 'Kiểm tra thấm dột, nứt tường, sơn sửa khu vực chung', tt: 'cho' },
      { id: 'camera', ten: 'Camera & cửa từ', tg: 'Khi hỏng; rà soát 6 tháng', pt: 'Đơn vị an ninh', tb: 'Thay camera hỏng, đầu ghi, đầu đọc thẻ', tt: 'cho' },
    ] },
    { id: 'cong-khai', ten: 'Công khai & quyết toán', moc: 'Giữa năm · 26/12', hm: [
      { id: 'cong-khai', ten: 'Công khai thu chi 6 tháng', tg: 'Giữa năm', pt: 'BQT', tb: 'Báo cáo số dư, thu, chi của quỹ', tt: 'cho' },
      { id: 'quyet-toan', ten: 'Tổng kết & quyết toán quỹ năm', tg: '26/12', pt: 'BQT', tb: 'Báo cáo quyết toán, đối chiếu sổ quỹ và sao kê ngân hàng', tt: 'cho' },
    ] },
  ],
  thu: [
    ['Số dư quỹ đầu năm 2027', 120000000000, ''],
    ['Thu quảng cáo', 0, 'màn hình thang máy, sảnh, bảng tin; chờ cập nhật'],
    ['Lãi tiền gửi', 0, 'chờ cập nhật'],
  ],
  chi: [
    ['Bảo trì thang máy', 0, 'theo hợp đồng năm', 'thang-may'],
    ['Bảo dưỡng, kiểm tra PCCC', 0, '', 'pccc'],
    ['Vệ sinh bể nước, máy bơm', 0, '', 'cap-thoat-nuoc'],
    ['Điện, máy phát', 0, '', 'dien'],
    ['Chống thấm, sửa chữa chung', 0, '', 'chong-tham'],
    ['Dự phòng sự cố', 0, ''],
  ],
  nt: 'Hạng mục và lịch là khung đề xuất; thu quảng cáo, lãi tiền gửi và các khoản chi chờ BQT cập nhật theo sổ quỹ và hợp đồng.',
  // hd: ảnh hóa đơn, chứng từ. File trong web/public/hoa-don/quy-bao-tri/
  //   { src, alt: mô tả, w, h, hm: id hạng mục (để hiện ở màn chi tiết hạng mục), ngay: ngày hóa đơn }
  hd: [],
}
