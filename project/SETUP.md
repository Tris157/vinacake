# 🚀 Hướng dẫn Setup nhanh cho Developer

## Checklist cài đặt

### ✅ Bước 1: Kiểm tra môi trường
```bash
node --version    # Cần >= 16.0.0
npm --version     # Cần >= 7.0.0
git --version     # Cần có Git
```

### ✅ Bước 2: Clone và setup
```bash
git clone <repo-url>
cd vinacake-website
npm install
npm run dev
```

### ✅ Bước 3: Mở VS Code
```bash
code .
```

### ✅ Bước 4: Cài Extensions (tự động gợi ý)
VS Code sẽ tự động gợi ý cài các extensions cần thiết từ file `.vscode/extensions.json`

### ✅ Bước 5: Kiểm tra
- Mở `http://localhost:5173`
- Website hiển thị đúng ✅
- Hot reload hoạt động ✅
- Console không có lỗi ✅

## 🔧 Commands thường dùng

```bash
npm run dev      # Chạy development server
npm run build    # Build production
npm run preview  # Preview build
npm run lint     # Check lỗi code
```

## 🎯 Tùy chỉnh nhanh

### Thay thông tin liên hệ:
1. Tìm `0962141646` → Thay số điện thoại
2. Tìm `info@vinacake.com` → Thay email  
3. Tìm `https://zalo.me/0962141646` → Thay Zalo
4. Tìm `123 Đường ABC` → Thay địa chỉ

### Thay hình ảnh:
- Đặt ảnh vào `public/images/`
- Cập nhật URL trong components

### Thay màu sắc:
- Sửa `tailwind.config.js`
- Hoặc thay class `green-600` thành màu khác

## 🚀 Deploy nhanh

### Netlify:
1. `npm run build`
2. Drag & drop thư mục `dist` vào Netlify

### Vercel:
1. `npm i -g vercel`
2. `vercel`

---
**Ready to code! 🎉**