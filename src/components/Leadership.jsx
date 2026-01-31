import React from 'react';

export default function Leadership() {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-green-900 mb-4 text-center">القيادة</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          تتمتع عشيرة أبو ريشة التميمي برئاسة حكيمة وقيادة عادلة تسعى لخدمة العشيرة والمجتمع
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl overflow-hidden border-t-4 border-green-700">
            <div className="grid md:grid-cols-3 gap-0">
              {/* صورة الرئيس */}
              <div className="md:col-span-1 bg-gradient-to-br from-green-700 to-green-900 p-8 flex items-center justify-center min-h-96">
                <div className="text-center">
                  <img 
                    src="/alaa-abu-risha.jpg" 
                    alt="الحاج علاء حسين أبوريشة التميمي" 
                    className="w-48 h-64 object-cover rounded-lg shadow-2xl mb-4 border-4 border-yellow-400"
                  />
                  <p className="text-white font-semibold mt-4">الحاج علاء حسين</p>
                  <p className="text-yellow-300 text-sm">رئيس العشيرة</p>
                </div>
              </div>

              {/* معلومات الرئيس */}
              <div className="md:col-span-2 p-8">
                <h3 className="text-3xl font-bold text-green-900 mb-2">
                  الحاج علاء حسين أبوريشة التميمي
                </h3>
                <p className="text-yellow-600 font-semibold mb-6">رئيس عشيرة أبو ريشة التميمي</p>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-green-900 mb-3">النسب والانتماء</h4>
                    <p className="text-gray-700 leading-relaxed">
                      الحاج علاء حسين أبوريشة التميمي، من أبناء عشيرة أبو ريشة التميمي، ينتمي إلى عشائر بني تميم العريقة. يحمل لقب الحاج تكريماً لحجه إلى بيت الله الحرام.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-green-900 mb-3">الدور والمسؤولية</h4>
                    <p className="text-gray-700 leading-relaxed">
                      يتولى الحاج علاء حسين قيادة عشيرة أبو ريشة التميمي بحكمة وعدل، ويسعى لتعزيز قيم العشيرة الأصيلة وتحقيق مصالح أبنائها. يعتمد على الحكمة والعُرف العشائري في معالجة القضايا والنزاعات.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-green-900 mb-3">المبادئ والقيم</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex gap-3">
                        <span className="text-green-700 font-bold">✓</span>
                        <span>العدل والمساواة بين أبناء العشيرة</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-green-700 font-bold">✓</span>
                        <span>احترام الأعراف العشائرية الأصيلة</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-green-700 font-bold">✓</span>
                        <span>السعي للحلول السلمية والحكيمة</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-green-700 font-bold">✓</span>
                        <span>تعزيز السلم الاجتماعي والتعايش</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-green-700 font-bold">✓</span>
                        <span>احترام القانون والدولة</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-green-900 mb-3">الإنجازات والمساهمات</h4>
                    <p className="text-gray-700 leading-relaxed">
                      تحت قيادة الحاج علاء حسين، حققت العشيرة استقراراً اجتماعياً وساهمت بفعالية في حل النزاعات العشائرية وتعزيز السلم الأهلي. كما عملت على الحفاظ على التراث والقيم الأصيلة للعشيرة.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* رسالة من الرئيس */}
          <div className="mt-12 bg-green-50 p-8 rounded-lg border-l-4 border-green-700">
            <h3 className="text-2xl font-semibold text-green-900 mb-4">كلمة الرئيس</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              "عشيرة أبو ريشة التميمي هي أسرة واحدة متماسكة، ننتمي إلى بني تميم العريقة. نسعى دائماً لتحقيق العدل والمساواة بين أبنائنا، ونعمل على حل نزاعاتنا بالحكمة والعُرف. إننا ملتزمون بقيمنا الأصيلة وبدورنا الاجتماعي في خدمة المجتمع والدولة."
            </p>
            <p className="text-gray-700 leading-relaxed">
              "التعايش السلمي والاستقرار الاجتماعي هما أساس قوتنا. نحن نؤمن بأن الحوار والتسامح هما الطريق الأمثل لحل الخلافات. معاً، نبني مستقبلاً أفضل لأبنائنا وللمجتمع الذي ننتمي إليه."
            </p>
            <p className="text-green-900 font-semibold mt-4">- الحاج علاء حسين أبوريشة التميمي</p>
          </div>
        </div>
      </div>
    </section>
  );
}
