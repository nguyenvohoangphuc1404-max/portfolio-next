# AI_LOG – Portfolio v3

## Ngày 09/12/2026

**Công cụ AI:** ChatGPT

**Mục đích sử dụng:**

- Hỗ trợ khởi tạo project Next.js.
- Hướng dẫn tạo Root Layout và Navbar.
- Hướng dẫn thiết kế App Router và Dynamic Route.
- Hỗ trợ khai báo kiểu Project bằng TypeScript.
- Hướng dẫn sử dụng generateMetadata và notFound().
- Hỗ trợ phân chia Server Component và Client Component.
- Đề xuất code cho TagFilter, shadcn/ui và dark mode.
- Hướng dẫn sử dụng next/image.
- Hỗ trợ xây dựng checklist kiểm tra và triển khai Vercel.

**Kiểm chứng của sinh viên:**

- Kiểm tra nội dung từng route.
- Kiểm tra tiêu đề tab trình duyệt.
- Kiểm tra chức năng lọc dự án.
- Kiểm tra chuyển đổi sáng/tối.
- Kiểm tra HTTP status 404.
- Chạy ESLint và production build.
- Đo Lighthouse SEO và Accessibility.

**Kết quả kiểm chứng:** Cập nhật sau khi thực hiện các bước trên.

Sinh viên chịu trách nhiệm kiểm tra, hiểu và điều chỉnh mã nguồn trước khi nộp bài.

## Kiểm tra và sửa lỗi triển khai

AI đã kiểm tra ZIP mã nguồn: phát hiện trang chủ và trang danh sách dự án bị đặt nhầm nội dung; thiếu cấu hình Vercel rõ ràng; thiếu mục Luật dự án trong AGENTS.md; biến font CSS tự tham chiếu; tệp avatar có định dạng PNG dù đuôi JPG.

Đã khôi phục đúng nội dung hai route, kết nối TagFilter, bổ sung vercel.json và Luật dự án, sửa biến font, chuẩn hóa avatar và bổ sung tên truy cập cho nút/liên kết. Giữ nguyên phiên bản thư viện và route động hiện có.

Kiểm chứng: đã đối chiếu cấu trúc, import nội bộ và package-lock. Chưa chạy lint/build hoặc Lighthouse trên bản sửa vì môi trường AI không cài được dependency từ npm registry. Sinh viên cần chạy kiểm tra và xác nhận website Production thực tế.

## Nâng cấp HP.DEV – 09/12/2026

ChatGPT hỗ trợ dựa trên ZIP Next.js đã sửa và ảnh giao diện React do sinh viên cung cấp. Giữ cấu hình Vercel, Next.js, package-lock, route hiện có, shadcn/ui, next-themes. Thay đổi giao diện, bổ sung dự án và ảnh, tách ProjectCard (server) và ProjectDialog (client), thêm route /data với SensorChart (client). Dữ liệu cảm biến minh họa, không phải số liệu thực nghiệm. Không có mã nguồn tuần 6 để đối chiếu component nguyên bản.

Bản trước nâng cấp: Lighthouse trang chủ SEO 100, Accessibility 100, Performance 84, Best Practices 96 (ảnh kết quả người dùng gửi, có cảnh báo lần đo). Bản nâng cấp cần kiểm tra lại lint, build, HTTP 404, dark mode, lọc, dialog, metadata, Lighthouse và Vercel. Không ghi nhận các kiểm tra này đã đạt khi chưa chạy thực tế.
