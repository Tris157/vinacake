import React from 'react';
import { Check, Star, Zap, ShoppingCart } from 'lucide-react';

const Pricing = () => {
  const pricingData = [
    {
      category: 'Bánh Chưng Truyền Thống',
      popular: true,
      items: [
        { size: 'Loại 1 (600g)', price: '65,000', description: '3-4 người ăn' },
        { size: 'Loại 2 (800g)', price: '85,000', description: '5-6 người ăn' },
        { size: 'Loại 3 (1kg)', price: '105,000', description: '7-8 người ăn' },
      ],
      features: ['Gạo tẻ hạt dài cao cấp', 'Đậu xanh cát Hưng Yên', 'Thịt ba chỉ tươi ngon', 'Lá dong tự nhiên'],
      image: '/images/banh-chung-small.jpg'
    },
    {
      category: 'Bánh Tét Truyền Thống',
      popular: false,
      items: [
        { size: 'Loại 1 (500g)', price: '55,000', description: '3-4 người ăn' },
        { size: 'Loại 2 (700g)', price: '75,000', description: '4-5 người ăn' },
        { size: 'Loại 3 (900g)', price: '95,000', description: '6-7 người ăn' },
      ],
      features: ['Gạo tẻ Jasmine thơm dẻo', 'Đậu xanh nguyên chất', 'Thịt heo sạch', 'Lá chuối tươi xanh'],
      image: '/images/banh-tet-small.jpg'
    },
    {
      category: 'Củ Kiệu Chua Ngọt',
      popular: false,
      items: [
        { size: 'Hộp 500g', price: '45,000', description: 'Gia đình nhỏ' },
        { size: 'Hộp 1kg', price: '85,000', description: 'Gia đình lớn' },
        { size: 'Hộp 2kg', price: '160,000', description: 'Tiệc lớn' },
      ],
      features: ['Củ kiệu tươi ngon', 'Không chất bảo quản', 'Công thức gia truyền', 'Đóng hộp tiện lợi'],
      image: '/images/cu-kieu-small.jpg'
    }
  ];

  const contactZalo = () => {
    window.open('https://zalo.me/0962141646', '_blank');
  };

  return (
    <section id="pricing" className="py-20 bg-white animate-on-scroll">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium mb-4 animate-scaleIn delay-200">
            <Star className="w-4 h-4 mr-2" />
            Bảng giá sản phẩm
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 animate-fadeInUp delay-300">
            Giá cả
            <span className="text-orange-500 block animate-fadeInLeft delay-400">minh bạch</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fadeInUp delay-500">
            Bảng giá chính thức từ Công ty TNHH Tri Tín Thịnh. Chất lượng đảm bảo, giá cả hợp lý!
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 animate-fadeInUp delay-600">
          {pricingData.map((category, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-xl border transition-all duration-500 hover:shadow-2xl hover-lift animate-scaleIn ${
                category.popular ? 'border-green-300 ring-2 ring-green-200' : 'border-gray-200'
              }`}
              style={{animationDelay: `${0.7 + index * 0.1}s`}}
            >
              {category.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-1 animate-bounce-slow">
                    <Zap className="w-4 h-4" />
                    <span>Phổ biến nhất</span>
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Category Header */}
                <div className="text-center mb-6 animate-fadeInUp delay-300">
                  <img
                    src={category.image}
                    alt={category.category}
                    className="w-20 h-20 object-cover rounded-full mx-auto mb-4 shadow-lg hover-scale transition-all duration-500"
                  />
                  <h3 className="text-2xl font-bold text-gray-900 animate-fadeInUp delay-400">{category.category}</h3>
                </div>

                {/* Pricing Items */}
                <div className="space-y-4 mb-6 animate-fadeInUp delay-500">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className={`p-4 rounded-lg border-2 transition-all duration-300 hover-lift ${
                        itemIndex === 0 ? 'border-green-300 bg-green-50' : 'border-gray-200'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <div>
                          <h4 className="font-semibold text-gray-900">{item.size}</h4>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-xl font-bold text-green-600 animate-bounce-slow">
                            {item.price}đ
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8 animate-fadeInUp delay-600">
                  <h4 className="font-semibold text-gray-900 animate-fadeInUp delay-700">Đặc điểm:</h4>
                  {category.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2 hover:translate-x-2 transition-transform duration-300">
                      <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button 
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 hover-lift animate-fadeInUp delay-800 flex items-center justify-center space-x-2 ${
                    category.popular 
                      ? 'bg-green-600 hover:bg-green-700 text-white' 
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                  onClick={contactZalo}
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Đặt hàng ngay</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Company Info */}
        <div className="mt-16 text-center animate-fadeInUp delay-1000">
          <div className="bg-gradient-to-r from-green-50 to-orange-50 rounded-2xl p-8 hover-lift transition-all duration-500">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2 animate-fadeInUp delay-1100">
                Công ty TNHH Tri Tín Thịnh
              </h3>
              <p className="text-gray-600 animate-fadeInUp delay-1200">
                Chuyên sản xuất và cung cấp bánh chưng, bánh tét, củ kiệu chất lượng cao
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="text-left animate-fadeInLeft delay-1300">
                <h4 className="font-semibold text-gray-900 mb-2">Thông tin liên hệ:</h4>
                <p className="text-gray-600">📍 Thôn Khương Mỹ, Xã Tam Xuân, TP. Đà Nẵng</p>
                <p className="text-gray-600">📞 Hotline: 0962.141.646</p>
                <p className="text-gray-600">📧 Email: info@vinacake.com</p>
              </div>
              
              <div className="text-left animate-fadeInRight delay-1400">
                <h4 className="font-semibold text-gray-900 mb-2">Ưu đãi đặc biệt:</h4>
                <p className="text-gray-600">🎁 Giảm 5% cho đơn hàng từ 10 chiếc</p>
                <p className="text-gray-600">🚚 Miễn phí giao hàng nội thành Đà Nẵng</p>
                <p className="text-gray-600">💯 Đảm bảo chất lượng 100%</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp delay-1500">
              <button
                onClick={contactZalo}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover-lift flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Đặt hàng qua Zalo</span>
              </button>
              <a
                href="tel:0962141646"
                className="border-2 border-green-600 text-green-600 hover:bg-green-50 px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover-lift flex items-center justify-center space-x-2"
              >
                <span>📞</span>
                <span>Gọi ngay: 0962.141.646</span>
              </a>
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        <div className="mt-8 text-center animate-fadeInUp delay-1600">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              <strong>Lưu ý:</strong> Giá có thể thay đổi theo thời điểm và số lượng đặt hàng. 
              Vui lòng liên hệ để được báo giá chính xác nhất!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;