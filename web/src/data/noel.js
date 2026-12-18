// Noel 2026 — từ "Kế hoạch Noel 2026 TC3.html"
//
// hm: các hạng mục. Mỗi hạng mục có trang chi tiết riêng: /noel-2026/<id>
//   id   mã trên đường dẫn (không dấu, gạch nối)   ten  tên hạng mục, dạng danh từ
//   tg   thời gian   pt  phụ trách   tb  thiết bị, vật tư   tt  trạng thái (xem STATUS trong index.js)
//   gc   ghi chú (không bắt buộc)
// tl: mốc của Kế hoạch tổng quan. { moc, hm: id hạng mục, k: mốc quan trọng } hoặc { moc, ten } nếu không gắn hạng mục.
// thu/chi: [nội dung, số tiền (âm = giảm trừ), ghi chú, id hạng mục liên quan]
// anh: ảnh Khoảnh khắc cuối trang. File đặt trong web/public/khoanh-khac/<slug>/; w, h là kích thước ảnh.
export default {
  slug: 'noel-2026', nav: 'Noel 2026', tab: 'Kế hoạch Noel 2026 TC3', accent: 'var(--gold)',
  title: 'Noel 2026 cho cư dân TC3',
  sub: 'Sảnh chờ tầng 1, cạnh cây thông · phát quà tối 24/12',
  ov: [
    ['Mục đích', 'Ông già Noel phát quà, kẹo cho các cháu'],
    ['Địa điểm', 'Sảnh chờ tầng 1, cạnh cây thông'],
    ['Phụ trách', 'Ban Quản trị, cùng phụ huynh hỗ trợ'],
    ['Kinh phí', 'Nhận từ BQT 17.900.000 ₫'],
  ],
  tl: [
    { moc: '15/12', hm: 'trang-tri', k: 1 },
    { moc: '18 – 21/12', hm: 'mua-sam' },
    { moc: '18 – 21/12', hm: 'nguoi-ho-tro' },
    { moc: '22 – 23/12 · 19h – 21h', hm: 'nhan-qua', k: 1 },
    { moc: '24/12 · 19h – 22h', hm: 'phat-qua', k: 1 },
    { moc: '24/12 · 21h', hm: 'phao-hoa' },
    { moc: '25 – 31/12', hm: 'cong-khai' },
  ],
  wkTitle: 'Hạng mục chi tiết',
  wkCols: ['Hạng mục', 'Thời gian', 'Phụ trách', 'Thiết bị, vật tư'],
  hm: [
    { id: 'trang-tri', ten: 'Cây thông & trang trí sảnh', tg: '15/12', pt: 'BQT', tb: 'Cây thông, đèn, hộp quà trang trí, vòng nguyệt quế, dây điện, ổ cắm', tt: 'xong' },
    { id: 'mua-sam', ten: 'Vật tư & trang phục', tg: '18 – 21/12', pt: 'BQT', tb: '2 bộ trang phục ông già Noel, kẹo khoảng 100 phần, mũ Noel, túi, thẻ tên', tt: 'dang' },
    { id: 'nguoi-ho-tro', ten: 'Danh sách người hỗ trợ', tg: '18 – 21/12', pt: 'BQT', tb: 'Phân công phụ huynh trực quầy nhận quà, phát quà, âm thanh, dọn dẹp', tt: 'dang' },
    { id: 'nhan-qua', ten: 'Quầy tiếp nhận quà', tg: '22 – 23/12, 19h – 21h', pt: 'Lễ tân + 2 phụ huynh mỗi tối', tb: 'Bàn, sổ ghi, phiếu số 2 liên, bút, băng dính. Quà cần kín, ghi tên bé, căn hộ, SĐT', tt: 'cho' },
    { id: 'mat-bang', ten: 'Mặt bằng sảnh', tg: '24/12, 18h – 19h', pt: 'BQT', tb: '2 bàn dài, biển chỉ dẫn theo tòa/tầng, dây ngăn', tt: 'cho' },
    { id: 'phat-qua', ten: 'Chương trình phát quà', tg: '24/12, 19h – 22h', pt: '1 – 2 ông già Noel + 4 – 6 phụ huynh', tb: 'Danh sách quà, micro không dây', tt: 'cho', gc: 'Kết thúc trước 22h' },
    { id: 'am-thanh', ten: 'Hệ thống âm thanh', tg: '24/12, 18h – 22h', pt: '1 người', tb: 'Loa kéo sạc đầy, điện thoại có sẵn nhạc, ổ cắm dài', tt: 'cho' },
    { id: 'phao-hoa', ten: 'Pháo hoa', tg: '24/12, 21h', pt: '1 người phụ trách', tb: 'Pháo hoa không tiếng nổ, bình chữa cháy, dây ngăn; bắn ngoài trời', tt: 'cho-qd', gc: 'Chỉ thực hiện nếu cư dân ủng hộ' },
    { id: 've-sinh', ten: 'Vệ sinh sau sự kiện', tg: '24/12, 22h', pt: 'BQT + phụ huynh', tb: 'Túi rác; quà sót giữ tại lễ tân đến 25/12', tt: 'cho' },
    { id: 'cong-khai', ten: 'Công khai thu chi & hoàn ứng', tg: '25 – 31/12', pt: 'BQT', tb: 'Sổ thu chi, hóa đơn, bảng công khai', tt: 'cho' },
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
}
