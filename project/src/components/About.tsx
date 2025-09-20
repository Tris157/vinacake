import React from 'react';
import { Award, Users, Leaf, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, label: 'Năm kinh nghiệm', value: '5+' },
    { icon: Users, label: 'Khách hàng tin tưởng', value: '1000+' },
    { icon: Leaf, label: 'Nguyên liệu tự nhiên', value: '100%' },
    { icon: Heart, label: 'Đánh giá tích cực', value: '98%' },
  ];

  return (
    <section id="about" className="py-20 bg-white animate-on-scroll">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content - Images */}
          <div className="relative animate-fadeInLeft">
            <div className="grid grid-cols-2 gap-4 animate-scaleIn delay-200">
              <img
                src="/images/about-1.jpg"
                alt="Quy trình làm bánh chưng"
                className="w-full h-48 object-cover rounded-lg shadow-lg hover-lift transition-all duration-500 animate-fadeInUp delay-300"
              />
              <img
                src="/images/about-2.jpg"
                alt="Nguyên liệu làm bánh"
                className="w-full h-48 object-cover rounded-lg shadow-lg mt-8 hover-lift transition-all duration-500 animate-fadeInUp delay-400"
              />
              <img
                src="/images/about-3.jpg"
                alt="Bánh tét truyền thống"
                className="w-full h-48 object-cover rounded-lg shadow-lg -mt-8 hover-lift transition-all duration-500 animate-fadeInUp delay-500"
              />
              <img
                src="/images/about-4.jpg"
                alt="Đóng gói sản phẩm"
                className="w-full h-48 object-cover rounded-lg shadow-lg hover-lift transition-all duration-500 animate-fadeInUp delay-600"
              />
            </div>
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-float"></div>
          </div>

          {/* Right content */}
          <div className="space-y-8 animate-fadeInRight">
            <div className="space-y-4 animate-fadeInUp delay-200">
              <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium animate-scaleIn delay-300">
                Về Vinacake
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 animate-fadeInUp delay-400">
                Giữ gìn hương vị
                <span className="text-green-600 block animate-fadeInLeft delay-500">truyền thống</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed animate-fadeInUp delay-600">
                Vinacake được thành lập với sứ mệnh bảo tồn và phát triển những món ăn truyền thống 
                của Việt Nam. Chúng tôi tự hào mang đến cho khách hàng những sản phẩm bánh chưng, 
                bánh tét, củ kiệu được chế biến từ nguyên liệu tự nhiên, giữ nguyên hương vị đặc trưng 
                của quê hương.
              </p>
            </div>

            <div className="space-y-6 animate-fadeInUp delay-700">
              <div className="flex items-start space-x-4 hover-lift transition-all duration-300">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 hover-scale">
                  <Leaf className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Nguyên liệu tự nhiên</h3>
                  <p className="text-gray-600">
                    Chọn lựa những nguyên liệu tốt nhất từ các vùng nông nghiệp sạch, đảm bảo an toàn thực phẩm.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 hover-lift transition-all duration-300">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0 hover-scale">
                  <Heart className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Làm bằng tình yêu</h3>
                  <p className="text-gray-600">
                    Mỗi sản phẩm được chế biến tỉ mỉ, cẩn thận với tình yêu và sự tận tâm của đội ngũ thợ làm bánh.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 animate-fadeInUp delay-800">
              {stats.map((stat, index) => (
                <div key={index} className="text-center hover-lift transition-all duration-300">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3 hover-scale animate-scaleIn" style={{animationDelay: `${0.9 + index * 0.1}s`}}>
                    <stat.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;