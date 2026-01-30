import React from 'react';

export default function SocialRole() {
  const roles = [
    {
      title: 'حل النزاعات العشائرية',
      description: 'الإسهام الفعّال في حل النزاعات العشائرية بالحكمة والعُرف، والسعي للحلول العادلة التي ترضي الجميع',
      icon: '🕊️'
    },
    {
      title: 'تعزيز السلم الأهلي',
      description: 'العمل على تعزيز السلم الأهلي والتعايش السلمي بين مختلف الفئات والعشائر في المجتمع',
      icon: '🌟'
    },
    {
      title: 'دعم التعايش الاجتماعي',
      description: 'دعم التعايش الاجتماعي والحوار البناء بين أبناء المجتمع المختلفين',
      icon: '💪'
    },
    {
      title: 'الوقوف مع القضايا العادلة',
      description: 'الوقوف مع قضايا المجتمع العادلة والمصيرية، والدفاع عن حقوق الأفراد والجماعات',
      icon: '✊'
    },
    {
      title: 'المشاركة المدنية',
      description: 'المشاركة الفعّالة في الحياة الاجتماعية والمدنية، والإسهام في تطور المجتمع',
      icon: '🏛️'
    },
    {
      title: 'نشر الوعي الاجتماعي',
      description: 'نشر الوعي الاجتماعي والثقافي بأهمية الاستقرار والتعايش والاحترام المتبادل',
      icon: '📚'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-green-900 mb-4 text-center">الدور الاجتماعي</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          تلعب عشيرة أبو ريشة التميمي دوراً مهماً وفعالاً في المجتمع العراقي، حيث تسهم في:
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {roles.map((role, index) => (
            <div key={index} className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg shadow-md hover:shadow-lg transition border border-green-200">
              <div className="text-5xl mb-4">{role.icon}</div>
              <h3 className="text-lg font-semibold text-green-900 mb-3">{role.title}</h3>
              <p className="text-gray-700 leading-relaxed text-sm">{role.description}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-green-50 p-8 rounded-lg border-r-4 border-green-700">
            <h3 className="text-2xl font-semibold text-green-900 mb-4">التأثير الإيجابي</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-green-700 font-bold">✓</span>
                <span>تعزيز الاستقرار الاجتماعي والأمني</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-700 font-bold">✓</span>
                <span>دعم التنمية المجتمعية والاقتصادية</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-700 font-bold">✓</span>
                <span>تقوية الروابط الاجتماعية والعائلية</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-700 font-bold">✓</span>
                <span>نشر ثقافة الحوار والتسامح</span>
              </li>
            </ul>
          </div>

          <div className="bg-yellow-50 p-8 rounded-lg border-r-4 border-yellow-600">
            <h3 className="text-2xl font-semibold text-green-900 mb-4">الالتزامات المستقبلية</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-yellow-600 font-bold">→</span>
                <span>الاستمرار في دعم السلم الأهلي</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-600 font-bold">→</span>
                <span>تطوير آليات حل النزاعات</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-600 font-bold">→</span>
                <span>تعزيز التعليم والوعي الاجتماعي</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-600 font-bold">→</span>
                <span>المشاركة في بناء دولة مؤسسات قوية</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
