// Quỹ bảo trì phần sở hữu chung — trang mới.
// Hạng mục và lịch là khung đề xuất. Số dư quỹ 200 tỷ; các khoản khác để 0, BQT điền theo sổ quỹ.
// est: 1 = các khoản chi còn là dự kiến, chưa trừ vào quỹ. Khi đã chi thật, bỏ est.
export default {
  slug: 'quy-bao-tri', nav: 'Quỹ bảo trì', tab: 'Quỹ bảo trì TC3', accent: 'var(--sky)', est: 1,
  title: 'Quỹ bảo trì tòa TC3',
  sub: 'Kinh phí bảo trì phần sở hữu chung · kế hoạch năm 2027',
  ov: [
    ['Mục đích', 'Bảo trì phần sở hữu chung: thang máy, PCCC, cấp thoát nước, điện, mái, tường'],
    ['Nguồn quỹ', 'Kinh phí bảo trì 2% giá trị căn hộ do chủ đầu tư bàn giao, thu quảng cáo và lãi tiền gửi'],
    ['Quản lý', 'Ban Quản trị, tài khoản riêng tại ngân hàng'],
    ['Công khai', 'Báo cáo tại Hội nghị nhà chung cư và công khai 6 tháng một lần'],
  ],
  tl: [
    ['Tháng 1', 'Rà soát hiện trạng, lập kế hoạch bảo trì năm', 1],
    ['7/3', 'Trình kế hoạch bảo trì tại Hội nghị cư dân', 1],
    ['Trước 30/4', 'Kiểm tra, bảo dưỡng hệ thống PCCC', 1],
    ['Hằng tháng', 'Bảo dưỡng thang máy theo hợp đồng'],
    ['Tháng 6 & 12', 'Vệ sinh bể nước, kiểm tra máy bơm'],
    ['Giữa năm', 'Công khai thu chi quỹ 6 tháng'],
    ['26/12', 'Tổng kết, quyết toán quỹ năm'],
  ],
  wkTitle: 'Hạng mục bảo trì',
  wkCols: ['Hạng mục', 'Chu kỳ', 'Thực hiện', 'Nội dung'],
  wk: [
    ['Thang máy', 'Hằng tháng; kiểm định hằng năm', 'Đơn vị bảo trì thang máy', 'Bảo dưỡng cáp, phanh, cửa tầng; thay vật tư hao mòn'],
    ['Hệ thống PCCC', '6 tháng; kiểm tra trước 30/4', 'Đơn vị PCCC có chứng chỉ', 'Bơm chữa cháy, đầu báo khói, sprinkler, bình chữa cháy, đèn thoát hiểm'],
    ['Cấp thoát nước', '6 tháng', 'BQL + đơn vị vệ sinh bể', 'Vệ sinh bể ngầm, bể mái; bảo dưỡng máy bơm, van, đường ống'],
    ['Điện, máy phát', 'Hằng quý', 'Kỹ thuật BQL', 'Tủ điện tổng, chiếu sáng chung, chạy thử máy phát dự phòng'],
    ['Mái, tường, chống thấm', 'Hằng năm, sau mùa mưa', 'Nhà thầu xây dựng', 'Kiểm tra thấm dột, nứt tường, sơn sửa khu vực chung'],
    ['Camera, cửa từ', 'Khi hỏng; rà soát 6 tháng', 'Đơn vị an ninh', 'Thay camera hỏng, đầu ghi, đầu đọc thẻ'],
  ],
  thu: [
    ['Số dư quỹ đầu năm 2027', 200000000000, ''],
    ['Thu quảng cáo', 0, 'màn hình thang máy, sảnh, bảng tin; chờ cập nhật'],
    ['Lãi tiền gửi', 0, 'chờ cập nhật'],
  ],
  chi: [
    ['Bảo trì thang máy', 0, 'theo hợp đồng năm'],
    ['Bảo dưỡng, kiểm tra PCCC', 0, ''],
    ['Vệ sinh bể nước, máy bơm', 0, ''],
    ['Điện, máy phát', 0, ''],
    ['Chống thấm, sửa chữa chung', 0, ''],
    ['Dự phòng sự cố', 0, ''],
  ],
  nt: 'Hạng mục và lịch là khung đề xuất; thu quảng cáo, lãi tiền gửi và các khoản chi chờ BQT cập nhật theo sổ quỹ và hợp đồng.',
}
