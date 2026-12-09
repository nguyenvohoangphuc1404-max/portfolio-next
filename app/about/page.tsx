import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Giới thiệu', description: 'Học vấn, kỹ năng và hoạt động nghiên cứu về Vật lý Tin học, IoT và phát triển Web.' };
const skills = [
  ['Hệ thống nhúng', 'ESP32', 'Arduino', 'C/C++', 'I2C', 'UART', 'SPI'],
  ['Internet vạn vật', 'MQTT', 'ThingsBoard', 'ESP-NOW', 'HC-SR04'],
  ['Phát triển Web', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'SQL'],
  ['AI & học máy', 'Python', 'OpenCV', 'MediaPipe', 'Random Forest'],
  ['Vật lý & quang học', 'MATLAB', 'OriginLab', 'CRI', 'IES TM-30-18'],
  ['Tự động hóa', 'PLC Omron CP2E', 'Ladder Logic', 'CX-Programmer', 'PID-PSO'],
];
const milestones = [
  ['2023 – Hiện tại', 'Trường Đại học Khoa học Tự nhiên – ĐHQG-HCM', 'Ngành Vật lý học, chuyên ngành Vật lý Tin học. Tập trung vào hệ thống nhúng, đo lường và mô phỏng quang học.'],
  ['2026', 'Hội nghị Khoa học Trẻ', 'Nghiên cứu tối ưu chỉ số hoàn màu CRI của LED trắng.'],
  ['2025', 'Tham gia Giải thưởng Khoa học Sinh viên Euréka 27', 'Đánh giá chất lượng màu LED theo IES TM-30-18.'],
];
export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-10 px-5 py-10">
      <section className="hp-panel flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center sm:p-10">
        <Image src="/avatar.jpg" alt="Ảnh đại diện của tác giả portfolio" width={160} height={160} className="aspect-square rounded-2xl object-cover" />
        <div><p className="hp-kicker">Hồ sơ cá nhân</p><h1 className="mt-2 text-3xl font-bold">Giới thiệu</h1><p className="mt-3 text-xl font-semibold">Nguyễn Võ Hoàng Phúc</p><p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">Sinh viên Vật lý Tin học, yêu thích nghiên cứu khoa học, lập trình hệ thống nhúng, IoT và ứng dụng Web.</p></div>
      </section>
      <section aria-labelledby="skills"><p className="hp-kicker">Năng lực chuyên môn</p><h2 id="skills" className="mt-2 text-2xl font-bold">Kỹ năng & công nghệ sử dụng</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{skills.map(([title,...tags]) => <article key={title} className="hp-panel p-5"><h3 className="font-bold">{title}</h3><ul className="mt-4 flex flex-wrap gap-2">{tags.map(tag => <li key={tag} className="rounded-md border bg-muted px-2 py-1 text-sm">{tag}</li>)}</ul></article>)}</div>
      </section>
      <section className="hp-panel p-6 sm:p-8"><p className="hp-kicker">Nghiên cứu khoa học trọng tâm</p><h2 className="mt-2 text-2xl font-bold">LED trắng & tối ưu chỉ số hoàn màu</h2><p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">Khảo sát phương pháp bổ sung phổ đỏ cho LED trắng và đánh giá chất lượng màu theo CRI và IES TM-30-18. Các giá trị định lượng cần được đối chiếu với báo cáo nghiên cứu gốc.</p><div className="mt-5 flex flex-wrap gap-4"><Link className="hp-accent underline" href="/projects/led-cri">Xem nghiên cứu CRI</Link><Link className="hp-accent underline" href="/projects/eureka-tm30">Xem đề tài Euréka</Link></div></section>
      <section aria-labelledby="edu"><p className="hp-kicker">Học vấn & cột mốc</p><h2 id="edu" className="mt-2 text-2xl font-bold">Học vấn và hoạt động nghiên cứu</h2><ol className="mt-5 grid gap-4">{milestones.map(([year,title,desc]) => <li key={year} className="hp-panel p-5"><p className="hp-kicker">{year}</p><h3 className="mt-2 font-bold">{title}</h3><p className="mt-2 text-muted-foreground">{desc}</p></li>)}</ol></section>
      <section aria-labelledby="repos"><p className="hp-kicker">Mã nguồn mở</p><h2 id="repos" className="mt-2 text-2xl font-bold">Kho lưu trữ GitHub</h2><div className="mt-5 grid gap-4 sm:grid-cols-3">{[['portfolio-next','Portfolio Next.js'],['portfolio-react','Portfolio React/Vite'],['finance-planner','Ứng dụng quản lý tài chính']].map(([name,desc]) => <a key={name} className="hp-panel block p-5 transition-colors hover:border-primary" href={`https://github.com/nguyenvohoangphuc1404-max/${name}`}><h3 className="hp-accent font-mono font-bold">{name} ↗</h3><p className="mt-3 text-sm text-muted-foreground">{desc}</p></a>)}</div></section>
    </main>
  );
}
