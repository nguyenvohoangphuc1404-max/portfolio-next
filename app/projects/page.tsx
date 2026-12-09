
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-8 py-24">
      <p className="mb-4 text-muted-foreground">
        PORTFOLIO CÁ NHÂN
      </p>

      <h1 className="text-4xl font-bold sm:text-6xl">
        Nguyễn Võ Hoàng Phúc
      </h1>

      <p className="mt-4 text-xl">
        Vật lý · Công nghệ · IoT · Phát triển Web
      </p>

      <p className="mt-6 max-w-2xl text-muted-foreground">
        Chào mừng bạn đến với portfolio của mình.
        Đây là nơi giới thiệu các dự án học tập,
        nghiên cứu và phát triển công nghệ.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/projects"
          className="rounded-lg bg-primary px-6 py-3 text-primary-foreground"
        >
          Khám phá dự án
        </Link>

        <Link
          href="/about"
          className="rounded-lg border px-6 py-3"
        >
          Giới thiệu bản thân
        </Link>
      </div>
    </main>
  );
}
