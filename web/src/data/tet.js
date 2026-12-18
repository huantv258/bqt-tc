// Tết Nguyên đán 2027 — từ "Kế hoạch Tết 2027 TC3.html". Cấu trúc giống noel.js.
// est: 1 = chi còn là dự kiến, chưa trừ vào quỹ
export default {
  slug: 'tet-2027', nav: 'Tết 2027', tab: 'Kế hoạch Tết 2027 TC3', accent: 'var(--pink)', est: 1,
  title: 'Tết Nguyên đán 2027 cho cư dân TC3',
  sub: 'Mùng 1 là thứ Bảy 6/2/2027 · nghỉ Tết 4 – 10/2',
  ov: [
    ['Mục đích', 'Không khí Tết ở sảnh, gắn kết cư dân, lì xì các cháu'],
    ['Địa điểm', 'Sảnh tầng 1; khu nấu bánh ngoài trời'],
    ['Phụ trách', 'Ban Quản trị, cùng tổ cư dân tình nguyện'],
  ],
  cot: { tg: 'Thời gian', pt: 'Phụ trách', tb: 'Thiết bị, vật tư' },
  wkTitle: 'Hạng mục theo giai đoạn',
  gd: [
    { id: 'chuan-bi', ten: 'Chuẩn bị', moc: 'Đến 30/1 · Ông Táo', k: 1, hm: [
      { id: 'gop-y', ten: 'Ý tưởng góp ý của cư dân', tg: 'Đến 15/1', pt: 'Cư dân; BQT tổng hợp', tb: 'Nhóm cư dân, bảng tổng hợp ý kiến', tt: 'dang' },
      { id: 'trang-tri', ten: 'Trang trí sảnh & cây đào', tg: '25 – 30/1', pt: 'BQT + 3 – 4 cư dân', tb: 'Câu đối, đèn lồng, hoa, góc chụp ảnh, cây đào; thang, dây điện, ổ cắm', tt: 'cho', gc: 'Cây đào do BQL cấp, nhận ngày 30/1' },
      { id: 'nguyen-lieu', ten: 'Nguyên liệu bánh chưng', tg: '29 – 30/1', pt: '2 người', tb: 'Lá dong, gạo nếp, đậu xanh, thịt, lạt, khuôn', tt: 'cho' },
      { id: 'am-thanh', ten: 'Âm thanh & ấn phẩm', tg: 'Cả dịp Tết', pt: '1 người', tb: 'Loa kéo, nhạc Xuân, in danh sách lì xì, biển chỉ dẫn', tt: 'cho' },
    ] },
    { id: 'tat-nien', ten: 'Tất niên & bánh chưng', moc: 'Chủ nhật 31/1', k: 1, hm: [
      { id: 'banh-chung', ten: 'Tất niên & gói bánh chưng', tg: '31/1, 8h – 12h', pt: 'Cư dân đăng ký', tb: 'Bàn ghế, mâm, khăn; bàn trà bánh cho tất niên', tt: 'cho' },
      { id: 'truc-bep', ten: 'Ca trực luộc bánh', tg: '31/1 chiều – 1/2 sáng', pt: 'Trực luân phiên 2 người/ca', tb: 'Nồi lớn, bếp đặt ngoài trời xa sảnh, bình chữa cháy', tt: 'cho' },
    ] },
    { moc: '4 – 10/2', ten: 'Kỳ nghỉ Tết 7 ngày', note: 1 },
    { id: 'dau-xuan', ten: 'Gặp mặt đầu xuân', moc: 'Chủ nhật 14/2', k: 1, hm: [
      { id: 'gap-mat', ten: 'Gặp mặt đầu xuân & lì xì', tg: '14/2, 9h – 11h', pt: 'BQT', tb: 'Phong bao lì xì, loa, micro, trà bánh', tt: 'cho' },
    ] },
    { id: 'tong-ket', ten: 'Tổng kết', moc: 'Chủ nhật 7/3', hm: [
      { id: 'cong-khai', ten: 'Tổng kết & công khai thu chi', tg: '7/3', pt: 'BQT', tb: 'Sổ thu chi, hóa đơn, bảng công khai', tt: 'cho' },
    ] },
  ],
  thu: [
    ['Quỹ Tết đã nhận', 20000000, ''],
    ['Cây đào', 0, 'BQL cấp bằng hiện vật, ngoài quỹ'],
    ['Dư từ Noel chuyển sang', 0, 'tự lấy từ quỹ còn lại của Noel 2026', 'carry'],
    ['Cư dân ủng hộ thêm', 0, 'cập nhật trên nhóm'],
  ],
  chi: [
    ['Trang trí sảnh', 6000000, 'câu đối, đèn lồng, hoa, góc chụp ảnh', 'trang-tri'],
    ['Lì xì các cháu', 5000000, '', 'gap-mat'],
    ['Tất niên, gói bánh chưng', 5000000, 'nguyên liệu, nồi, bếp, củi', 'banh-chung'],
    ['Âm thanh, hậu cần, in ấn', 2000000, '', 'am-thanh'],
    ['Dự phòng', 2000000, ''],
  ],
  nt: 'Phân bổ chi là đề xuất để bàn, chốt sau khi cư dân góp ý (hạn 15/1).',
  anh: [],
  // hd: ảnh hóa đơn, chứng từ. File trong web/public/hoa-don/tet-2027/
  //   { src, alt: mô tả, w, h, hm: id hạng mục (để hiện ở màn chi tiết hạng mục), ngay: ngày hóa đơn }
  hd: [],
}
