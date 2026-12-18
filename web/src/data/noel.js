// Noel 2026 — từ "Kế hoạch Noel 2026 TC3.html"
//
// gd: các giai đoạn của kế hoạch tổng quan, mỗi giai đoạn gom các hạng mục của nó.
//   { id, ten, moc, k: giai đoạn chính, hm: [hạng mục] }   hoặc { moc, ten, note: 1 } cho mốc chỉ để xem (ngày nghỉ…)
// Hạng mục: id (dùng trong link /noel-2026/<id>), ten (danh từ), tg thời gian, pt phụ trách,
//   tb thiết bị/vật tư, tt trạng thái (STATUS trong index.js), gc ghi chú (không bắt buộc)
// cot: nhãn cho tg, pt, tb
// thu/chi: [nội dung, số tiền (âm = giảm trừ), ghi chú, id hạng mục liên quan]
// anh: ảnh Khoảnh khắc. File trong web/public/khoanh-khac/<slug>/; w, h là kích thước ảnh.
export default {
  slug: 'noel-2026', nav: 'Noel 2026', tab: 'Kế hoạch Noel 2026 TC3', accent: 'var(--gold)',
  title: 'Noel 2026 cho cư dân TC3',
  sub: 'Sảnh chờ tầng 1, cạnh cây thông · phát quà tối 24/12',
  ov: [
    ['Mục đích', 'Ông già Noel phát quà, kẹo cho các cháu'],
    ['Địa điểm', 'Sảnh chờ tầng 1, cạnh cây thông'],
    ['Phụ trách', 'Ban Quản trị, cùng phụ huynh hỗ trợ'],
  ],
  cot: { tg: 'Thời gian', pt: 'Phụ trách', tb: 'Thiết bị, vật tư' },
  wkTitle: 'Hạng mục theo giai đoạn',
  gd: [
    { id: 'chuan-bi', ten: 'Chuẩn bị', moc: '15 – 21/12', k: 1, hm: [
      { id: 'trang-tri', ten: 'Cây thông & trang trí sảnh', tg: '15/12', pt: 'BQT', tb: 'Cây thông, đèn, hộp quà trang trí, vòng nguyệt quế, dây điện, ổ cắm', tt: 'xong' },
      { id: 'mua-sam', ten: 'Vật tư & trang phục', tg: '18 – 21/12', pt: 'BQT', tb: '2 bộ trang phục ông già Noel, kẹo khoảng 100 phần, mũ Noel, túi, thẻ tên', tt: 'dang' },
      { id: 'nguoi-ho-tro', ten: 'Danh sách người hỗ trợ', tg: '18 – 21/12', pt: 'BQT', tb: 'Phân công phụ huynh trực quầy nhận quà, phát quà, âm thanh, dọn dẹp', tt: 'dang' },
    ] },
    { id: 'nhan-qua', ten: 'Tiếp nhận quà', moc: '22 – 23/12 · 19h – 21h', k: 1, hm: [
      { id: 'nhan-qua', ten: 'Quầy tiếp nhận quà', tg: '22 – 23/12, 19h – 21h', pt: 'Lễ tân + 2 phụ huynh mỗi tối', tb: 'Bàn, sổ ghi, phiếu số 2 liên, bút, băng dính. Quà cần kín, ghi tên bé, căn hộ, SĐT', tt: 'cho' },
    ] },
    { id: 'dem-noel', ten: 'Đêm Noel', moc: '24/12 · 18h – 22h', k: 1, hm: [
      { id: 'mat-bang', ten: 'Mặt bằng sảnh', tg: '24/12, 18h – 19h', pt: 'BQT', tb: '2 bàn dài, biển chỉ dẫn theo tòa/tầng, dây ngăn', tt: 'cho' },
      { id: 'am-thanh', ten: 'Hệ thống âm thanh', tg: '24/12, 18h – 22h', pt: '1 người', tb: 'Loa kéo sạc đầy, điện thoại có sẵn nhạc, ổ cắm dài', tt: 'cho' },
      { id: 'phat-qua', ten: 'Chương trình phát quà', tg: '24/12, 19h – 22h', pt: '1 – 2 ông già Noel + 4 – 6 phụ huynh', tb: 'Danh sách quà, micro không dây', tt: 'cho', gc: 'Kết thúc trước 22h' },
      { id: 'phao-hoa', ten: 'Pháo hoa', tg: '24/12, 21h', pt: '1 người phụ trách', tb: 'Pháo hoa không tiếng nổ, bình chữa cháy, dây ngăn; bắn ngoài trời', tt: 'cho-qd', gc: 'Chỉ thực hiện nếu cư dân ủng hộ' },
      { id: 've-sinh', ten: 'Vệ sinh sau sự kiện', tg: '24/12, 22h', pt: 'BQT + phụ huynh', tb: 'Túi rác; quà sót giữ tại lễ tân đến 25/12', tt: 'cho' },
    ] },
    { id: 'tong-ket', ten: 'Tổng kết', moc: '25 – 31/12', hm: [
      { id: 'cong-khai', ten: 'Công khai thu chi & hoàn ứng', tg: '25 – 31/12', pt: 'BQT', tb: 'Sổ thu chi, hóa đơn, bảng công khai', tt: 'cho' },
    ] },
  ],
  thu: [
    ['Kinh phí nhận từ BQT', 17900000, ''],
    ['Cư dân đóng góp', 0, 'cập nhật trên nhóm'],
  ],
  chi: [
    ['Cây thông + đồ trang trí', 17560000, '', 'trang-tri'],
    ['Đồ mix thêm', 420000, 'nhờ C. Ngô Hằng mua', 'trang-tri'],
    ['15 hộp to mix + vòng nguyệt quế + ship', 1625000, '', 'trang-tri'],
    ['Dây điện, băng dính, ổ cắm', 95000, '', 'trang-tri'],
    ['Chiết khấu 10% hóa đơn 15/12', -1756000, '', 'trang-tri'],
    ['Trả lại 4 đèn', -1200000, '', 'trang-tri'],
  ],
  nt: 'Quỹ còn lại chuyển sang Tết 2027.',
  anh: [
    { src: '/khoanh-khac/noel-2026/cay-thong-sanh.webp', alt: 'Cây thông trang trí tông hồng cam ở sảnh tầng 1', w: 1500, h: 2000 },
    { src: '/khoanh-khac/noel-2026/be-cu-dan-ben-cay-thong.webp', alt: 'Bé cư dân nhận quà bên cây thông', w: 1500, h: 2000 },
    { src: '/khoanh-khac/noel-2026/cu-dan-chup-anh.webp', alt: 'Cư dân chụp ảnh lưu niệm bên cây thông', w: 2000, h: 1500 },
  ],
  // hd: ảnh hóa đơn, chứng từ. File trong web/public/hoa-don/noel-2026/
  //   { src, ten: tên ngắn dưới ảnh, alt: mô tả đầy đủ, w, h, hm: id hạng mục, ngay: ngày hóa đơn }
  // Đã che số tài khoản, số dư, mã giao dịch và tên người trong tin nhắn trước khi đăng.
  // Đối chiếu: 7.000.000 + 9.229.000 = 16.229.000 trả cửa hàng Hoàng Tuân
  //   = 17.560.000 − 1.756.000 (chiết khấu 10%) − 1.200.000 (trả 4 đèn) + 1.625.000 (15 hộp mix + vòng nguyệt quế + ship)
  hd: [
    { src: '/hoa-don/noel-2026/hoa-don-hoang-tuan-17560000.webp', ten: 'Hóa đơn Hoàng Tuân · 17.560.000 ₫', alt: 'Hóa đơn cửa hàng Hoàng Tuân: cây 3m, hoa, châu, đèn, hộp quà, cổng trang trí, ship — 17.560.000 ₫', w: 1500, h: 2000, hm: 'trang-tri', ngay: '15/12' },
    { src: '/hoa-don/noel-2026/tin-nhan-chiet-khau-10.webp', ten: 'Tin nhắn chiết khấu 10%', alt: 'Tin nhắn cửa hàng đồng ý chiết khấu 10% cho lần mua đầu', w: 924, h: 2000, hm: 'trang-tri', ngay: '15/12' },
    { src: '/hoa-don/noel-2026/ck-dat-coc-7000000.webp', ten: 'CK lần 1 · 7.000.000 ₫', alt: 'Chuyển khoản lần 1 cho cửa hàng Hoàng Tuân — 7.000.000 ₫', w: 924, h: 1360, hm: 'trang-tri', ngay: '15/12' },
    { src: '/hoa-don/noel-2026/ck-day-dien-95000.webp', ten: 'CK dây điện · 95.000 ₫', alt: 'Chuyển khoản mua dây điện, băng dính, ổ cắm — 95.000 ₫', w: 924, h: 2000, hm: 'trang-tri', ngay: '16/12' },
    { src: '/hoa-don/noel-2026/ck-do-mix-420000.webp', ten: 'CK đồ mix · 420.000 ₫', alt: 'Chuyển khoản cho C. Ngô Hằng mua đồ mix thêm — 420.000 ₫', w: 924, h: 1320, hm: 'trang-tri', ngay: '17/12' },
    { src: '/hoa-don/noel-2026/ck-thanh-toan-9229000.webp', ten: 'CK lần 2 · 9.229.000 ₫', alt: 'Chuyển khoản lần 2, thanh toán trang trí Noel cho cửa hàng Hoàng Tuân — 9.229.000 ₫', w: 924, h: 1420, hm: 'trang-tri', ngay: '17/12' },
  ],
}
