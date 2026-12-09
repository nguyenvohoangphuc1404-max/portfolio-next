# Portfolio v3 – Next.js

**Sinh viên:** Nguyễn Võ Hoàng Phúc

**Môn học:** PHY10615 – Phát triển ứng dụng web

**Bài tập:** BT4 – Portfolio v3

## Công nghệ sử dụng

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui (Radix)
- next-themes

## Sơ đồ Route

- `/`: Trang chủ
- `/about`: Giới thiệu bản thân
- `/projects`: Danh sách dự án
- `/projects/[slug]`: Chi tiết dự án
- Route không tồn tại: Trang 404

## Server và Client Component

RootLayout, HomePage, AboutPage, ProjectsPage và ProjectPage sử dụng Server Component vì chủ yếu hiển thị nội dung và xử lý dữ liệu.

TagFilter sử dụng Client Component vì cần useState và sự kiện onClick để lọc danh sách dự án.

ThemeProvider và ThemeToggle sử dụng Client Component để quản lý chế độ sáng/tối và sử dụng hook useTheme.

Dialog sử dụng tương tác phía client để mở và đóng hộp thoại.

## SEO và Accessibility

- Metadata riêng cho từng trang.
- generateMetadata cho route động.
- next/image hỗ trợ tối ưu hình ảnh.
- Sử dụng HTML semantic, alt, aria-label và aria-pressed.
- Sử dụng notFound() để xử lý dự án không tồn tại.

## Hướng dẫn chạy

`npm ci`

`npm run dev`

Truy cập http://localhost:3000.

## Kiểm tra

`npm run lint`

`npm run build`

## Kết quả Lighthouse

- SEO: Chưa đo.
- Accessibility: Chưa đo.

## Liên kết nộp bài

- GitHub: https://github.com/nguyenvohoangphuc1404-max/portfolio-next
- Vercel Production (cần kiểm tra lại sau bản sửa lỗi): https://portfolio-next-tau-three.vercel.app

## Cấu hình triển khai

`vercel.json` chỉ định Next.js, dùng `npm ci` và `npm run build`, không chỉ định thư mục đầu ra riêng. Không sử dụng static export để giữ chức năng tối ưu ảnh mặc định của Next.js. Sau khi push lên main, kiểm tra deployment mới và truy cập tên miền Production. Nếu còn 404 trên trang chủ, kiểm tra Build Logs và Resources của bản triển khai mới.

Kết quả lint/build, Lighthouse và HTTP status của bản sửa này cần kiểm chứng thực tế trước khi nộp.
