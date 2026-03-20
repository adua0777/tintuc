export type PollutionType = 'Air' | 'Water' | 'Waste' | 'Noise' | 'Soil';

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  date: string;
  type: PollutionType;
  imageUrl: string;
}

export interface PollutionData {
  id: string;
  region: string;
  type: PollutionType;
  level: number; // 0-100
  date: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface TimeSeriesData {
  date: string;
  Air: number;
  Water: number;
  Waste: number;
}
