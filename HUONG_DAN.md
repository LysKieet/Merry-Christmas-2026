# 🎄 Hướng Dẫn Chỉnh Sửa & Đưa Trang Web Giáng Sinh 2026 Lên Mạng

Chúc mừng bạn đã có sẵn bộ mã nguồn trang web chúc mừng Giáng Sinh 2026 hoàn chỉnh, chạy thuần bằng HTML/CSS/JS và không cần cài đặt công cụ phức tạp. Dưới đây là hướng dẫn từng bước cực kỳ đơn giản để bạn cá nhân hóa và gửi link cho bạn gái.

---

## 1. Cấu trúc thư mục dự án

```text
christmas-2026-gift/
├── index.html          # Cấu trúc chính của trang web
├── HUONG_DAN.md        # File hướng dẫn bạn đang đọc
├── css/
│   └── style.css       # Giao diện, màu sắc và hiệu ứng
├── js/
│   ├── config.js       # 👉 FILE CHÍNH ĐỂ BẠN SỬA TÊN, LỜI CHÚC, ẢNH, NHẠC, VOUCHER
│   └── main.js         # Xử lý tuyết rơi, đếm ngược, mở thư, lightbox, quà tặng
└── assets/
    ├── images/         # Chứa 6 ảnh kỷ niệm (Polaroid)
    └── music/          # Chứa file nhạc nền Giáng Sinh (.mp3)
```

---

## 2. Cách thay tên, ngày yêu nhau, bức thư & voucher

1. Mở file **`js/config.js`** bằng Notepad, VS Code hoặc bất kỳ trình soạn thảo văn bản nào.
2. Sửa các dòng ở phần đầu file:
   ```js
   recipientName: "Minh Anh",           // Đổi thành tên hoặc biệt danh bạn gái
   senderName: "Tuấn",                  // Đổi thành tên hoặc biệt danh của bạn
   loveStartDate: "2024-05-14",         // Ngày bắt đầu yêu nhau (Năm-Tháng-Ngày)
   christmasDate: "2026-12-25T00:00:00", // Thời điểm đếm ngược đến Giáng Sinh
   ```
3. Kéo xuống mục **`letter`** để sửa nội dung **4 đoạn thư** trong `paragraphs: [ ... ]`.
4. Kéo xuống mục **`vouchers`** để sửa tên và lời nhắn trên **4 hộp quà bí mật**.
5. Lưu file (`Ctrl + S`).

> **Lưu ý:** Luôn giữ nguyên cặp dấu ngoặc kép `"..."` và dấu phẩy `,` ở cuối mỗi dòng để web không bị lỗi cú pháp nhé!

---

## 3. Cách thay 6 ảnh kỷ niệm thật của hai đứa

Hiện tại thư mục `assets/images/` đang có 6 ảnh minh họa (`memory-1.svg` đến `memory-6.svg`). Để dùng ảnh thật:

1. Chọn **6 tấm ảnh đẹp nhất** của hai bạn (nên dùng ảnh vuông hoặc ngang/dọc rõ nét, đuôi `.jpg`, `.jpeg`, `.png` hoặc `.webp`).
2. Chép 6 ảnh đó vào thư mục **`assets/images/`** (ví dụ đặt tên là `anh-1.jpg`, `anh-2.jpg`, ..., `anh-6.jpg`).
3. Mở file **`js/config.js`**, tìm tới mục **`memories`** và sửa lại `image`, `date`, `caption`:
   ```js
   {
     image: "assets/images/anh-1.jpg",
     date: "14 • 05 • 2024",
     caption: "Ngày tụi mình đi dạo lần đầu tiên",
     alt: "Ảnh kỷ niệm 1"
   },
   ```
   *(Mẹo nhỏ: nếu ảnh chụp từ điện thoại nặng > 3MB, bạn có thể nén nhẹ qua [squoosh.app](https://squoosh.app) hoặc [tinypng.com](https://tinypng.com) để bạn gái mở trên 4G/Wi-Fi cực nhanh).*

---

## 4. Cách thay bài nhạc nền Giáng Sinh yêu thích

Trang web đã đi kèm sẵn một bản nhạc hộp nhạc *"Silent Night"* nhẹ nhàng tại `assets/music/christmas-melody.mp3`. Nếu muốn đổi sang bài hát kỷ niệm của hai đứa:

1. Chuẩn bị file nhạc định dạng **`.mp3`** (ví dụ `all-i-want-for-christmas.mp3` hoặc `bai-hat-cua-chung-ta.mp3`).
2. Chép file đó vào thư mục **`assets/music/`**.
3. Mở file **`js/config.js`**, tìm mục **`music`** và cập nhật:
   ```js
   music: {
     src: "assets/music/bai-hat-cua-chung-ta.mp3",
     title: "Tên bài hát của hai đứa",
     artist: "Tên ca sĩ",
     volume: 0.45 // Mức âm lượng từ 0.1 đến 1.0
   },
   ```

---

## 5. Cách xem trước ngay trên máy tính

- Bạn có thể nhấn đúp trực tiếp vào file **`index.html`** để mở bằng Chrome/Edge.
- Hoặc nếu muốn chạy chuẩn như trên mạng, mở Terminal/PowerShell trong thư mục `christmas-2026-gift` và gõ:
  ```bash
  python -m http.server 8080
  ```
  Sau đó mở trình duyệt vào `http://localhost:8080`.

---

## 6. Cách đăng web lên mạng miễn phí để gửi link cho bạn gái

### Cách 1: Dùng Netlify Drop (Nhanh nhất — chỉ mất 30 giây, không cần biết Git)
1. Truy cập [app.netlify.com/drop](https://app.netlify.com/drop) và đăng nhập miễn phí (bằng Google hoặc GitHub).
2. Kéo nguyên thư mục **`christmas-2026-gift`** thả vào khung trình duyệt.
3. Chờ vài giây, Netlify sẽ cấp cho bạn một đường link `https://....netlify.app`. Bạn có thể vào **Site configuration → Change site name** để đổi thành tên dễ thương như `christmas-for-minh-anh.netlify.app` rồi gửi cho bạn gái!

### Cách 2: Dùng Vercel
1. Truy cập [vercel.com](https://vercel.com) và đăng nhập.
2. Đưa thư mục lên một repository GitHub (có thể để chế độ Private để giữ riêng tư), chọn **Add New Project → Import** repo đó → bấm **Deploy** (không cần chỉnh Build Command).

### Cách 3: Dùng GitHub Pages (Hoàn toàn miễn phí, ổn định lâu dài)
1. Tạo repository mới trên GitHub và tải toàn bộ các file bên trong `christmas-2026-gift` lên nhánh `main` (đảm bảo `index.html` nằm ở thư mục gốc của repo).
2. Vào **Settings → Pages → Source**, chọn nhánh **`main`** và thư mục **`/ (root)`** → bấm **Save**.
3. Sau 1–2 phút, trang web sẽ hoạt động tại `https://<ten-github-cua-ban>.github.io/<ten-repo>/`.

---

Chúc hai bạn có một mùa Giáng Sinh 2026 thật ấm áp, ngọt ngào và đáng nhớ! 🎄✨
