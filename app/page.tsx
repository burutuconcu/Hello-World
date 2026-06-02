/**
 * Home Page Component
 * Đây là trang chính (route: /)
 * File này tương ứng với index.html trong các dự án tĩnh
 */
export default function Home() {
  return (
    <main className="container">
      {/* Header Section - Phần tiêu đề chính */}
      <section className="hero-section">
        {/* Tiêu đề chính */}
        <h1 className="title">Hello, World!</h1>
        
        {/* Đoạn mô tả ngắn */}
        <p className="description">
          Chào mừng bạn đến với website đơn giản được xây dựng bằng Next.js
          và CSS thuần. Đây là một ví dụ về cách tạo giao diện hiện đại
          mà không cần sử dụng Tailwind CSS hay các thư viện UI bên thứ ba.
        </p>
        
        {/* Nút hành động (CTA) - Call to Action */}
        <button className="cta-button">Bắt Đầu</button>
      </section>
      
      {/* Footer - Phần chân trang */}
      <footer className="footer">
        <p>&copy; 2024 Hello World. Tạo bởi Next.js 14+ App Router.</p>
      </footer>
    </main>
  );
}
