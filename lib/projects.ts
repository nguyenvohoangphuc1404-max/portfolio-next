
export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  number: string;
  image?: string;
  details: string[];
};

export const projects: Project[] = [
  {
    slug: 'led-cri',
    number: '01',
    title: 'Tối ưu CRI cho LED trắng',
    category: 'Quang học',
    description:
      'Mô phỏng và tối ưu phổ phát xạ của LED trắng bằng cách bổ sung thành phần đỏ.',
    tags: ['MATLAB', 'CRI', 'Quang học'],
    image: '/projects/led-cri.webp',
    details: [
      'Khảo sát phổ phát xạ của LED trắng.',
      'Mô phỏng thành phần phổ đỏ và đánh giá chỉ số hoàn màu.',
      'Đối chiếu kết quả mô phỏng với các thông số màu sắc.',
    ],
  },
  {
    slug: 'eureka-tm30',
    number: '02',
    title: 'Đề tài Euréka 27 – Đánh giá màu LED',
    category: 'Quang học',
    description:
      'Khảo sát chất lượng màu LED theo IES TM-30-18, sử dụng Rf, Rg, CVG và Duv.',
    tags: ['IES TM-30-18', 'OriginLab', 'Quang học'],
    image: '/projects/eureka-tm30.webp',
    details: [
      'Tìm hiểu các chỉ số trung thực và dải màu.',
      'Phân tích dữ liệu quang phổ và đồ thị vector màu.',
      'Trình bày kết quả trong đề tài nghiên cứu sinh viên.',
    ],
  },
  {
    slug: 'iot-esp32',
    number: '03',
    title: 'Hệ sinh thái thông minh bảo tồn & ấp nở rùa biển',
    category: 'IoT',
    description:
      'Hệ thống ESP32 tự động cấp thức ăn, theo dõi mức nước và đồng bộ dữ liệu lên ThingsBoard.',
    tags: ['ESP32', 'IoT', 'ESP-NOW', 'MQTT', 'ThingsBoard'],
    image: '/projects/iot-esp32.webp',
    details: [
      'Giám sát mức thức ăn và mực nước bằng cảm biến.',
      'Điều khiển servo và bơm theo trạng thái hệ thống.',
      'Trao đổi dữ liệu giữa các node qua ESP-NOW và MQTT.',
    ],
  },
  {
    slug: 'pid-pso',
    number: '04',
    title: 'Tối ưu bộ điều khiển PID bằng PSO cho hệ LFC',
    category: 'Tự động hóa',
    description:
      'Mô hình điều khiển tần số tải LFC trên MATLAB/Simulink, tối ưu tham số PID theo tiêu chí ITAE.',
    tags: ['MATLAB', 'Simulink', 'PID', 'PSO'],
    image: '/projects/pid-pso.webp',
    details: [
      'Xây dựng mô hình LFC.',
      'Khảo sát điều khiển PID và tối ưu tham số bằng PSO.',
      'So sánh đáp ứng trước và sau tối ưu.',
    ],
  },
  {
    slug: 'cd4017',
    number: '05',
    title: 'Mạch khóa số điện tử dùng IC CD4017',
    category: 'Tự động hóa',
    description:
      'Thiết kế mạch đếm giải mã tuần tự, mô phỏng Proteus và thiết kế PCB.',
    tags: ['CD4017', 'Proteus', 'PCB'],
    image: '/projects/cd4017.webp',
    details: [
      'Xây dựng sơ đồ nguyên lý.',
      'Mô phỏng hoạt động logic.',
      'Thiết kế layout PCB và kiểm tra mạch.',
    ],
  },
  {
    slug: 'hand-tracking',
    number: '06',
    title: 'Nhận diện ngôn ngữ ký hiệu qua Hand Tracking',
    category: 'AI & Machine Learning',
    description:
      'Xử lý dữ liệu cử chỉ tay và xây dựng mô hình nhận diện với Python và MediaPipe.',
    tags: ['Python', 'MediaPipe', 'OpenCV', 'AI'],
    image: '/projects/hand-tracking.webp',
    details: [
      'Thu thập và tiền xử lý dữ liệu cử chỉ.',
      'Trích xuất đặc trưng từ bàn tay.',
      'Khảo sát nhận diện trong thời gian thực.',
    ],
  },
  {
    slug: 'mnist',
    number: '07',
    title: 'Phân loại chữ số viết tay (MNIST)',
    category: 'AI & Machine Learning',
    description:
      'Xây dựng và đánh giá mô hình học máy nhận dạng chữ số viết tay trên Google Colab.',
    tags: ['Python', 'Machine Learning', 'Google Colab'],
    image: '/projects/mnist.webp',
    details: [
      'Tiền xử lý tập dữ liệu MNIST.',
      'Huấn luyện và đánh giá mô hình phân loại.',
      'Khảo sát tác động của siêu tham số.',
    ],
  },
  {
    slug: 'aqi',
    number: '08',
    title: 'Hệ thống Web dự báo chất lượng không khí (AQI)',
    category: 'AI & Machine Learning',
    description:
      'Xử lý dữ liệu khí tượng, trích xuất đặc trưng và trực quan hóa dự báo AQI trên Web.',
    tags: ['Python', 'Random Forest', 'Web', 'AQI'],
    image: '/projects/aqi.webp',
    details: [
      'Chuẩn bị dữ liệu chuỗi thời gian khí tượng.',
      'Xây dựng mô hình dự báo AQI.',
      'Trực quan hóa kết quả trên giao diện Web.',
    ],
  },
  {
    slug: 'finance-planner',
    number: '09',
    title: 'Ứng dụng quản lý tài chính cá nhân (Finance Planner)',
    category: 'Phát triển Web',
    description:
      'Ứng dụng quản lý thu chi và lập kế hoạch tài chính bằng Next.js và PostgreSQL.',
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL'],
    image: '/projects/finance-planner.webp',
    details: [
      'Quản lý giao dịch và danh mục.',
      'Trực quan hóa thu nhập và chi tiêu.',
      'Triển khai ứng dụng Web.',
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
