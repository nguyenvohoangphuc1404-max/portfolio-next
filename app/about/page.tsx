
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Giới thiệu',
  description: 'Giới thiệu về Nguyễn Võ Hoàng Phúc.',
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-8">
      <h1 className="text-3xl font-bold">
        Giới thiệu
      </h1>

      <Image
        src="/avatar.jpg"
        alt="Ảnh đại diện Nguyễn Võ Hoàng Phúc"
        width={160}
        height={160}
        className="aspect-square rounded-full object-cover"
      />

      <h2 className="text-2xl font-semibold">
        Nguyễn Võ Hoàng Phúc
      </h2>

      <p>
        Mình là sinh viên Trường Đại học Khoa học
        Tự nhiên, ĐHQG-HCM, yêu thích vật lý,
        lập trình, IoT và hệ thống nhúng.
      </p>

      <h2 className="text-xl font-semibold">
        Kỹ năng
      </h2>

      <ul className="list-disc space-y-2 pl-6">
        <li>HTML, CSS, JavaScript, TypeScript</li>
        <li>React và Next.js</li>
        <li>ESP32, IoT và MQTT</li>
        <li>PLC và tự động hóa</li>
        <li>MATLAB và xử lý dữ liệu</li>
      </ul>
    </main>
  );
}
