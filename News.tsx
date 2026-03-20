import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { NewsArticle } from '../types';

interface NewsCardProps {
  article: NewsArticle;
  onClick: (article: NewsArticle) => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:shadow-md"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-2 right-2 rounded-full bg-primary/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          {article.type}
        </div>
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {article.date}
          </div>
          <div className="flex items-center gap-1">
            <User className="h-3 w-3" />
            {article.author}
          </div>
        </div>
        <h3 className="mb-2 line-clamp-2 text-lg font-bold leading-tight group-hover:text-primary transition-colors">
          {article.title}
        </h3>
        <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
          {article.summary}
        </p>
        <button
          onClick={() => onClick(article)}
          className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          Đọc tiếp <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
