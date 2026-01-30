import React from 'react';

export default function Gallery() {
  const galleryItems = [
    {
      title: 'التجمعات العشائرية',
      description: 'لقاءات واجتماعات العشيرة',
      color: 'bg-green-100'
    },
    {
      title: 'الفعاليات والمناسبات',
      description: 'الاحتفالات والفعاليات المجتمعية',
      color: 'bg-yellow-100'
    },
    {
      title: 'الأنشطة الاجتماعية',
      description: 'المبادرات والأنشطة الخيرية',
      color: 'bg-green-100'
    },
    {
      title: 'التراث والتقاليد',
      description: 'الحفاظ على التراث العشائري الأصيل',
      color: 'bg-yellow-100'
    },
    {
      title: 'الشخصيات البارزة',
      description: 'رجال العشيرة والقيادات',
      color: 'bg-green-100'
    },
    {
      title: 'الإنجازات والمشاريع',
      description: 'المشاريع التنموية والإنجازات',
      color: 'bg-yellow-100'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-green-900 mb-4 text-center">معرض الصور</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          صور توثيقية تعكس حياة العشيرة وأنشطتها وفعالياتها المختلفة
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {galleryItems.map((item, index) => (
            <div key={index} className={`${item.color} p-8 rounded-lg shadow-md hover:shadow-xl transition cursor-pointer h-48 flex flex-col justify-center items-center text-center border-2 border-green-200 hover:border-green-700`}>
              <div className="text-5xl mb-4">📷</div>
              <h3 className="text-xl font-semibold text-green-900 mb-2">{item.title}</h3>
              <p className="text-gray-700">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-green-700">
          <h3 className="text-2xl font-semibold text-green-900 mb-4">مشاركة الصور</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            نرحب بمشاركتكم الصور والذكريات التي توثق تاريخ وحاضر عشيرة أبو ريشة التميمي. يمكنكم التواصل معنا لمشاركة صوركم وقصصكم.
          </p>
          <p className="text-gray-700 leading-relaxed">
            الصور تحكي قصصاً وتحافظ على الذاكرة الجماعية للعشيرة، وتعكس قيمنا وتقاليدنا الأصيلة.
          </p>
        </div>
      </div>
    </section>
  );
}
