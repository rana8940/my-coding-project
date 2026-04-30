"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Mission1() {
  const [code, setCode] = useState(`# انسخ الكود من الـ AI وضعه هنا
name = input("ما اسمك؟ ")
seat = input("رقم المقعد؟ ")
print("Welcome " + name + " in seat " + seat)`);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#4338ca] text-white flex flex-col items-center justify-between p-4" dir="rtl">
      
      {/* هيدر المهمة */}
      <header className="max-w-5xl w-full text-center py-10 bg-white/10 backdrop-blur-md rounded-[40px] border border-white/20 shadow-2xl mt-6">
        <h1 className="text-4xl md:text-6xl font-black text-yellow-400 drop-shadow-lg">
          🚀 المهمة 1: تشغيل المحرك
        </h1>
        <p className="text-xl md:text-2xl mt-4 text-zinc-200 font-bold">
          أهلاً بك في أول تجربة عملية! لنحول طلبات الكابتن سليم إلى واقع.
        </p>
      </header>

      <main className="max-w-5xl w-full my-10 space-y-12">
        
        {/* 1. الموقف / المهمة */}
        <section className="bg-black/40 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border border-white/10 shadow-2xl">
          <span className="text-7xl block text-center mb-6">👤</span>
          <h3 className="text-3xl font-black text-yellow-300 mb-6 border-b border-yellow-400/30 pb-4 italic">1. المهمة (The Mission)</h3>
          <p className="text-2xl md:text-3xl leading-relaxed text-zinc-100">
            كابتن <span className="text-blue-400 font-bold underline">سليم</span> طيار محترف، يحتاج لمساعدتك! 
            يريد برنامجاً ذكياً يظهر على شاشات الركاب، يسأل كل راكب عن <span className="text-pink-400 font-bold underline">اسمه</span>، ثم يطبع له رسالة ترحيبية خاصة تجعله يشعر بالسعادة والراحة في الرحلة.
          </p>
        </section>

        {/* 2. التفكيك المنطقي - محتوى مكبّر ومفصل */}
        <section className="bg-indigo-900/40 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border border-white/10 shadow-2xl">
          <span className="text-7xl block text-center mb-6">🧠</span>
          <h3 className="text-3xl font-black text-blue-300 mb-6 border-b border-blue-400/30 pb-4 italic">2. التفكيك (The Logic)</h3>
          <div className="space-y-6 text-xl md:text-2xl">
             <p className="font-bold text-white underline mb-4 text-3xl">خريطة الحل في عقلك:</p>
             <ul className="space-y-6">
                <li className="flex items-start gap-4 bg-white/5 p-4 rounded-2xl">
                   <span className="bg-blue-500 text-white p-2 rounded-full font-bold">1</span>
                   <p><b>مرحلة الاستقبال (Input):</b> نجهز السؤال (ما اسمك؟) لنحصل على المعلومة من الراكب.</p>
                </li>
                <li className="flex items-start gap-4 bg-white/5 p-4 rounded-2xl">
                   <span className="bg-pink-500 text-white p-2 rounded-full font-bold">2</span>
                   <p><b>مرحلة الحفظ (Variable):</b> الكمبيوتر يحتاج لمكان يسمى &quot;المتغير&quot; ليخزن فيه الاسم مؤقتاً.</p>
                </li>
                <li className="flex items-start gap-4 bg-white/5 p-4 rounded-2xl">
                   <span className="bg-green-500 text-white p-2 rounded-full font-bold">3</span>
                   <p><b>مرحلة الرد (Output):</b> ندمج كلمة الترحيب الثابتة مع الاسم المخزن لنخرج بالنتيجة النهائية.</p>
                </li>
             </ul>
             <div className="mt-8 bg-yellow-400/20 p-6 rounded-2xl border-l-8 border-yellow-400 italic">
                💡 تذكر يا مهندس: الكود هو مجرد ترجمة لخطوات عقلك المنطقية!
             </div>
          </div>
        </section>

        {/* 3. محطة القيادة - الـ Prompt الاحترافي */}
        <section className="bg-black/60 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border-2 border-blue-500/30 shadow-2xl">
          <span className="text-7xl block text-center mb-6">🤖</span>
          <h3 className="text-3xl font-black text-blue-400 mb-6 italic text-center underline">3. القيادة (The AI Command)</h3>
          <p className="text-xl text-zinc-300 text-center mb-6">انسخ هذا الأمر (Prompt) وأرسله للمساعد الذكي:</p>
          <div className="bg-indigo-950 p-8 rounded-3xl border-2 dashed border-blue-400 text-blue-200 text-2xl font-mono text-center leading-relaxed">
            &quot;من فضلك اكتب لي كود بايثون يطلب من المستخدم إدخال اسمه، ثم يطبع رسالة ترحيبية خاصة تبدأ بـ: أهلاً بك مع كابتن سليم يا..&quot;
          </div>
        </section>

        {/* 4. محطة التنفيذ - التشغيل */}
        <section className="bg-white/10 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border border-white/20 shadow-2xl">
          <span className="text-7xl block text-center mb-6">💻</span>
          <h3 className="text-3xl font-black text-green-400 mb-6 italic">4. التنفيذ (Run the Code)</h3>
          <textarea 
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-48 bg-black/50 text-green-400 p-6 rounded-3xl border border-white/10 font-mono text-xl mb-6 focus:ring-4 ring-green-500/30 outline-none"
            style={{ direction: 'ltr' }}
          />
          <button 
            onClick={() => alert("تم إرسال الكود للمحرك بنجاح! 🚀")}
            className="w-full bg-green-500 hover:bg-green-400 text-white font-black py-6 rounded-3xl text-3xl shadow-xl transition-all active:scale-95"
          >
            تشغيل المحرك (Run) ➔
          </button>
        </section>

        {/* أزرار التنقل */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center py-10 font-black">
          <Link href="/" className="px-12 py-5 bg-white/10 border border-white/20 rounded-full text-2xl hover:bg-white/20 transition-all">
            🔙 العودة للرئيسية
          </Link>
          <Link href="/mission2" className="px-16 py-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-indigo-900 rounded-full text-3xl shadow-[0_10px_40px_rgba(250,204,21,0.4)] hover:scale-105 transition-all">
            المهمة التالية 🍕 ➔
          </Link>
        </div>

      </main>

      {/* الفوتر الأسطوري المعتمد للمهندسة رنا */}
      <footer className="w-full max-w-5xl bg-black/60 backdrop-blur-xl border-t-4 border-yellow-400 rounded-t-[60px] p-10 shadow-2xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-right">
            <p className="text-blue-400 font-black text-xl mb-3 uppercase">إشراف وتوجيه:</p>
            <div className="flex flex-col gap-2 text-white font-black text-3xl">
              <span>د/ أمل حسن</span>
              <span>م/ محمد عادل</span>
            </div>
          </div>
          <div className="text-center">
            <p className="text-pink-400 font-black text-xl mb-2 uppercase tracking-widest">المهندسة المبتكرة</p>
            <h2 className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">رنا محمد حسن</h2>
            <p className="text-blue-300 font-bold mt-2 text-xl italic">01118936625</p>
          </div>
        </div>
        <div className="text-center mt-10 pt-6 border-t border-white/10 text-zinc-400 font-bold text-lg">
          &copy; 2026 Engineer Rana — جميع الحقوق محفوظة 💎
        </div>
      </footer>
    </div>
  );
}