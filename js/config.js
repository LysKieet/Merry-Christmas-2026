/**
 * ============================================================================
 * CẤU HÌNH CÁ NHÂN HÓA - CHRISTMAS DAY 2026
 * ============================================================================
 * Bạn chỉ cần sửa các thông tin trong file này để cá nhân hóa toàn bộ trang web.
 * Lưu ý: Giữ nguyên dấu ngoặc kép "..." và dấu phẩy ở cuối mỗi dòng.
 */

window.CHRISTMAS_CONFIG = {
  // 1. Thông tin cơ bản của hai bạn
  recipientName: "my love",                // Tên hoặc biệt danh bạn gái (vd: "Công chúa nhỏ", "Minh Anh")
  senderName: "người bạn trai yêu dấu",    // Tên hoặc biệt danh của bạn (vd: "Anh yêu", "Tuấn")
  loveStartDate: "2026-12-05",             // Ngày bắt đầu yêu nhau (định dạng YYYY-MM-DD)
  christmasDate: "2026-12-25T00:00:00",    // Thời điểm đếm ngược đến Giáng Sinh 25/12/2026

  // 2. Màn hình mở đầu (Gift Gate)
  welcome: {
    eyebrow: "Christmas Eve • 25.12.2026",
    messageTemplate: "Gửi {recipientName}, có một món quà Giáng Sinh nhỏ dành riêng cho Uyên...",
    buttonText: "Mở quà ngay 🎄",
    subNote: "Nhớ bật loa nhẹ một chút để nghe giai điệu Giáng Sinh nhé"
  },

  // 3. Màn hình chính (Hero Section)
  hero: {
    badge: "Cozy Winter Romance • 2026",
    titleTemplate: "Merry Christmas, {recipientName} ❤️",
    subtitle: "Ngoài kia trời cuối đông có thể hơi lạnh, nhưng mong góc nhỏ này sẽ giữ cho Uyên một mùa Giáng Sinh thật ấm áp và dịu dàng.",
    countdownTitle: "Đếm ngược đến Giáng Sinh 25/12/2026",
    christmasPassedTitle: "Chúc Mừng Giáng Sinh An Lành!",
    christmasPassedSub: "Chúc công chúa của anh một mùa Noel trọn vẹn yêu thương.",
    loveCounterTemplate: "Chúng ta đã bên nhau {days} ngày",
    scrollHint: "Cuộn xuống để mở lá thư của Kiet"
  },

  // 4. Bức thư Giáng Sinh tương tác (Interactive Love Letter)
  letter: {
    sectionEyebrow: "A Note Under The Tree",
    sectionTitle: "Đôi Dòng Gửi Uyên Mùa Đông Này",
    sectionSubtitle: "Một lá thư nhỏ Kiet viết riêng cho Uyên trong không khí se lạnh của những ngày cuối năm.",
    sealMonogram: "♥",
    hintText: "Chạm vào dấu sáp đỏ để mở thư",
    closeButtonText: "Gấp lại phong thư",
    dateLabel: "Đêm Giáng Sinh, 25 tháng 12 năm 2026",
    salutationTemplate: "Gửi {recipientName},",
    paragraphs: [
      "Đây là mùa Giáng Sinh đôi mình được ở cạnh nhau ha! Nhìn lại quãng thời gian từ những ngày đầu còn nhắn tin thâu đêm đến tận bây giờ, điều Kiệt thấy may mắn nhất không phải là những dịp thật lớn lao, mà là có Uyên trong từng khoảnh khắc bình dị mỗi ngày.",
      "Cảm ơn Uyên vì đã luôn kiên nhẫn, dịu dàng và mang đến cho Kiet cảm giác bình yên mỗi khi mệt mỏi. Chỉ cần một tin nhắn hỏi thăm của Uyên, một cái nắm tay lúc tan học, hay tiếng cười của Uyên khi kể chuyện vu vơ cũng đủ làm cả ngày dài trở nên nhẹ nhàng hơn rất nhiều.",
      "Giáng Sinh năm nay, Kiệt không mong điều gì quá xa xôi. Chỉ mong Uyên luôn khỏe mạnh, bình an luôn giữ được nụ cười rạng rỡ thật lòng (uyen chắc cũng biết mà! Uyên đẹp nhát khi mỉm cười đó), và mọi điều tốt đẹp nhất sẽ luôn tìm đến bên Uyên.",
      "Cảm ơn Uyên đã đồng hành cùng Kiet suốt thời gian qua. Hy vọng Giáng Sinh năm nay, năm sau, và thật nhiều mùa đông sau nữa, người bên cạnh Uyên vẫn luôn là Kiệt.",
      "Wish all the best things for you, my love"
    ],
    closing: "Thương Uyên thật nhiều,",
    signatureTemplate: "{senderName} của Uyên"
  },

  // 5. Góc Kỷ Niệm (Polaroid Memory Gallery - 6 tấm ảnh)
  // Để thay bằng ảnh thật: chép ảnh vào thư mục assets/images/ rồi đổi đường dẫn bên dưới.
  memoriesSection: {
    eyebrow: "Our Polaroid Moments",
    title: "Góc Kỷ Niệm Của Hai Đứa",
    subtitle: "Bấm vào từng tấm ảnh để xem rõ hơn những khoảnh khắc toi luôn trân trọng và khắc ghi .",
    mobileSwipeHint: "Vuốt ngang để xem thêm kỷ niệm →"
  },
  memories: [
    {
      image: "assets/images/anh-1.jpg",
      date: "20 • 10 • 2026",
      caption: "Món quà đầu tiên, cũng là chiếc ảnh đầu tiên của 2 chúng ta",
      alt: "Chiếc ảnh đầu tiên của 2 ngườiii"
    },
    {
      image: "assets/images/anh-2.jpg",
      date: "02 • 11 • 2026",
      caption: "Đi concert cùng lớp nha! Thật ra dưa sạc để tý được đứng cạnh Uyen mà k thấy đâu T_T",
      alt: "Đi concert cùng lớp nha"
    },
    {
      image: "assets/images/anh-4.jpg",
      date: "22 • 01 • 2025",
      caption: "Đố biết đi đâu, những ngày làm cốt cuối cùng trong năm",
      alt: "Đi Hà Nộii"
    },
    {
      image: "assets/images/anh-3.jpg",
      date: "28 • 11 • 2026",
      caption: "Không nghĩ là mình hợp đôi và đôi mình nổ cả lớp đến thế!",
      alt: "bị cả lớp gán ghép, toi cũng ạ!"
    },
    {
      image: "assets/images/anh-5.jpg",
      date: "20 • 12 • 2025",
      caption: "Lần đầu đi date ở bờ hồ, cũng là nơi ghi trọn tiếng yêu đầu tiên mà kiệt thật lòng nói ra với Uyen ở ngoài đời ",
      alt: "Lần đầu đi date ở bờ hồ đóa"
    },
    {
      image: "assets/images/anh-7.jpg",
      date: "25 • 12 • 2026",
      caption: "Ngày cuối date ở cơ sở 3, lieuuyenconnhohong? Kietmuonyeuuyennhieuhonquatungngay",
      alt: "Dạo bước cùng nhau trước khi về cs1 trước Giáng Sinh"
    }
  ],

  // 6. Hộp Quà Bí Mật (Interactive Christmas Vouchers)
  vouchersSection: {
    eyebrow: "Special Little Surprises",
    title: "Hộp Quà Bí Mật Dành Cho Uyênnn",
    subtitle: "Mỗi hộp quà là một tấm vé nhỏ có hiệu lực bất cứ khi nào em muốn sử dụng. Hãy mở từng hộp nhé!"
  },
  vouchers: [
    {
      id: "voucher-food",
      boxLabel: "Hộp quà #1",
      tag: "Đặc quyền ẩm thực",
      title: "Voucher 1 Món Ăn Mà Uyên Thích",
      description: "Uyên chỉ việc chọn món Uyen đang thèm nhất, mọi thứ còn lại cứ để Kiệt chuẩn bị.",
      icon: "🍽️"
    },
    {
      id: "voucher-hug",
      boxLabel: "Hộp quà #2",
      tag: "Không giới hạn thời gian",
      title: "Voucher 1 Cái Ôm Thật Chặt",
      description: "Có thể quy đổi ngay lập tức bất cứ khi nào Uyên thấy mệt, hơi lạnh hoặc chỉ muốn được vỗ về.",
      icon: "🤍"
    },
    {
      id: "voucher-movie",
      boxLabel: "Hộp quà #3",
      tag: "Tràng vỗ tay",
      title: "Voucher 1 Tràng Vỗ Tay ",
      description: "Được nghe Kiệt vỗ tay cả buổi mà không mất tiềnnn.",
      icon: "🎬"
    },
    {
      id: "voucher-wish",
      boxLabel: "Hộp quà #4",
      tag: "Thẻ vàng đặc biệt",
      title: "Voucher 1 Điều Ước Bất Kỳ",
      description: "Một điều ước bí mật của riêng Uyên trong mùa Giáng Sinh này — Kiệt hứa sẽ cố gắng thực hiện trọn vẹn.",
      icon: "✨"
    }
  ],

  // 7. Trình phát nhạc nền (Floating Music Player)
  // Bạn có thể tải bài hát mp3 yêu thích bỏ vào thư mục assets/music/ rồi sửa lại đường dẫn src ở đây.
  music: {
    src: "assets/music/christmas-melody.mp3",
    title: "Silent Night (Music Box)",
    artist: "Giai điệu Giáng Sinh",
    volume: 0.45
  },

  // 8. Chân trang (Footer)
  footer: {
    textTemplate: "Made with all my love for {recipientName} • Christmas 2026",
    subtext: "Chúc em yêu một mùa Giáng Sinh an lành, ấm áp và luôn mỉm cười thật tươi."
  }
};
