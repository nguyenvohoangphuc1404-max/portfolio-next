<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Luật dự án

- Sử dụng Next.js App Router, TypeScript và Tailwind CSS v4; đọc tài liệu đúng phiên bản trong `node_modules/next/dist/docs/` trước khi sửa code.
- Ưu tiên Server Component; chỉ dùng `'use client'` khi cần state, event handler, hook hoặc API trình duyệt.
- Không sử dụng Pages Router, `next/router` hay `getServerSideProps`; không lạm dụng `any`.
- Route động phải await params, có `generateMetadata` riêng và `notFound()` khi không tìm thấy dữ liệu.
- Sử dụng `next/image`, shadcn/ui (Radix) và next-themes.
- Giao diện tiếng Việt, hỗ trợ sáng/tối và Accessibility.
- Kiểm tra `npm run lint`, `npm run build`, HTTP 404 và Lighthouse trước khi nộp.
- AI phải liệt kê file dự kiến sửa, giải thích thay đổi và ghi rõ những kiểm chứng chưa thực hiện.
