import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/projects';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl space-y-10 px-5 py-10 sm:py-14">
      <section className="hp-panel p-6 sm:p-12">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_220px]">
          <div>
            <p className="hp-kicker">Vật lý tin học · Hệ thống nhúng & quang học</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">Nguyễn Võ Hoàng Phúc</h1>
            <p className="hp-accent mt-4 text-xl font-bold sm:text-2xl">Kỹ thuật hệ thống nhúng IoT & mô phỏng vật lý</p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">Sinh viên ngành Vật lý học, chuyên ngành Vật lý Tin học tại Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM. Kết nối thực nghiệm vật lý, lập trình vi điều khiển và phát triển ứng dụng Web.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/projects" className="rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground">Khám phá dự án ↗</Link>
              <Link href="/about" className="rounded-xl border px-5 py-3 font-semibold">Giới thiệu bản thân</Link>
            </div>
          </div>
          <Image src="/avatar.jpg" alt="Ảnh đại diện của tác giả portfolio" width={220} height={240} className="mx-auto aspect-[11/12] rounded-2xl border-2 border-border object-cover" />
        </div>
        <div className="mt-9 grid gap-3 border-t pt-7 sm:grid-cols-3">
          {[[`${projects.length}`, 'Dự án kỹ thuật & nghiên cứu'], ['HCMUS','Vật lý Tin học'], ['IoT · AI · Web','Lĩnh vực phát triển']].map(([value,label]) => (
            <div key={label} className="rounded-xl border bg-muted/40 p-5 text-center">
              <p className="hp-accent text-2xl font-extrabold">{value}</p><p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>
      <section aria-labelledby="featured-title">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><p className="hp-kicker">Nghiên cứu & phát triển</p><h2 id="featured-title" className="mt-2 text-2xl font-bold sm:text-3xl">Dự án nổi bật</h2></div>
          <Link href="/projects" className="hp-accent font-semibold underline">Xem tất cả dự án</Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.filter((project) => ['led-cri','iot-esp32','finance-planner'].includes(project.slug)).map((project) => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="hp-panel block overflow-hidden p-4 transition-colors hover:border-primary">
              {project.image && <Image src={project.image} alt="" width={800} height={450} className="aspect-video w-full rounded-xl bg-slate-950 object-contain" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />}
              <p className="hp-kicker mt-4">{project.category}</p><h3 className="mt-2 font-bold">{project.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
