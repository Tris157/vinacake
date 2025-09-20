import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Tùy chọn 1: Gửi qua Zalo (cần thay your-zalo-id bằng ID thật)
    sendViaZalo();
    
    // Tùy chọn 2: Gửi email (cần cấu hình EmailJS)
    // sendViaEmail();
    
    // Tùy chọn 3: Lưu vào database (cần backend API)
    // sendToDatabase();
  };

  const sendViaZalo = () => {
    try {
      const message = `🌟 LIÊN HỆ TỪ WEBSITE VINACAKE 🌟

👤 Họ tên: ${formData.name}
📱 SĐT: ${formData.phone}
📧 Email: ${formData.email}

💬 Tin nhắn:
${formData.message}

---
Gửi từ website Vinacake`;
      
      const encodedMessage = encodeURIComponent(message);
      
      // QUAN TRỌNG: Thay 'your-zalo-id' bằng ID Zalo thực của bạn
      // Ví dụ: https://zalo.me/0123456789 hoặc https://zalo.me/vinacake.official
      const zaloUrl = `https://zalo.me/0962141646?text=${encodedMessage}`;
      
      window.open(zaloUrl, '_blank');
      
      setSubmitStatus('success');
      setFormData({ name: '', phone: '', email: '', message: '' });
    } catch (error) {
      console.error('Lỗi gửi tin nhắn:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }
  };

  // Tùy chọn gửi email qua EmailJS (cần cài đặt và cấu hình)
  const sendViaEmail = async () => {
    try {
      // Cần cài đặt: npm install @emailjs/browser
      // import emailjs from '@emailjs/browser';
      
      // const templateParams = {
      //   from_name: formData.name,
      //   from_phone: formData.phone,
      //   from_email: formData.email,
      //   message: formData.message,
      //   to_email: 'info@vinacake.com'
      // };
      
      // await emailjs.send(
      //   'YOUR_SERVICE_ID',
      //   'YOUR_TEMPLATE_ID', 
      //   templateParams,
      //   'YOUR_PUBLIC_KEY'
      // );
      
      setSubmitStatus('success');
      setFormData({ name: '', phone: '', email: '', message: '' });
    } catch (error) {
      console.error('Lỗi gửi email:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }
  };

  // Tùy chọn gửi lên server/database
  const sendToDatabase = async () => {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', phone: '', email: '', message: '' });
      } else {
        throw new Error('Lỗi server');
      }
    } catch (error) {
      console.error('Lỗi gửi lên server:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Hotline',
      content: '0962.141.646',
      description: '24/7 hỗ trợ khách hàng',
      action: 'tel:0962141646'
    },
    {
      icon: MessageCircle,
      title: 'Zalo',
      content: 'Chat ngay',
      description: 'Phản hồi nhanh trong 5 phút',
      action: 'https://zalo.me/0962141646'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@vinacake.com',
      description: 'Gửi yêu cầu chi tiết',
      action: 'mailto:info@vinacake.com'
    },
    {
      icon: MapPin,
      title: 'Địa chỉ',
      content: 'Thôn Khương Mỹ, Xã Tam Xuân',
      description: 'TP. Đà Nẵng',
      action: '#'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50 animate-on-scroll">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4 animate-scaleIn delay-200">
            <MessageCircle className="w-4 h-4 mr-2" />
            Liên hệ với chúng tôi
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 animate-fadeInUp delay-300">
            Sẵn sàng
            <span className="text-green-600 block animate-fadeInLeft delay-400">phục vụ bạn</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fadeInUp delay-500">
            Hãy liên hệ với chúng tôi để được tư vấn và đặt hàng. Đội ngũ hỗ trợ 24/7 luôn sẵn sàng giúp đỡ bạn!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 animate-fadeInLeft delay-600">
            <div className="space-y-6 animate-fadeInUp delay-700">
              <div className="animate-fadeInUp delay-800">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 animate-fadeInUp delay-900">Thông tin liên hệ</h3>
                <p className="text-gray-600 mb-6 animate-fadeInUp delay-1000">
                  Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn với dịch vụ tốt nhất.
                </p>
              </div>

              <div className="space-y-4 animate-fadeInUp delay-1100">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.action}
                    target={info.action.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group hover-lift animate-scaleIn"
                    style={{animationDelay: `${1.2 + index * 0.1}s`}}
                  >
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-all duration-300 hover-scale">
                      <info.icon className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 group-hover:text-green-600 transition-all duration-300">
                        {info.title}
                      </h4>
                      <p className="text-green-600 font-medium">{info.content}</p>
                      <p className="text-sm text-gray-600">{info.description}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Business Hours */}
              <div className="bg-white rounded-xl shadow-sm p-6 hover-lift transition-all duration-300 animate-scaleIn delay-1600">
                <div className="flex items-center space-x-3 mb-4 animate-fadeInUp delay-1700">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center hover-scale">
                    <Clock className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Giờ làm việc</h4>
                    <p className="text-sm text-gray-600">Thời gian phục vụ</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm animate-fadeInUp delay-1800">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Thứ 2 - Thứ 6:</span>
                    <span className="font-medium text-gray-900">8:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Thứ 7 - Chủ nhật:</span>
                    <span className="font-medium text-gray-900">8:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Hotline 24/7:</span>
                    <span className="font-medium text-green-600">Luôn sẵn sàng</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 animate-fadeInRight delay-600">
            <div className="bg-white rounded-2xl shadow-xl p-8 hover-lift transition-all duration-500">
              <div className="mb-8 animate-fadeInUp delay-700">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 animate-fadeInUp delay-800">Gửi tin nhắn cho chúng tôi</h3>
                <p className="text-gray-600 animate-fadeInUp delay-900">
                  Điền thông tin bên dưới và chúng tôi sẽ liên hệ với bạn sớm nhất có thể.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 animate-fadeInUp delay-1000">
                <div className="grid md:grid-cols-2 gap-6 animate-fadeInUp delay-1100">
                  <div className="animate-fadeInLeft delay-1200">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 hover:border-green-300"
                      placeholder="Nhập họ và tên"
                    />
                  </div>
                  <div className="animate-fadeInRight delay-1300">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 hover:border-green-300"
                      placeholder="0123.456.789"
                    />
                  </div>
                </div>

                <div className="animate-fadeInUp delay-1400">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 hover:border-green-300"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="animate-fadeInUp delay-1500">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Tin nhắn *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 hover:border-green-300"
                    placeholder="Nhập nội dung tin nhắn của bạn..."
                  />
                </div>

                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 group hover-lift animate-fadeInUp delay-1600"
                  type="submit"
                  disabled={isSubmitting}
                >
                  <Send className={`w-5 h-5 transition-transform duration-300 ${isSubmitting ? 'animate-spin' : 'group-hover:translate-x-2'}`} />
                  <span>{isSubmitting ? 'Đang gửi...' : 'Gửi tin nhắn qua Zalo'}</span>
                </button>
              </form>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg animate-fadeInUp">
                  <p className="text-sm text-green-700 text-center font-medium">
                    ✅ Tin nhắn đã được gửi thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.
                  </p>
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg animate-fadeInUp">
                  <p className="text-sm text-red-700 text-center font-medium">
                    ❌ Có lỗi xảy ra. Vui lòng thử lại hoặc liên hệ trực tiếp qua hotline.
                  </p>
                </div>
              )}
              
              {submitStatus === 'idle' && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg animate-fadeInUp delay-1700">
                  <p className="text-sm text-green-700 text-center">
                    Khi bấm gửi, tin nhắn sẽ được chuyển đến Zalo của chúng tôi để được hỗ trợ nhanh nhất!
                  </p>
                </div>
              )}
              
              {/* Alternative Contact Methods */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-green-700 text-center">
                  Hoặc liên hệ trực tiếp:
                </p>
                <div className="flex justify-center space-x-4 mt-3">
                  <a
                    href="tel:0962141646"
                    className="text-sm text-blue-600 hover:text-blue-800 transition-colors duration-300"
                  >
                    📞 Gọi ngay
                  </a>
                  <a
                    href="mailto:info@vinacake.com"
                    className="text-sm text-blue-600 hover:text-blue-800 transition-colors duration-300"
                  >
                    ✉️ Gửi email
                  </a>
                  <a
                    href="https://zalo.me/0962141646"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-800 transition-colors duration-300"
                  >
                    💬 Chat Zalo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;