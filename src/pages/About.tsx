/**
 * Project Signature: koraplus
 */
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
       <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-bl-full"></div>
          
          <h1 className="text-4xl font-black text-gray-900 mb-8">من <span className="text-red-600">نحن</span></h1>
          
          <div className="prose prose-lg text-gray-700 leading-relaxed space-y-8 text-justify">
             <p className="text-xl font-bold text-gray-800 leading-normal">
               "الكورة بلس" هي منصة إخبارية رياضية مصرية وعربية، انطلقت لتكون نافذة حقيقية وموثوقة لكل عشاق الرياضة بمختلف أنواعها.
             </p>
             
             <section>
                <h3 className="text-2xl font-black text-gray-900 mb-4 pb-2 border-b-2 border-red-100 inline-block">رسالتنا</h3>
                <p>نسعى لتقديم تغطية إخبارية شاملة ودقيقة، تلتزم بأعلى معايير المهنية والمصداقية، لإثراء المحتوى الرياضي العربي وتلبية احتياجات القارئ من المعرفة والمعلومة الصحيحة في وقتها.</p>
             </section>

             <section>
                <h3 className="text-2xl font-black text-gray-900 mb-4 pb-2 border-b-2 border-red-100 inline-block">رؤيتنا</h3>
                <p>أن نصبح المرجع الأول للخبر الرياضي في المنطقة العربية، من خلال مواكبة أحدث التطورات التكنولوجية في عالم الصحافة الرقمية وتقديم تجربة مستخدم فريدة تجمع بين المتعة والدقة.</p>
             </section>

             <section className="bg-slate-900 text-white p-8 rounded-2xl">
                <h3 className="text-2xl font-black mb-6 text-red-500">سياسة التحرير</h3>
                <ul className="space-y-4 text-gray-300">
                   <li className="flex gap-3"><span className="text-red-500 font-bold">•</span> الدقة والتحقق من الخبر قبل النشر.</li>
                   <li className="flex gap-3"><span className="text-red-500 font-bold">•</span> الحياد التام والابتعاد عن التعصب الرياضي.</li>
                   <li className="flex gap-3"><span className="text-red-500 font-bold">•</span> احترام حقوق الملكية الفكرية وخصوصية الأفراد.</li>
                   <li className="flex gap-3"><span className="text-red-500 font-bold">•</span> توفير مساحة لمختلف الآراء دون تمييز.</li>
                </ul>
             </section>
          </div>
       </div>
    </div>
  );
};

export default About;
