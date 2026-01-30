import React from 'react';

export default function Hero({ navigateTo }) {
  return (
    <section className="bg-gradient-to-b from-green-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="w-full h-96 bg-gradient-to-br from-green-700 to-green-900 rounded-lg shadow-2xl flex items-center justify-center">
              <div className="text-center text-white">
                <div className="text-8xl font-bold mb-4">أ ر</div>
                <p className="text-2xl font-semibold">عشيرة أبو ريشة التميمي</p>
                <p className="text-lg mt-2">من عشائر بني تميم العريقة</p>
              </div>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-6">
              أهلاً وسهلاً بك
            </h2>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              عشيرة أبو ريشة التميمي إحدى فروع عشيرة بني تميم العريقة، لها وجود اجتماعي معروف في بغداد. تتميز العشيرة بتمسكها بالأعراف العشائرية الأصيلة، وبوحدة موقف أبنائها في القضايا المصيرية.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              يُعرف عنها السعي للحلول السلمية ومعالجة النزاعات بالحكمة والعُرف، مع احترام القانون والدولة.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => navigateTo('about')}
                className="bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-lg font-semibold transition"
              >
                تعرف على العشيرة
              </button>
              <button 
                onClick={() => navigateTo('contact')}
                className="bg-yellow-500 hover:bg-yellow-600 text-green-900 px-8 py-3 rounded-lg font-semibold transition"
              >
                تواصل معنا
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
