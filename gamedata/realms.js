// gamedata/realms.js

// Hệ thống cảnh giới chuyển sinh (21 cảnh giới từ Phàm cảnh đến Đạo Tổ)
export const REINCARNATION_REALMS = {
  0: {
    title: "Phàm cảnh",
    description: "Thân thể và linh hồn còn vướng bụi trần, chịu sự chi phối của sinh, lão, bệnh, tử. Chỉ là một phàm nhân nhỏ bé giữa biển người mênh mông."
  },
  1: {
    title: "Phá Phàm Cảnh",
    description: "Vứt bỏ xác thịt phàm trần, chính thức bước trên con đường nghịch thiên, không còn bị sinh lão bệnh tử trói buộc."
  },
  2: {
    title: "Luyện Hồn Kỳ",
    description: "Thần hồn được tôi luyện trở nên cứng cáp, là nền tảng cho vạn pháp thần thông sau này."
  },
  3: {
    title: "Đoạn Nhân Quả",
    description: "Cắt đứt mọi nhân quả trần thế, không còn vướng bận hồng trần, một lòng hướng về Đại Đạo."
  },
  4: {
    title: "Vấn Đạo Tâm",
    description: "Minh tâm kiến tính, tìm thấy và kiên định với con đường tu luyện của riêng mình, không còn mê man, lầm lỡ."
  },
  5: {
    title: "Nhập Thánh Giới",
    description: "Thân thể hóa Thánh, sức mạnh vượt xa phàm tục, được vạn người kính ngưỡng, là một cường giả thực thụ."
  },
  6: {
    title: "Phá Thiên Mệnh",
    description: "Vận mệnh từ nay nằm trong tay mình, không còn là con rối của Thiên Đạo, có khả năng nghịch thiên cải mệnh."
  },
  7: {
    title: "Nhập Luân Hồi",
    description: "Thấu hiểu sinh tử, có thể tự do tiến vào Luân Hồi mà Thần hồn bất diệt, làm chủ sự sống và cái chết."
  },
  8: {
    title: "Chưởng Thiên Địa",
    description: "Giơ tay nhấc chân đều ẩn chứa uy lực của Trời Đất, có thể hiệu triệu gió mưa, thay đổi cảnh vật."
  },
  9: {
    title: "Siêu Việt Lục Đạo",
    description: "Hoàn toàn thoát khỏi sự trói buộc của Lục Đạo (Trời, Người, Atula...), không còn phải chịu kiếp luân hồi."
  },
  10: {
    title: "Chân Ngã Duy Nhất",
    description: "Giữa vạn nghìn ảo ảnh, tìm ra được bản ngã chân thật và duy nhất, không gì có thể lay chuyển."
  },
  11: {
    title: "Tái Sinh Hỗn Độn",
    description: "Thân thể và linh hồn được tôi luyện trong Hỗn Độn sơ khai, mang trong mình sức mạnh khởi nguyên của vũ trụ."
  },
  12: {
    title: "Chưởng Khống Thời Không",
    description: "Ý niệm khẽ động có thể khiến thời gian ngưng đọng, không gian sụp đổ. Quá khứ và tương lai không còn là bí mật."
  },
  13: {
    title: "Vấn Đỉnh Thái Cổ",
    description: "Đứng trên đỉnh cao của thời đại Thái Cổ, sánh ngang với những Thần Ma cổ xưa nhất."
  },
  14: {
    title: "Dung Luyện Vạn Pháp",
    description: "Không còn tu luyện theo Pháp tắc có sẵn, mà tự mình dung hợp, luyện hóa vạn pháp, tạo ra Đại Đạo của riêng mình."
  },
  15: {
    title: "Hóa Thân Đại Đạo",
    description: "Bản thân chính là một phần của Đại Đạo, mỗi lời nói, hành động đều là Thiên Ý, là quy luật."
  },
  16: {
    title: "Vô Thượng Chí Tôn",
    description: "Danh xưng đại diện cho sự tồn tại tối cao, độc bá một phương vũ trụ, không ai có thể chống lại."
  },
  17: {
    title: "Sáng Thế Chi Chủ",
    description: "Sở hữu năng lực sáng tạo ra một thế giới hoàn chỉnh với sinh linh và quy luật riêng."
  },
  18: {
    title: "Vĩnh Hằng Bất Diệt",
    description: "Thân thể và linh hồn đã hợp nhất với Vĩnh Hằng, dù vũ trụ có hủy diệt cũng không thể bị xóa sổ."
  },
  19: {
    title: "Nguyên Sơ Chi Thần",
    description: "Trở thành một trong những vị thần đầu tiên, là khởi nguồn của một loại Đại Đạo hoặc một chủng tộc trong vũ trụ."
  },
  20: {
    title: "Đạo Tổ",
    description: "Tu luyện không có điểm dừng. Đã là đỉnh cao, nhưng cũng là khởi đầu của một hành trình vô tận."
  }
}

// Hệ thống cảnh giới tu luyện (224 cảnh giới từ Luyện Khí đến Siêu Thoát)
export const REALM_LEVELS = [
  { name: "Luyện Khí Nhất Trọng", exp: 100 },
  { name: "Luyện Khí Nhị Trọng", exp: 200 },
  { name: "Luyện Khí Tam Trọng", exp: 300 },
  { name: "Luyện Khí Tứ Trọng", exp: 400 },
  { name: "Luyện Khí Ngũ Trọng", exp: 500 },
  { name: "Luyện Khí Lục Trọng", exp: 600 },
  { name: "Luyện Khí Thất Trọng", exp: 700 },
  { name: "Luyện Khí Bát Trọng", exp: 800 },
  { name: "Luyện Khí Cửu Trọng", exp: 900 },
  { name: "Trúc Cơ Nhất Trọng", exp: 1000 },
  { name: "Trúc Cơ Nhị Trọng", exp: 1200 },
  { name: "Trúc Cơ Tam Trọng", exp: 1400 },
  { name: "Trúc Cơ Tứ Trọng", exp: 1600 },
  { name: "Trúc Cơ Ngũ Trọng", exp: 1800 },
  { name: "Trúc Cơ Lục Trọng", exp: 2000 },
  { name: "Trúc Cơ Thất Trọng", exp: 2200 },
  { name: "Trúc Cơ Bát Trọng", exp: 2400 },
  { name: "Trúc Cơ Cửu Trọng", exp: 2600 },
  { name: "Kim Đan Nhất Trọng", exp: 3000 },
  { name: "Kim Đan Nhị Trọng", exp: 3500 },
  { name: "Kim Đan Tam Trọng", exp: 4000 },
  { name: "Kim Đan Tứ Trọng", exp: 4500 },
  { name: "Kim Đan Ngũ Trọng", exp: 5000 },
  { name: "Kim Đan Lục Trọng", exp: 5500 },
  { name: "Kim Đan Thất Trọng", exp: 6000 },
  { name: "Kim Đan Bát Trọng", exp: 6500 },
  { name: "Kim Đan Cửu Trọng", exp: 7000 },
  { name: "Nguyên Anh Nhất Trọng", exp: 8000 },
  { name: "Nguyên Anh Nhị Trọng", exp: 9000 },
  { name: "Nguyên Anh Tam Trọng", exp: 10000 },
  { name: "Nguyên Anh Tứ Trọng", exp: 11000 },
  { name: "Nguyên Anh Ngũ Trọng", exp: 12000 },
  { name: "Nguyên Anh Lục Trọng", exp: 13000 },
  { name: "Nguyên Anh Thất Trọng", exp: 14000 },
  { name: "Nguyên Anh Bát Trọng", exp: 15000 },
  { name: "Nguyên Anh Cửu Trọng", exp: 16000 },
  { name: "Hóa Thần Nhất Trọng", exp: 18000 },
  { name: "Hóa Thần Nhị Trọng", exp: 20000 },
  { name: "Hóa Thần Tam Trọng", exp: 22000 },
  { name: "Hóa Thần Tứ Trọng", exp: 24000 },
  { name: "Hóa Thần Ngũ Trọng", exp: 26000 },
  { name: "Hóa Thần Lục Trọng", exp: 28000 },
  { name: "Hóa Thần Thất Trọng", exp: 30000 },
  { name: "Hóa Thần Bát Trọng", exp: 32000 },
  { name: "Hóa Thần Cửu Trọng", exp: 35000 },
  { name: "Phản Hư Nhất Trọng", exp: 40000 },
  { name: "Phản Hư Nhị Trọng", exp: 45000 },
  { name: "Phản Hư Tam Trọng", exp: 50000 },
  { name: "Phản Hư Tứ Trọng", exp: 55000 },
  { name: "Phản Hư Ngũ Trọng", exp: 60000 },
  { name: "Phản Hư Lục Trọng", exp: 65000 },
  { name: "Phản Hư Thất Trọng", exp: 70000 },
  { name: "Phản Hư Bát Trọng", exp: 75000 },
  { name: "Phản Hư Cửu Trọng", exp: 80000 },
  { name: "Hợp Thể Nhất Trọng", exp: 90000 },
  { name: "Hợp Thể Nhị Trọng", exp: 100000 },
  { name: "Hợp Thể Tam Trọng", exp: 110000 },
  { name: "Hợp Thể Tứ Trọng", exp: 120000 },
  { name: "Hợp Thể Ngũ Trọng", exp: 130000 },
  { name: "Hợp Thể Lục Trọng", exp: 140000 },
  { name: "Hợp Thể Thất Trọng", exp: 150000 },
  { name: "Hợp Thể Bát Trọng", exp: 160000 },
  { name: "Hợp Thể Cửu Trọng", exp: 170000 },
  { name: "Đại Thừa Nhất Trọng", exp: 200000 },
  { name: "Đại Thừa Nhị Trọng", exp: 230000 },
  { name: "Đại Thừa Tam Trọng", exp: 260000 },
  { name: "Đại Thừa Tứ Trọng", exp: 290000 },
  { name: "Đại Thừa Ngũ Trọng", exp: 320000 },
  { name: "Đại Thừa Lục Trọng", exp: 350000 },
  { name: "Đại Thừa Thất Trọng", exp: 380000 },
  { name: "Đại Thừa Bát Trọng", exp: 410000 },
  { name: "Đại Thừa Cửu Trọng", exp: 450000 },
  { name: "Độ Kiếp Nhất Trọng", exp: 500000 },
  { name: "Độ Kiếp Nhị Trọng", exp: 550000 },
  { name: "Độ Kiếp Tam Trọng", exp: 600000 },
  { name: "Độ Kiếp Tứ Trọng", exp: 650000 },
  { name: "Độ Kiếp Ngũ Trọng", exp: 700000 },
  { name: "Độ Kiếp Lục Trọng", exp: 750000 },
  { name: "Độ Kiếp Thất Trọng", exp: 800000 },
  { name: "Độ Kiếp Bát Trọng", exp: 850000 },
  { name: "Độ Kiếp Cửu Trọng", exp: 900000 },
  { name: "Tiên Nhân Nhất Trọng", exp: 1000000 },
  { name: "Tiên Nhân Nhị Trọng", exp: 1200000 },
  { name: "Tiên Nhân Tam Trọng", exp: 1400000 },
  { name: "Tiên Nhân Tứ Trọng", exp: 1600000 },
  { name: "Tiên Nhân Ngũ Trọng", exp: 1800000 },
  { name: "Tiên Nhân Lục Trọng", exp: 2000000 },
  { name: "Tiên Nhân Thất Trọng", exp: 2200000 },
  { name: "Tiên Nhân Bát Trọng", exp: 2400000 },
  { name: "Tiên Nhân Cửu Trọng", exp: 2600000 },
  { name: "Chân Tiên Nhất Trọng", exp: 3000000 },
  { name: "Chân Tiên Nhị Trọng", exp: 3500000 },
  { name: "Chân Tiên Tam Trọng", exp: 4000000 },
  { name: "Chân Tiên Tứ Trọng", exp: 4500000 },
  { name: "Chân Tiên Ngũ Trọng", exp: 5000000 },
  { name: "Chân Tiên Lục Trọng", exp: 5500000 },
  { name: "Chân Tiên Thất Trọng", exp: 6000000 },
  { name: "Chân Tiên Bát Trọng", exp: 6500000 },
  { name: "Chân Tiên Cửu Trọng", exp: 7000000 },
  { name: "Kim Tiên Nhất Trọng", exp: 8000000 },
  { name: "Kim Tiên Nhị Trọng", exp: 9000000 },
  { name: "Kim Tiên Tam Trọng", exp: 10000000 },
  { name: "Kim Tiên Tứ Trọng", exp: 11000000 },
  { name: "Kim Tiên Ngũ Trọng", exp: 12000000 },
  { name: "Kim Tiên Lục Trọng", exp: 13000000 },
  { name: "Kim Tiên Thất Trọng", exp: 14000000 },
  { name: "Kim Tiên Bát Trọng", exp: 15000000 },
  { name: "Kim Tiên Cửu Trọng", exp: 16000000 },
  { name: "Thái Ất Nhất Trọng", exp: 20000000 },
  { name: "Thái Ất Nhị Trọng", exp: 24000000 },
  { name: "Thái Ất Tam Trọng", exp: 28000000 },
  { name: "Thái Ất Tứ Trọng", exp: 32000000 },
  { name: "Thái Ất Ngũ Trọng", exp: 36000000 },
  { name: "Thái Ất Lục Trọng", exp: 40000000 },
  { name: "Thái Ất Thất Trọng", exp: 44000000 },
  { name: "Thái Ất Bát Trọng", exp: 48000000 },
  { name: "Thái Ất Cửu Trọng", exp: 52000000 },
  { name: "Đại La Nhất Trọng", exp: 60000000 },
  { name: "Đại La Nhị Trọng", exp: 70000000 },
  { name: "Đại La Tam Trọng", exp: 80000000 },
  { name: "Đại La Tứ Trọng", exp: 90000000 },
  { name: "Đại La Ngũ Trọng", exp: 100000000 },
  { name: "Đại La Lục Trọng", exp: 110000000 },
  { name: "Đại La Thất Trọng", exp: 120000000 },
  { name: "Đại La Bát Trọng", exp: 130000000 },
  { name: "Đại La Cửu Trọng", exp: 140000000 },
  { name: "Hỗn Độn Nhất Trọng", exp: 160000000 },
  { name: "Hỗn Độn Nhị Trọng", exp: 180000000 },
  { name: "Hỗn Độn Tam Trọng", exp: 200000000 },
  { name: "Hỗn Độn Tứ Trọng", exp: 220000000 },
  { name: "Hỗn Độn Ngũ Trọng", exp: 240000000 },
  { name: "Hỗn Độn Lục Trọng", exp: 260000000 },
  { name: "Hỗn Độn Thất Trọng", exp: 280000000 },
  { name: "Hỗn Độn Bát Trọng", exp: 300000000 },
  { name: "Hỗn Độn Cửu Trọng", exp: 320000000 },
  { name: "Chí Tôn Nhất Trọng", exp: 350000000 },
  { name: "Chí Tôn Nhị Trọng", exp: 380000000 },
  { name: "Chí Tôn Tam Trọng", exp: 410000000 },
  { name: "Chí Tôn Tứ Trọng", exp: 440000000 },
  { name: "Chí Tôn Ngũ Trọng", exp: 470000000 },
  { name: "Chí Tôn Lục Trọng", exp: 500000000 },
  { name: "Chí Tôn Thất Trọng", exp: 530000000 },
  { name: "Chí Tôn Bát Trọng", exp: 560000000 },
  { name: "Chí Tôn Cửu Trọng", exp: 600000000 },
  { name: "Thiên Đạo Nhất Trọng", exp: 650000000 },
  { name: "Thiên Đạo Nhị Trọng", exp: 700000000 },
  { name: "Thiên Đạo Tam Trọng", exp: 750000000 },
  { name: "Thiên Đạo Tứ Trọng", exp: 800000000 },
  { name: "Thiên Đạo Ngũ Trọng", exp: 850000000 },
  { name: "Thiên Đạo Lục Trọng", exp: 900000000 },
  { name: "Thiên Đạo Thất Trọng", exp: 950000000 },
  { name: "Thiên Đạo Bát Trọng", exp: 1000000000 },
  { name: "Thiên Đạo Cửu Trọng", exp: 1050000000 },
  { name: "Vô Cực Nhất Trọng", exp: 1100000000 },
  { name: "Vô Cực Nhị Trọng", exp: 1150000000 },
  { name: "Vô Cực Tam Trọng", exp: 1200000000 },
  { name: "Vô Cực Tứ Trọng", exp: 1250000000 },
  { name: "Vô Cực Ngũ Trọng", exp: 1300000000 },
  { name: "Vô Cực Lục Trọng", exp: 1350000000 },
  { name: "Vô Cực Thất Trọng", exp: 1400000000 },
  { name: "Vô Cực Bát Trọng", exp: 1450000000 },
  { name: "Vô Cực Cửu Trọng", exp: 1500000000 },
  { name: "Hư Vô Nhất Trọng", exp: 1600000000 },
  { name: "Hư Vô Nhị Trọng", exp: 1700000000 },
  { name: "Hư Vô Tam Trọng", exp: 1800000000 },
  { name: "Hư Vô Tứ Trọng", exp: 1900000000 },
  { name: "Hư Vô Ngũ Trọng", exp: 2000000000 },
  { name: "Hư Vô Lục Trọng", exp: 2100000000 },
  { name: "Hư Vô Thất Trọng", exp: 2200000000 },
  { name: "Hư Vô Bát Trọng", exp: 2300000000 },
  { name: "Hư Vô Cửu Trọng", exp: 2400000000 },
  { name: "Hồng Mông Nhất Trọng", exp: 2600000000 },
  { name: "Hồng Mông Nhị Trọng", exp: 2800000000 },
  { name: "Hồng Mông Tam Trọng", exp: 3000000000 },
  { name: "Hồng Mông Tứ Trọng", exp: 3200000000 },
  { name: "Hồng Mông Ngũ Trọng", exp: 3400000000 },
  { name: "Hồng Mông Lục Trọng", exp: 3600000000 },
  { name: "Hồng Mông Thất Trọng", exp: 3800000000 },
  { name: "Hồng Mông Bát Trọng", exp: 4000000000 },
  { name: "Hồng Mông Cửu Trọng", exp: 4200000000 },
  { name: "Đạo Tổ Nhất Trọng", exp: 4500000000 },
  { name: "Đạo Tổ Nhị Trọng", exp: 4800000000 },
  { name: "Đạo Tổ Tam Trọng", exp: 5100000000 },
  { name: "Đạo Tổ Tứ Trọng", exp: 5400000000 },
  { name: "Đạo Tổ Ngũ Trọng", exp: 5700000000 },
  { name: "Đạo Tổ Lục Trọng", exp: 6000000000 },
  { name: "Đạo Tổ Thất Trọng", exp: 6300000000 },
  { name: "Đạo Tổ Bát Trọng", exp: 6600000000 },
  { name: "Đạo Tổ Cửu Trọng", exp: 6900000000 },
  { name: "Vô Tận Nhất Trọng", exp: 7500000000 },
  { name: "Vô Tận Nhị Trọng", exp: 8000000000 },
  { name: "Vô Tận Tam Trọng", exp: 8500000000 },
  { name: "Vô Tận Tứ Trọng", exp: 9000000000 },
  { name: "Vô Tận Ngũ Trọng", exp: 9500000000 },
  { name: "Vô Tận Lục Trọng", exp: 10000000000 },
  { name: "Vô Tận Thất Trọng", exp: 10500000000 },
  { name: "Vô Tận Bát Trọng", exp: 11000000000 },
  { name: "Vô Tận Cửu Trọng", exp: 11500000000 },
  { name: "Chân Lý Nhất Trọng", exp: 13000000000 },
  { name: "Chân Lý Nhị Trọng", exp: 13700000000 },
  { name: "Chân Lý Tam Trọng", exp: 14400000000 },
  { name: "Chân Lý Tứ Trọng", exp: 15100000000 },
  { name: "Chân Lý Ngũ Trọng", exp: 15800000000 },
  { name: "Chân Lý Lục Trọng", exp: 16500000000 },
  { name: "Chân Lý Thất Trọng", exp: 17200000000 },
  { name: "Chân Lý Bát Trọng", exp: 17900000000 },
  { name: "Chân Lý Cửu Trọng", exp: 18600000000 },
  { name: "Chưởng Nguyên Nhất Trọng", exp: 20000000000 },
  { name: "Chưởng Nguyên Nhị Trọng", exp: 21000000000 },
  { name: "Chưởng Nguyên Tam Trọng", exp: 22000000000 },
  { name: "Chưởng Nguyên Tứ Trọng", exp: 23000000000 },
  { name: "Chưởng Nguyên Ngũ Trọng", exp: 24000000000 },
  { name: "Chưởng Nguyên Lục Trọng", exp: 25000000000 },
  { name: "Chưởng Nguyên Thất Trọng", exp: 26000000000 },
  { name: "Chưởng Nguyên Bát Trọng", exp: 27000000000 },
  { name: "Chưởng Nguyên Cửu Trọng", exp: 28000000000 },
  { name: "Siêu Thoát Nhất Trọng", exp: 30000000000 },
  { name: "Siêu Thoát Nhị Trọng", exp: 31500000000 },
  { name: "Siêu Thoát Tam Trọng", exp: 33000000000 },
  { name: "Siêu Thoát Tứ Trọng", exp: 34500000000 },
  { name: "Siêu Thoát Ngũ Trọng", exp: 36000000000 },
  { name: "Siêu Thoát Lục Trọng", exp: 37500000000 },
  { name: "Siêu Thoát Thất Trọng", exp: 39000000000 },
  { name: "Siêu Thoát Bát Trọng", exp: 40500000000 },
  { name: "Siêu Thoát Cửu Trọng", exp: 42000000000 }
]

// Công thức tính exp cho cấp độ tiếp theo (gấp 1.2 lần)
export const calculateNextLevelExp = (currentExp) => {
  return Math.floor(currentExp * 1.2)
}

// Lấy thông tin cảnh giới chuyển sinh
export const getReincarnationRealm = (realmId) => {
  return REINCARNATION_REALMS[realmId] || null
}

// Lấy thông tin cảnh giới tu luyện
export const getRealmLevel = (level) => {
  return REALM_LEVELS[level] || null
}