
export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: 'portfolio',
    title: 'Portfolio cá nhân',
    description: 'HTML, CSS, JS, React, Next.js',
    tags: ['Web', 'React', 'Next.js'],
  },
  {
    slug: 'iot-esp32',
    title: 'Hệ thống IoT cho rùa ăn tự động',
    description: 'ESP32, cảm biến, MQTT và ThingsBoard',
    tags: ['IoT', 'ESP32'],
  },
  {
    slug: 'led-cri',
    title: 'Nghiên cứu CRI của LED trắng',
    description: 'Cải thiện chỉ số hoàn màu của LED trắng',
    tags: ['Vật lý', 'Quang học'],
  },
  {
    slug: 'plc-omron',
    title: 'Lập trình PLC Omron CP2E',
    description: 'Thiết kế chương trình điều khiển Ladder',
    tags: ['PLC', 'Tự động hóa'],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
