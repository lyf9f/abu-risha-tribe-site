import React from 'react';

export default function Values() {
  const values = [
    {
      title: 'التمسك بالأرض والهوية',
      description: 'الحفاظ على الجذور والانتماء الأصيل، والدفاع عن الأرض والحقوق التاريخية',
      icon: '🌍'
    },
    {
      title: 'احترام العُرف العشائري',
      description: 'التمسك بالتقاليد والأعراف المرعية والأصيلة التي تحكم العلاقات الاجتماعية',
      icon: '📜'
    },
    {
      title: 'التكاتف الاجتماعي',
      description: 'التعاون والتضامن بين أبناء العشيرة في السراء والضراء',
      icon: '🤝'
    },
    {
      title: 'نصرة الحق',
      description: 'الوقوف مع العدل والحقيقة، والدفاع عن المظلومين والحقوق المشروعة',
      icon: '⚖️'
    },
    {
      title: 'السلم المجتمعي',
      description: 'تعزيز التعايش والاستقرار الاجتماعي، والسعي للحلول السلمية للنزاعات',
      icon: '☮️'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-green-900 mb-4 text-center">القيم والمبادئ الأساسية</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          تستند عشيرة أبو ريشة التميمي إلى مجموعة من القيم الأصيلة التي تشكل أساس هويتها وتوجه سلوك أبنائها
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition border-t-4 border-green-700">
              <div className="text-4xl mb-4">{value.icon}</div>
              <h3 className="text-xl font-semibold text-green-900 mb-3">{value.title}</h3>
              <p className="text-gray-700 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-green-100 p-8 rounded-lg border-l-4 border-green-700">
          <h3 className="text-2xl font-semibold text-green-900 mb-4">أهمية هذه القيم</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            تشكل هذه القيم الأساس الذي يربط أبناء العشيرة ببعضهم، وتوجه تفاعلاتهم مع المجتمع والدولة. إنها ليست مجرد مبادئ نظرية، بل هي ممارسات حية تنعكس في سلوك الأفراد والعشيرة ككل.
          </p>
          <p className="text-gray-700 leading-relaxed">
            من خلال التمسك بهذه القيم، تحافظ العشيرة على تماسكها وقوتها، وتساهم في بناء مجتمع أكثر استقراراً وعدلاً وتعايشاً سلمياً.
          </p>
        </div>
      </div>
    </section>
  );
}
