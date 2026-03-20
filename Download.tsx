import React from 'react';
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-muted/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold tracking-tight text-primary">EcoGuard</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              EcoGuard là nền tảng tin tức và dữ liệu môi trường hàng đầu, cam kết cung cấp thông tin chính xác và kịp thời về tình trạng ô nhiễm toàn cầu.
            </p>
            <div className="flex gap-4">
              <Facebook className="h-5 w-5 cursor-pointer hover:text-primary transition-colors" />
              <Twitter className="h-5 w-5 cursor-pointer hover:text-primary transition-colors" />
              <Instagram className="h-5 w-5 cursor-pointer hover:text-primary transition-colors" />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider">Liên kết nhanh</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">Trang chủ</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Tin tức</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Biểu đồ</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Tải dữ liệu</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">Câu hỏi thường gặp</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Chính sách bảo mật</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Điều khoản sử dụng</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Báo cáo vi phạm</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider">Liên hệ</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                contact@ecoguard.org
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                +84 (0) 123 456 789
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                123 Đường Môi Trường, Hà Nội
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-xs text-muted-foreground">
          © 2024 EcoGuard. Tất cả quyền được bảo lưu.
        </div>
      </div>
    </footer>
  );
}
