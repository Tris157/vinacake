import React from 'react';
import { Phone, Mail, MapPin, Facebook, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Trang chủ', href: '#home' },
    { name: 'Giới thiệu', href: '#about' },
    { name: 'Sản phẩm', href: '#products' },
    { name: 'Bảng giá', href: '#pricing' },
    { name: 'Liên hệ', href: '#contact' }
  ];

  const products = [
    'Bánh Chưng Truyền Thống',
    'Bánh Tét Truyền Thống',
    'Củ Kiệu Chua Ngọt',
    'Combo Tết Truyền Thống'
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white animate-fadeInUp">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 animate-fadeInUp delay-200">
          {/* Company Info */}
          <div className="space-y-6 animate-fadeInLeft delay-300">
            <div className="flex items-center space-x-3 animate-scaleIn delay-400">
              {/* Logo mới */}
              <img
                src="/images/logo.png"
                alt="Vinacake logo"
                className="w-30 h-14 object-contain"
              />
              <div>
                <h3 className="text-2xl font-bold">Vinacake</h3>
                <p className="text-gray-400 text-sm">Truyền thống Việt Nam</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed animate-fadeInUp delay-500">
              Vinacake tự hào mang đến những sản phẩm bánh chưng, bánh tét, củ kiệu truyền thống 
              với hương vị đậm đà của quê hương Việt Nam.
            </p>
            <div className="flex space-x-4 animate-fadeInUp delay-600">
              <a
                href="https://www.facebook.com/profile.php?id=100072167375247"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-all duration-300 hover-scale"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://zalo.me/0962141646"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-500 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 hover-scale"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fadeInUp delay-400">
            <h4 className="text-lg font-semibold mb-6 animate-fadeInUp delay-500">Liên kết nhanh</h4>
            <ul className="space-y-3 animate-fadeInUp delay-600">
              {quickLinks.map((link, index) => (
                <li key={index} className="animate-fadeInUp" style={{animationDelay: `${0.7 + index * 0.1}s`}}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-white transition-all duration-300 cursor-pointer hover:translate-x-2"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="animate-fadeInUp delay-500">
            <h4 className="text-lg font-semibold mb-6 animate-fadeInUp delay-600">Sản phẩm</h4>
            <ul className="space-y-3 animate-fadeInUp delay-700">
              {products.map((product, index) => (
                <li key={index} className="animate-fadeInUp" style={{animationDelay: `${0.8 + index * 0.1}s`}}>
                  <span className="text-gray-300 hover:text-white transition-all duration-300 cursor-pointer hover:translate-x-2">
                    {product}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-fadeInRight delay-600">
            <h4 className="text-lg font-semibold mb-6 animate-fadeInUp delay-700">Thông tin liên hệ</h4>
            <div className="space-y-4 animate-fadeInUp delay-800">
              <div className="flex items-start space-x-3 hover:translate-x-2 transition-transform duration-300">
                <MapPin className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">Thôn Khương Mỹ, Xã Tam Xuân</p>
                  <p className="text-gray-300">TP. Đà Nẵng</p>
                </div>
              </div>
              <a
                href="tel:0962141646"
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2"
              >
                <Phone className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>0962.141.646</span>
              </a>
              <a
                href="mailto:info@vinacake.com"
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2"
              >
                <Mail className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>info@vinacake.com</span>
              </a>
            </div>

            {/* CTA */}
            <div className="mt-6 p-4 bg-green-600 rounded-lg hover-lift transition-all duration-300 animate-scaleIn delay-900">
              <p className="text-sm font-medium mb-2 animate-bounce-slow">Đặt hàng ngay!</p>
              <a
                href="https://zalo.me/0962141646"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-green-100 hover:text-white transition-all duration-300 hover:translate-x-1"
              >
                Chat với chúng tôi qua Zalo →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 animate-fadeInUp delay-1000">
            <p className="text-gray-400 text-sm animate-fadeInLeft delay-1100">
              © {currentYear} Vinacake. Tất cả quyền được bảo lưu.
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-400 animate-fadeInRight delay-1200">
              <span>Chính sách bảo mật</span>
              <span>•</span>
              <span>Điều khoản dịch vụ</span>
              <span>•</span>
              <span>Hỗ trợ khách hàng</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
