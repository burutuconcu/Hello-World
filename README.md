# Hello World Website

Một website đơn giản "Hello World" được xây dựng bằng **Next.js 14+** với **App Router** và **CSS thuần** (pure CSS).

## 🎯 Tính năng

- ✅ Next.js 14+ với App Router
- ✅ TypeScript support
- ✅ CSS thuần (không sử dụng Tailwind hay CSS-in-JS)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ CSS Variables cho theme management
- ✅ Hiệu ứng động (fade-in, hover effects)
- ✅ Accessibility support (prefers-reduced-motion)
- ✅ SEO optimized
- ✅ Dark mode support

## 📁 Cấu trúc Dự án

```
.
├── app/
│   ├── page.tsx              # Trang chính (route: /)
│   ├── layout.tsx            # Layout gốc
│   └── globals.css           # CSS toàn cục
├── public/                   # Tệp tĩnh (hình ảnh, font...)
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── next.config.js            # Next.js config
├── .gitignore                # Git ignore
└── README.md                 # File này
```

## 📝 Giải thích các File

### `package.json`
- Danh sách tất cả các dependencies của dự án
- Scripts cho dev, build, start, và lint
- Sử dụng Next.js 14+, React 18, và TypeScript 5+

### `tsconfig.json`
- Cấu hình TypeScript
- Quy định target ES2020, JSX preserve, strict mode
- Path alias `@/*` cho imports sạch

### `next.config.js`
- Cấu hình Next.js
- React Strict Mode bật để phát hiện lỗi

### `app/layout.tsx`
- Root layout cho toàn bộ ứng dụng
- Chứa metadata cho SEO
- Cấu trúc HTML cơ bản (html, head, body)

### `app/page.tsx`
- Trang chính (route `/`)
- Nội dung: tiêu đề "Hello, World!", mô tả, và nút CTA
- File này tương ứng với `index.html` trong dự án tĩnh

### `app/globals.css`
- CSS toàn cục cho toàn bộ website
- **CSS Variables**: định nghĩa màu sắc, font, spacing, shadow...
- **Reset & Base Styles**: reset CSS mặc định
- **Layout Styles**: style cho container, hero section, button, footer
- **Responsive Design**: media queries cho tablet và mobile
- **Accessibility**: support dark mode và prefers-reduced-motion
- **Animations**: fade-in, float effects

## 🚀 Cài đặt và Chạy

### 1. Clone Repository
```bash
git clone https://github.com/burutuconcu/Hello-World.git
cd Hello-World
```

### 2. Cài đặt Dependencies
```bash
npm install
# hoặc
yarn install
# hoặc
pnpm install
```

### 3. Chạy Development Server
```bash
npm run dev
# hoặc
yarn dev
# hoặc
pnpm dev
```

Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt để xem kết quả.

### 4. Build cho Production
```bash
npm run build
npm start
```

### 5. Linting
```bash
npm run lint
```

## 🎨 CSS Design Details

### CSS Variables Sử dụng

#### Màu sắc (Colors)
```css
--color-primary: #2563eb        /* Xanh dương chính */
--color-primary-dark: #1e40af   /* Xanh dương đậm */
--color-secondary: #f59e0b      /* Cam vàng */
--color-text-dark: #1f2937      /* Text đậm */
```

#### Font Sizes
```css
--font-size-base: 1rem          /* 16px */
--font-size-lg: 1.125rem        /* 18px */
--font-size-5xl: 3rem           /* 48px */
```

#### Spacing
```css
--spacing-md: 1rem              /* 16px */
--spacing-lg: 1.5rem            /* 24px */
--spacing-2xl: 2rem             /* 32px */
```

### Responsive Breakpoints

- **Desktop**: > 768px (mặc định)
- **Tablet**: ≤ 768px (điều chỉnh font size)
- **Mobile**: ≤ 480px (giảm kích thước, padding)

### Hiệu ứng

1. **Fade-in Animation**: Tiêu đề và nội dung fade-in khi trang load
2. **Hover Effect**: Button hover → translate up + shadow tăng
3. **Active State**: Button active → transform về vị trí cũ
4. **Background Animation**: Pattern động float 20s

## 🔧 Tùy chỉnh

### Đổi màu chủ đề

Chỉnh sửa CSS variables trong `app/globals.css`:

```css
:root {
  --color-primary: #your-color;
  --color-secondary: #your-color;
  /* ... */
}
```

### Thêm font custom

1. Download font file
2. Thêm vào `public/fonts/`
3. Import trong `globals.css`:

```css
@font-face {
  font-family: 'CustomFont';
  src: url('/fonts/font.woff2') format('woff2');
}
```

### Thêm page mới

Tạo file `app/about/page.tsx`:

```tsx
export default function About() {
  return <div>About page</div>;
}
```

## 📱 Browser Support

- Chrome/Edge: Latest
- Firefox: Latest
- Safari: Latest (iOS 12+)
- Mobile browsers: Latest versions

## ♿ Accessibility

- Semantic HTML5 structure
- Proper heading hierarchy (h1, h2, h3...)
- Color contrast: WCAG AA compliant
- `prefers-reduced-motion`: Support cho người dễ bị chóng mặt
- Keyboard navigation: Fully supported

## 📊 Performance

- Lightweight CSS (~3KB)
- No external dependencies (chỉ Next.js + React)
- Fast initial load
- Optimized for Core Web Vitals

## 🔒 Security

- No XSS vulnerabilities
- No eval() or innerHTML
- Safe dependency versions
- Next.js built-in security features

## 📄 License

MIT License - Sử dụng tự do

## 👨‍💻 Author

Burutuconcu - 2024

## 🤝 Contributing

Welcome to contribute! Fork, create a branch, commit changes, push, và tạo Pull Request.

## 📞 Support

Nếu có vấn đề, tạo GitHub Issue hoặc liên hệ tác giả.

---

**Happy Coding! 🚀**
