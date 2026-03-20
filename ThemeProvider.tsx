import { NewsArticle, PollutionData, TimeSeriesData } from './types';

export const MOCK_NEWS: NewsArticle[] = [
  {
    id: '1',
    title: 'Ô nhiễm không khí tại các đô thị lớn đang ở mức báo động',
    summary: 'Chỉ số AQI tại Hà Nội và TP.HCM liên tục duy trì ở mức kém, ảnh hưởng trực tiếp đến sức khỏe người dân.',
    content: 'Theo báo cáo mới nhất từ Tổng cục Môi trường, nồng độ bụi mịn PM2.5 tại các trục đường chính đã vượt ngưỡng cho phép 3-4 lần...',
    author: 'Nguyễn Văn A',
    date: '2024-03-15',
    type: 'Air',
    imageUrl: 'https://picsum.photos/seed/air-pollution/800/450'
  },
  {
    id: '2',
    title: 'Tình trạng rác thải nhựa đại dương: Thách thức toàn cầu',
    summary: 'Mỗi năm có hàng triệu tấn rác thải nhựa đổ ra biển, đe dọa hệ sinh thái biển và chuỗi thức ăn của con người.',
    content: 'Các nhà khoa học cảnh báo nếu không có biện pháp ngăn chặn kịp thời, đến năm 2050 lượng nhựa trong đại dương sẽ nhiều hơn cá...',
    author: 'Trần Thị B',
    date: '2024-03-14',
    type: 'Waste',
    imageUrl: 'https://picsum.photos/seed/ocean-waste/800/450'
  },
  {
    id: '3',
    title: 'Ô nhiễm nguồn nước sông Nhuệ - Đáy vẫn chưa có lời giải',
    summary: 'Nước sông đen kịt, bốc mùi hôi thối do nước thải sinh hoạt và công nghiệp chưa qua xử lý xả trực tiếp.',
    content: 'Dù đã có nhiều dự án cải tạo nhưng tình trạng ô nhiễm tại lưu vực sông Nhuệ - Đáy vẫn diễn biến phức tạp...',
    author: 'Lê Văn C',
    date: '2024-03-12',
    type: 'Water',
    imageUrl: 'https://picsum.photos/seed/river-pollution/800/450'
  },
  {
    id: '4',
    title: 'Tiếng ồn đô thị: Kẻ sát nhân thầm lặng',
    summary: 'Tiếng ồn từ phương tiện giao thông và công trình xây dựng gây ra các vấn đề về thính giác và tâm lý.',
    content: 'Nghiên cứu chỉ ra rằng việc tiếp xúc lâu dài với tiếng ồn trên 85dB có thể dẫn đến mất thính lực vĩnh viễn...',
    author: 'Phạm Văn D',
    date: '2024-03-10',
    type: 'Noise',
    imageUrl: 'https://picsum.photos/seed/noise-pollution/800/450'
  },
  {
    id: '5',
    title: 'Sử dụng phân bón hóa học quá mức làm suy thoái đất',
    summary: 'Việc lạm dụng hóa chất trong nông nghiệp đang làm mất đi độ phì nhiêu tự nhiên của đất trồng.',
    content: 'Tại các vùng thâm canh lúa, nồng độ kim loại nặng trong đất đang có xu hướng tăng cao do dư lượng phân bón...',
    author: 'Hoàng Thị E',
    date: '2024-03-08',
    type: 'Soil',
    imageUrl: 'https://picsum.photos/seed/soil-pollution/800/450'
  }
];

export const MOCK_POLLUTION_DATA: PollutionData[] = [
  { id: '1', region: 'Hà Nội', type: 'Air', level: 85, date: '2024-03-15' },
  { id: '2', region: 'TP.HCM', type: 'Air', level: 78, date: '2024-03-15' },
  { id: '3', region: 'Đà Nẵng', type: 'Water', level: 45, date: '2024-03-15' },
  { id: '4', region: 'Hải Phòng', type: 'Waste', level: 62, date: '2024-03-15' },
  { id: '5', region: 'Cần Thơ', type: 'Water', level: 55, date: '2024-03-15' },
];

export const MOCK_TIME_SERIES: TimeSeriesData[] = [
  { date: '2024-01', Air: 65, Water: 40, Waste: 50 },
  { date: '2024-02', Air: 72, Water: 45, Waste: 55 },
  { date: '2024-03', Air: 85, Water: 42, Waste: 60 },
  { date: '2024-04', Air: 78, Water: 38, Waste: 58 },
  { date: '2024-05', Air: 70, Water: 35, Waste: 52 },
  { date: '2024-06', Air: 60, Water: 30, Waste: 48 },
];
