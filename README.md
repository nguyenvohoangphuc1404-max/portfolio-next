
# Portfolio v3 – Next.js

**Sinh viên:** Nguyễn Võ Hoàng Phúc

**Môn học:** PHY10615 – Phát triển ứng dụng web

**Bài tập:** BT4 – Portfolio v3

## Giới thiệu

Portfolio cá nhân giới thiệu 9 dự án học tập và nghiên cứu
thuộc các lĩnh vực Vật lý, Quang học, IoT, Tự động hóa,
AI và Phát triển Web.

Giao diện HP.DEV hỗ trợ chế độ sáng/tối và responsive
trên máy tính, máy tính bảng và điện thoại.

## Công nghệ sử dụng

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui (Radix)
- next-themes

## Sơ đồ Route

- `/`: Trang chủ
- `/about`: Giới thiệu bản thân, kỹ năng và nghiên cứu
- `/projects`: Danh sách 9 dự án
- `/projects/[slug]`: Chi tiết từng dự án
- Route không tồn tại: Trang 404

## Server và Client Component

### Server Component

- RootLayout: Hiển thị Navbar, Footer và bố cục chung.
- HomePage: Hiển thị nội dung trang chủ.
- AboutPage: Hiển thị thông tin cá nhân và kỹ năng.
- ProjectsPage: Đọc dữ liệu và tạo danh sách dự án.
- ProjectPage: Truy xuất dữ liệu theo slug và tạo metadata.
- ProjectCard: Hiển thị thông tin và hình ảnh dự án.

Các component trên sử dụng Server Component vì chủ yếu
hiển thị nội dung và xử lý dữ liệu, không cần state
hoặc sự kiện tương tác trực tiếp trên trình duyệt.

### Client Component

- TagFilter: Sử dụng useState và onClick để lọc dự án.
- ProjectDialog: Mở và đóng hộp thoại xem nhanh.
- ThemeProvider: Quản lý giao diện sáng/tối.
- ThemeToggle: Sử dụng useTheme để chuyển đổi giao diện.

ProjectsPage tạo ProjectCard trên server rồi truyền
các thẻ đã render dưới dạng ReactNode cho TagFilter.

Chỉ sử dụng 'use client' tại các component cần tương tác.

## Tính năng

- Danh sách 9 dự án có hình ảnh minh họa.
- Lọc dự án theo lĩnh vực chuyên môn.
- Xem nhanh dự án bằng Dialog.
- Xem chi tiết dự án thông qua Dynamic Route.
- Chuyển đổi giao diện sáng/tối.
- Giao diện responsive.
- Xử lý trang không tồn tại bằng notFound().

## SEO và Accessibility

- Metadata riêng cho từng trang.
- generateMetadata cho route động.
- Title và description riêng cho từng dự án.
- next/image hỗ trợ tối ưu hình ảnh.
- Sử dụng HTML semantic, alt, aria-label và aria-pressed.
- Xử lý dự án không tồn tại bằng notFound().

## Hướng dẫn chạy

Cài đặt thư viện:

npm ci

Chạy môi trường phát triển:

npm run dev

Truy cập http://localhost:3000.

## Kiểm tra

npm run lint

npm run build

## Kết quả Lighthouse

Kết quả đo trên phiên bản trước khi nâng cấp giao diện:

| Tiêu chí | Điểm |
|---|---:|
| Performance | 84 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 100 |

Phiên bản hiện tại cần được đo lại trên Vercel Production.

## Cấu hình triển khai

- Framework: Next.js.
- Nền tảng triển khai: Vercel.
- Nhánh triển khai: main.
- Install Command: npm ci.
- Build Command: npm run build.

## Nâng cấp giao diện

Giao diện HP.DEV được phát triển dựa trên thiết kế
Portfolio React tuần 6, giữ lại 9 dự án nổi bật
và hình ảnh minh họa tương ứng.

Các component được xây dựng theo thiết kế tham chiếu.
Chưa xác minh việc tái sử dụng mã nguồn nguyên bản
của tuần 6.

## Liên kết nộp bài

- GitHub: https://github.com/nguyenvohoangphuc1404-max/portfolio-next
- Vercel Production: https://portfolio-next-tau-three.vercel.app
