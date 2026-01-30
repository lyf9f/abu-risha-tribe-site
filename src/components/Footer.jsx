import React from 'react';

export default function Footer({ navigateTo }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-green-900 font-bold">
                أ ر
              </div>
              عشيرة أبو ريشة
            </h3>
            <p className="text-green-200 text-sm">
              عشيرة أبو ريشة التميمي من عشائر بني تميم العريقة، تتمسك بالأعراف الأصيلة وتسعى للسلم الاجتماعي.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">الروابط السريعة</h4>
            <ul className="space-y-2 text-green-200">
              <li><button onClick={() => navigateTo('home')} className="hover:text-white transition">الرئيسية</button></li>
              <li><button onClick={() => navigateTo('about')} className="hover:text-white transition">عن العشيرة</button></li>
              <li><button onClick={() => navigateTo('values')} className="hover:text-white transition">القيم والمبادئ</button></li>
              <li><button onClick={() => navigateTo('social-role')} className="hover:text-white transition">الدور الاجتماعي</button></li>
              <li><button onClick={() => navigateTo('leadership')} className="hover:text-white transition">القيادة</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">أقسام أخرى</h4>
            <ul className="space-y-2 text-green-200">
              <li><button onClick={() => navigateTo('gallery')} className="hover:text-white transition">معرض الصور</button></li>
              <li><button onClick={() => navigateTo('contact')} className="hover:text-white transition">التواصل معنا</button></li>
              <li><a href="#" className="hover:text-white transition">الأخبار</a></li>
              <li><a href="#" className="hover:text-white transition">الفعاليات</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">تواصل معنا</h4>
            <div className="space-y-3 text-green-200 text-sm">
              <p>📍 بغداد - العراق</p>
              <p>📞 +964 (0) XXX XXXX XXX</p>
              <p>📧 info@aburishha.com</p>
              <div className="flex gap-3 mt-4">
                <a href="#" className="text-2xl hover:text-yellow-400 transition">f</a>
                <a href="#" className="text-2xl hover:text-yellow-400 transition">𝕏</a>
                <a href="#" className="text-2xl hover:text-yellow-400 transition">📷</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-green-800 pt-8">
          <div className="grid md:grid-cols-2 gap-4 text-green-200 text-sm">
            <div>
              <p>&copy; {currentYear} عشيرة أبو ريشة التميمي. جميع الحقوق محفوظة.</p>
            </div>
            <div className="md:text-left">
              <p>تم تطوير الموقع بعناية لتعكس هوية وقيم العشيرة الأصيلة</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
