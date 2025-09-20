# Vinacake - Website Bánh Chưng, Bánh Tét, Củ Kiệu Truyền Thống

Website giới thiệu và bán hàng online cho các sản phẩm bánh chưng, bánh tét, củ kiệu truyền thống Việt Nam.

## 🚀 Tính năng

- **Responsive Design**: Tương thích với mọi thiết bị (desktop, tablet, mobile)
- **Modern UI/UX**: Giao diện đẹp mắt, hiện đại với Tailwind CSS
- **SEO Optimized**: Tối ưu hóa cho công cụ tìm kiếm
- **Fast Loading**: Tốc độ tải nhanh với Vite
- **Interactive**: Các hiệu ứng hover, animation mượt mà

## 🛠️ Công nghệ sử dụng

- **React 18** - Thư viện JavaScript UI
- **TypeScript** - Ngôn ngữ lập trình có kiểu dữ liệu
- **Tailwind CSS** - Framework CSS utility-first
- **Vite** - Build tool và dev server nhanh
- **Lucide React** - Thư viện icon đẹp

## 📋 Yêu cầu hệ thống

Trước khi bắt đầu, hãy đảm bảo máy tính của bạn đã cài đặt:

### 1. Node.js (Bắt buộc)
- **Phiên bản**: Node.js 16.0.0 trở lên (khuyến nghị 18.x hoặc 20.x)
- **Tải về**: [https://nodejs.org/](https://nodejs.org/)
- **Kiểm tra**: Mở Terminal/Command Prompt và chạy:
  ```bash
  node --version
  npm --version
  ```

### 2. Git (Bắt buộc)
- **Tải về**: [https://git-scm.com/](https://git-scm.com/)
- **Kiểm tra**: 
  ```bash
  git --version
  ```

### 3. Visual Studio Code (Khuyến nghị)
- **Tải về**: [https://code.visualstudio.com/](https://code.visualstudio.com/)

### 4. Extensions VS Code (Khuyến nghị)
Cài đặt các extension sau trong VS Code:
- **ES7+ React/Redux/React-Native snippets** - Snippets cho React
- **Tailwind CSS IntelliSense** - Autocomplete cho Tailwind
- **TypeScript Importer** - Auto import TypeScript
- **Prettier - Code formatter** - Format code tự động
- **Auto Rename Tag** - Rename tag HTML tự động
- **Bracket Pair Colorizer** - Màu sắc cho brackets
- **GitLens** - Git integration nâng cao

## 📦 Hướng dẫn cài đặt và chạy dự án

### Bước 1: Clone dự án về máy
```bash
# Clone repository (thay <repository-url> bằng URL thực của repo)
git clone <repository-url>

# Hoặc nếu tải file ZIP, giải nén và mở Terminal tại thư mục đó
cd vinacake-website
```

### Bước 2: Mở dự án trong VS Code
```bash
# Mở VS Code từ Terminal
code .

# Hoặc mở VS Code và chọn File > Open Folder > chọn thư mục dự án
```

### Bước 3: Cài đặt dependencies
Mở Terminal trong VS Code (Ctrl + ` hoặc View > Terminal) và chạy:

```bash
# Cài đặt tất cả packages cần thiết
npm install

# Hoặc sử dụng yarn nếu bạn thích
yarn install
```

### Bước 4: Chạy development server
```bash
# Khởi động server phát triển
npm run dev

# Hoặc với yarn
yarn dev
```

### Bước 5: Mở website
- Mở trình duyệt và truy cập: `http://localhost:5173`
- Website sẽ tự động reload khi bạn thay đổi code

## 🔧 Scripts có sẵn

```bash
# Chạy development server
npm run dev

# Build cho production
npm run build

# Preview bản build
npm run preview

# Lint code (kiểm tra lỗi)
npm run lint
```

## 📁 Cấu trúc thư mục

```
vinacake-website/
├── public/                 # Static files
│   ├── vite.svg           # Favicon
│   └── _redirects         # Netlify redirects
├── src/                   # Source code
│   ├── components/        # React components
│   │   ├── Header.tsx     # Header và navigation
│   │   ├── Hero.tsx       # Section hero/banner
│   │   ├── About.tsx      # Giới thiệu công ty
│   │   ├── Products.tsx   # Danh sách sản phẩm
│   │   ├── Pricing.tsx    # Bảng giá
│   │   ├── Contact.tsx    # Thông tin liên hệ
│   │   └── Footer.tsx     # Footer
│   ├── App.tsx            # Component chính
│   ├── main.tsx           # Entry point
│   ├── index.css          # CSS chính (Tailwind)
│   └── vite-env.d.ts      # TypeScript definitions
├── index.html             # HTML template
├── package.json           # Dependencies và scripts
├── tailwind.config.js     # Cấu hình Tailwind CSS
├── tsconfig.json          # Cấu hình TypeScript
├── vite.config.ts         # Cấu hình Vite
└── README.md              # File này
```

## 🎨 Tùy chỉnh website

### 1. Thay đổi thông tin liên hệ
Tìm và thay đổi các thông tin sau trong code:

**Số điện thoại**: Tìm `0123456789` và `0123.456.789`
**Số điện thoại**: Tìm `0962141646` và `0962.141.646`
**Email**: Tìm `info@vinacake.com`
**Zalo**: Tìm `https://zalo.me/0962141646`
**Địa chỉ**: Tìm `123 Đường ABC, Quận 1`

### 2. Thay đổi hình ảnh
Thay thế các URL hình ảnh từ Pexels bằng hình ảnh của bạn:
- Đặt hình ảnh vào thư mục `public/images/`
- Cập nhật đường dẫn trong các component

### 3. Thay đổi màu sắc
Chỉnh sửa file `tailwind.config.js` để thay đổi color scheme:
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
        secondary: '#your-color',
      }
    }
  }
}
```

### 4. Thay đổi nội dung
Chỉnh sửa các file component trong thư mục `src/components/`

## 🚀 Deploy lên hosting

### 1. Netlify (Miễn phí)
```bash
# Build dự án
npm run build

# Upload thư mục 'dist' lên Netlify
# Hoặc connect với Git repository
```

### 2. Vercel (Miễn phí)
```bash
# Cài đặt Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### 3. GitHub Pages
```bash
# Cài đặt gh-pages
npm install --save-dev gh-pages

# Thêm script vào package.json
"deploy": "gh-pages -d dist"

# Deploy
npm run build && npm run deploy
```

## 🔗 Cập nhật liên kết quan trọng

Trước khi deploy, hãy cập nhật:

1. **Zalo**: Thay `https://zalo.me/0987654321` bằng link Zalo thật
2. **Facebook**: Thay `https://facebook.com/vinacake` bằng page Facebook
3. **Instagram**: Thay `https://instagram.com/vinacake` bằng Instagram
4. **Số điện thoại**: Thay tất cả số điện thoại mẫu
5. **Email**: Thay tất cả email mẫu
6. **Địa chỉ**: Cập nhật địa chỉ thật

## 🐛 Troubleshooting (Khắc phục sự cố)

### Lỗi "npm command not found"
- Cài đặt lại Node.js từ [nodejs.org](https://nodejs.org/)
- Restart Terminal/VS Code

### Lỗi "Permission denied"
```bash
# Trên macOS/Linux
sudo npm install

# Hoặc sử dụng yarn
npm install -g yarn
yarn install
```

### Lỗi port đã được sử dụng
```bash
# Thay đổi port trong vite.config.ts
server: {
  port: 3000, // Thay đổi port khác
}
```

### Website không hiển thị đúng
- Xóa cache trình duyệt (Ctrl + F5)
- Kiểm tra Console trong Developer Tools (F12)

## 📱 Responsive Testing

Test website trên các kích thước màn hình:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

Sử dụng Developer Tools (F12) > Toggle Device Toolbar để test.

## 📞 Hỗ trợ

Nếu gặp vấn đề khi setup:

1. **Kiểm tra lại yêu cầu hệ thống**
2. **Đọc lại hướng dẫn từng bước**
3. **Tìm kiếm lỗi trên Google/Stack Overflow**
4. **Liên hệ hỗ trợ**:
   - Email: developer@example.com
   - Phone: 0962.141.646

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết.

---

**🎉 Chúc bạn thành công với website Vinacake!**

**Lưu ý quan trọng**: 
- Nhớ cập nhật tất cả thông tin liên hệ, hình ảnh và nội dung cho phù hợp với doanh nghiệp thực tế
- Test kỹ trên mobile trước khi deploy
- Backup code thường xuyên