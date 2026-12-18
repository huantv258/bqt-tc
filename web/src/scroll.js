// Khoảng chừa phía trên khi cuộn tới một phần, lấy từ biến CSS --stick (đổi theo cỡ màn hình)
export const stickOffset = () => parseInt(getComputedStyle(document.documentElement).getPropertyValue('--stick')) || 80
