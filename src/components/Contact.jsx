import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // في تطبيق حقيقي، سيتم إرسال البيانات إلى خادم
    alert('شكراً لتواصلك معنا. سنرد عليك قريباً.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-green-900 mb-4 text-center">التواصل معنا</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          نرحب بتواصلكم معنا. يمكنكم التواصل من خلال النموذج أدناه أو المعلومات المباشرة
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold text-green-900 mb-6">معلومات التواصل</h3>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-3xl text-green-700">📍</div>
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">العنوان</h4>
                  <p className="text-gray-700">بغداد - العراق</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl text-green-700">📞</div>
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">الهاتف</h4>
                  <p className="text-gray-700">+964 (0) XXX XXXX XXX</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl text-green-700">📧</div>
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">البريد الإلكتروني</h4>
                  <p className="text-gray-700">info@aburishha.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl text-green-700">🕐</div>
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">ساعات العمل</h4>
                  <p className="text-gray-700">السبت - الخميس: 9:00 - 17:00</p>
                  <p className="text-gray-700">الجمعة: مغلق</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-green-50 rounded-lg border-r-4 border-green-700">
              <h4 className="font-semibold text-green-900 mb-3">تابعونا</h4>
              <div className="flex gap-4">
                <a href="#" className="text-2xl hover:text-green-700 transition">📱</a>
                <a href="#" className="text-2xl hover:text-green-700 transition">👥</a>
                <a href="#" className="text-2xl hover:text-green-700 transition">🎬</a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-green-900 mb-6">نموذج التواصل</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-green-900 mb-2">الاسم الكامل</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-green-900 mb-2">البريد الإلكتروني</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200"
                  placeholder="بريدك الإلكتروني"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-green-900 mb-2">رقم الهاتف</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200"
                  placeholder="رقم هاتفك"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-green-900 mb-2">الموضوع</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200"
                  placeholder="موضوع الرسالة"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-green-900 mb-2">الرسالة</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200 resize-none"
                  placeholder="اكتب رسالتك هنا"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition"
              >
                إرسال الرسالة
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
