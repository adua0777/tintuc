import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Shield, BarChart3, Globe, Zap } from 'lucide-react';

export function Home({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-muted/30 py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold tracking-wider text-primary uppercase">
                Bảo vệ hành tinh của chúng ta
              </div>
              <h1 className="text-5xl font-extrabold tracking-tight lg:text-7xl">
                Vì một tương lai <span className="text-primary">Xanh</span> và <span className="text-secondary">Sạch</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Cập nhật tin tức mới nhất và phân tích dữ liệu về ô nhiễm môi trường để cùng nhau hành động vì Trái Đất.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate('news')}
                  className="rounded-full bg-primary px-8 py-4 text-lg font-bold text-white shadow-lg shadow-primary/20 transition-all hover:scale-105 hover:bg-primary/90"
                >
                  Xem tin tức
                </button>
                <button
                  onClick={() => onNavigate('charts')}
                  className="rounded-full border-2 border-primary px-8 py-4 text-lg font-bold text-primary transition-all hover:bg-primary/5"
                >
                  Phân tích dữ liệu
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 p-8">
                <img
                  src="https://picsum.photos/seed/nature-hero/800/800"
                  alt="Nature"
                  className="h-full w-full rounded-2xl object-cover shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-card p-6 shadow-xl border">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-900/30">
                    <Zap className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">98%</div>
                    <div className="text-xs text-muted-foreground">Độ chính xác dữ liệu</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tight lg:text-5xl">Chúng tôi cung cấp những gì?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Nền tảng của chúng tôi được thiết kế để giúp bạn nắm bắt mọi thông tin quan trọng về môi trường một cách nhanh chóng và chính xác nhất.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              icon: Globe,
              title: 'Tin tức toàn cầu',
              desc: 'Tổng hợp tin tức từ các nguồn uy tín nhất thế giới về biến đổi khí hậu và ô nhiễm.',
              color: 'text-blue-500',
              bg: 'bg-blue-500/10'
            },
            {
              icon: BarChart3,
              title: 'Biểu đồ trực quan',
              desc: 'Dữ liệu được trình bày dưới dạng biểu đồ dễ hiểu, giúp bạn nhận diện xu hướng ô nhiễm.',
              color: 'text-emerald-500',
              bg: 'bg-emerald-500/10'
            },
            {
              icon: Shield,
              title: 'Dữ liệu tin cậy',
              desc: 'Mọi thông số đều được kiểm chứng bởi các chuyên gia môi trường hàng đầu.',
              color: 'text-amber-500',
              bg: 'bg-amber-500/10'
            }
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md"
            >
              <div className={`mb-6 inline-block rounded-2xl ${f.bg} p-4 ${f.color}`}>
                <f.icon className="h-8 w-8" />
              </div>
              <h3 className="mb-4 text-xl font-bold">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <div className="rounded-3xl bg-primary p-12 text-center text-white lg:p-20">
          <h2 className="mb-6 text-4xl font-bold lg:text-6xl">Sẵn sàng hành động?</h2>
          <p className="mb-10 text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Tham gia cùng cộng đồng EcoGuard để nhận bản tin hàng tuần và các báo cáo phân tích chuyên sâu về môi trường.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="rounded-full bg-white px-8 py-4 text-lg font-bold text-primary transition-all hover:scale-105">
              Đăng ký ngay
            </button>
            <button className="rounded-full border-2 border-white px-8 py-4 text-lg font-bold text-white transition-all hover:bg-white/10">
              Tìm hiểu thêm
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
