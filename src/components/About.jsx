import React from 'react';

export default function About() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-green-900 mb-8 text-center">عن العشيرة</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-green-800 mb-4">النسب والانتماء</h3>
              <div className="space-y-4 text-gray-700">
                <p className="leading-relaxed">
                  <span className="font-semibold text-green-900">الاسم:</span> عشيرة أبو ريشة التميمي
                </p>
                <p className="leading-relaxed">
                  <span className="font-semibold text-green-900">الانتماء:</span> عشيرة بني تميم العريقة
                </p>
                <p className="leading-relaxed">
                  <span className="font-semibold text-green-900">الموقع الرئيسي:</span> بغداد والعراق
                </p>
                <p className="leading-relaxed">
                  <span className="font-semibold text-green-900">الطابع:</span> عشائري - اجتماعي
                </p>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold text-green-800 mb-4">الانتشار الجغرافي</h3>
              <div className="space-y-4 text-gray-700">
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="font-semibold text-green-900 mb-2">الحضور الرئيسي</p>
                  <p>بغداد وضواحيها، مع امتدادات عشائرية في مناطق أخرى ضمن بني تميم</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="font-semibold text-green-900 mb-2">السمعة العشائرية</p>
                  <p>تحظى بتقدير واحترام ضمن محيطها العشائري والاجتماعي، وثقلها مستمد من تاريخها العريق</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-yellow-50 p-8 rounded-lg border-r-4 border-green-700">
          <h3 className="text-2xl font-semibold text-green-900 mb-4">النبذة التعريفية</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            عشيرة أبو ريشة التميمي إحدى فروع عشيرة بني تميم العريقة، لها وجود اجتماعي معروف في بغداد. تتميز العشيرة بتمسكها بالأعراف العشائرية الأصيلة، وبوحدة موقف أبنائها في القضايا المصيرية، خاصة ما يتعلق بالأرض والحقوق.
          </p>
          <p className="text-gray-700 leading-relaxed">
            يُعرف عنها السعي للحلول السلمية ومعالجة النزاعات بالحكمة والعُرف، مع احترام القانون والدولة. تجمع العشيرة بين الأصالة والمعاصرة، وتسعى دائماً لتعزيز السلم الاجتماعي والتعايش السلمي بين أبنائها وفي محيطها الاجتماعي الأوسع.
          </p>
        </div>
      </div>
    </section>
  );
}
