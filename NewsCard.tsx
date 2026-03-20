import axios from 'axios';
import { MOCK_NEWS, MOCK_POLLUTION_DATA, MOCK_TIME_SERIES } from '../constants';
import { NewsArticle, PollutionData, TimeSeriesData } from '../types';

// Simulating API calls with delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const apiService = {
  getNews: async (): Promise<NewsArticle[]> => {
    await delay(800);
    return MOCK_NEWS;
  },
  
  getPollutionData: async (): Promise<PollutionData[]> => {
    await delay(600);
    return MOCK_POLLUTION_DATA;
  },
  
  getTimeSeriesData: async (): Promise<TimeSeriesData[]> => {
    await delay(700);
    return MOCK_TIME_SERIES;
  }
};
