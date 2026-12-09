
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-6xl font-bold">
        404
      </h1>

      <h2 className="text-2xl font-semibold">
        Không tìm thấy trang
      </h2>

      <p>
        Trang hoặc dự án bạn yêu cầu không tồn tại.
      </p>

      <Link
        href="/projects"
        className="rounded-lg bg-primary px-6 py-3 text-primary-foreground"
      >
        Quay lại dự án
      </Link>
    </main>
  );
}
