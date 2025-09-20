import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 animate-slideInFromTop ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      {/* Top contact bar */}
      <div className="bg-green-600 text-white py-2 px-4 text-sm animate-fadeInUp">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4 animate-fadeInLeft delay-200">
            <div className="flex items-center space-x-1">
              <Phone className="w-4 h-4" />
              <span>0962.141.646</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail className="w-4 h-4" />
              <span>info@vinacake.com</span>
            </div>
          </div>
          <div className="hidden md:block animate-fadeInRight delay-300">
            <span>Giao hàng toàn quốc • Chất lượng đảm bảo</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="px-4 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2 animate-fadeInLeft delay-100">
            {/* Logo image thay cho chữ V */}
            <img
              src="/images/logo.png"
              alt="Vinacake logo"
              className="w-20 h-10 object-contain"
            />
            <div>
              <h1 className="text-2xl font-bold text-green-600">Vinacake</h1>
              <p className="text-xs text-gray-600">Truyền thống Việt Nam</p>
            </div>
          </div>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-8 animate-fadeInRight delay-200">
            <button
              onClick={() => scrollToSection('home')}
              className="text-gray-700 hover:text-green-600 transition-all duration-300 font-medium hover:scale-110"
            >
              Trang chủ
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-green-600 transition-all duration-300 font-medium hover:scale-110"
            >
              Giới thiệu
            </button>
            <button
              onClick={() => scrollToSection('products')}
              className="text-gray-700 hover:text-green-600 transition-all duration-300 font-medium hover:scale-110"
            >
              Sản phẩm
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-gray-700 hover:text-green-600 transition-all duration-300 font-medium hover:scale-110"
            >
              Bảng giá
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-green-600 transition-all duration-300 font-medium hover:scale-110"
            >
              Liên hệ
            </button>
            <a
              href="https://zalo.me/0962141646"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full transition-all duration-300 font-medium hover-lift animate-bounce-slow"
            >
              Đặt hàng ngay
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden hover-scale transition-transform duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-gray-200 animate-fadeInUp">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('home')}
                className="text-left text-gray-700 hover:text-green-600 transition-all duration-300 font-medium hover:translate-x-2"
              >
                Trang chủ
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-left text-gray-700 hover:text-green-600 transition-all duration-300 font-medium hover:translate-x-2"
              >
                Giới thiệu
              </button>
              <button
                onClick={() => scrollToSection('products')}
                className="text-left text-gray-700 hover:text-green-600 transition-all duration-300 font-medium hover:translate-x-2"
              >
                Sản phẩm
              </button>
              <button
                onClick={() => scrollToSection('pricing')}
                className="text-left text-gray-700 hover:text-green-600 transition-all duration-300 font-medium hover:translate-x-2"
              >
                Bảng giá
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-left text-gray-700 hover:text-green-600 transition-all duration-300 font-medium hover:translate-x-2"
              >
                Liên hệ
              </button>
              <a
                href="https://zalo.me/0962141646"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full transition-all duration-300 font-medium text-center hover-lift"
              >
                Đặt hàng ngay
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
