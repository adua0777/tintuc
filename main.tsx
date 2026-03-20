import React, { useEffect, useState } from 'react';
import { Search, Filter, AlertCircle } from 'lucide-react';
import { apiService } from '../services/apiService';
import { NewsArticle, PollutionType } from '../types';
import { NewsCard } from '../components/NewsCard';
import { NewsSkeleton } from '../components/Skeleton';

export function News() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<PollutionType | 'All'>('All');

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const data = await apiService.getNews();
        setNews(data);
        setError(null);
      } catch (err) {
        setError('Không thể tải tin tức. Vui lòng thử lại sau.');
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  const filteredNews = news.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || 
                         item.summary.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || item.type === filter;
    return matchesSearch && matchesFilter;
  });

  const pollutionTypes: (PollutionType | 'All')[] = ['All', 'Air', 'Water', 'Waste', 'Noise', 'Soil'];

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Tin tức môi trường</h1>
        <p className="text-muted-foreground">Cập nhật những diễn biến mới nhất về tình trạng ô nhiễm và các giải pháp bảo vệ môi trường.</p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Tìm kiếm tin tức..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border bg-background pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {pollutionTypes.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                filter === type 
                  ? "bg-primary text-white" 
                  : "bg-muted hover:bg-muted/80 text-muted-foreground"
              }`}
            >
              {type === 'All' ? 'Tất cả' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <NewsSkeleton />
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <AlertCircle className="h-12 w-12 text-destructive" />
          <p className="text-lg font-medium text-destructive">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="rounded-full bg-primary px-6 py-2 text-white hover:bg-primary/90"
          >
            Thử lại
          </button>
        </div>
      ) : filteredNews.length === 0 ? (
        <div className="py-20 text-center text-muted-foreground">
          Không tìm thấy tin tức nào phù hợp.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredNews.map((article) => (
            <NewsCard 
              key={article.id} 
              article={article} 
              onClick={(a) => alert(`Đang mở bài viết: ${a.title}`)} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
