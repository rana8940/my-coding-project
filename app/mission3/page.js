"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Mission3() {
  const [code, setCode] = useState(`# كود فحص وزن الحقائب
weight = 25
if weight > 23:
    print("وزن زائد! يجب دفع غرامة")
else:
    print("الوزن مسموح به، رحلة سعيدة")`);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#2e1065] text-white flex flex-col items-center justify-between p-4" dir="rtl">
      
      {/* هيدر المهمة - ستايل ملكي بنفسجي */}
      <header className="max-w-5xl w-full text-center py-12 bg-white/5 backdrop-blur-xl rounded-[50px] border border-purple-500/20 shadow-2xl mt-6 relative overflow-hidden">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-600/20 blur-3xl rounded-full"></div>
        <h1 className="text-4xl md:text-6xl font-black text-purple-400 drop-shadow-lg">
          ⚖️ المهمة 3: ميزان المطار الذكي
        </h1>
        <p className="text-xl md:text-2xl mt-4 text-zinc-300 font-bold px-4">
          المبرمج ليس مجرد حاسبة، بل هو من يعلم الكمبيوتر كيف يتخذ القرار!
        </p>
      </header>

      <main className="max-w-5xl w-full my-10 space-y-12">
        
        {/* 1. الموقف الإبداعي */}
        <section className="bg-black/40 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border border-white/10 shadow-2xl">
          <span className="text-7xl block text-center mb-6">✈️</span>
          <h3 className="text-3xl font-black text-purple-300 mb-6 border-b border-purple-400/30 pb-4 italic text-right">1. الموقف (The Airport Case)</h3>
          <p className="text-2xl md:text-3xl leading-relaxed text-zinc-100 font-medium">
            موظف المطار يشعر بالتعب من فحص أوزان الحقائب يدوياً. طلب منك بناء نظام ذكي يقرأ <span className="text-purple-400 font-bold underline">وزن الحقيبة</span>: 
            إذا كان الوزن <span className="text-red-400 font-bold underline">أكبر من 23 كجم</span> يخبره فوراً بوجود غرامة، وغير ذلك يتمنى له رحلة سعيدة.
          </p>
        </section>

        {/* 2. محطة التفكير - قاعدة IF */}
        <section className="bg-purple-950/20 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border border-purple-500/20 shadow-2xl">
          <span className="text-7xl block text-center mb-6">🧠</span>
          <h3 className="text-3xl font-black text-blue-300 mb-6 border-b border-blue-500/30 pb-4 italic text-right">2. خوارزمية القرار (Logic Control)</h3>
          <div className="space-y-6 text-xl md:text-2xl">
             <p className="font-bold text-white mb-4">في البرمجة نستخدم قاعدة <code className="text-yellow-400 bg-yellow-400/10 px-2 rounded">if</code> للقرار:</p>
             <ul className="space-y-6">
                <li className="bg-white/5 p-6 rounded-3xl border-r-8 border-purple-500">
                   <b>الشرط (The Condition):</b> هل الوزن &gt; 23؟
                </li>
                <li className="bg-white/5 p-6 rounded-3xl border-r-8 border-green-500">
                   <b>النتيجة 1:</b> لو تحقق الشرط، نطلق صافرة الإنذار (غرامة).
                </li>
                <li className="bg-white/5 p-6 rounded-3xl border-r-8 border-blue-500">
                   <b>النتيجة 2:</b> لو لم يتحقق، نفتح بوابات السفر (رحلة سعيدة).
                </li>
             </ul>
          </div>
        </section>

        {/* 3. محطة القيادة - الـ Prompt */}
        <section className="bg-black/60 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border-2 border-purple-500/30 shadow-2xl">
          <span className="text-7xl block text-center mb-6">🤖</span>
          <h3 className="text-3xl font-black text-purple-400 mb-6 italic text-center underline">3. اطلب من الـ AI (The Command)</h3>
          <div className="bg-[#1e1b4b] p-8 rounded-3xl border-2 dashed border-purple-500 text-purple-200 text-2xl font-mono text-center leading-relaxed">
            &quot;اكتب لي كود بايثون يستخدم قاعدة if لفحص وزن الحقيبة، إذا كان أكبر من 23 يطبع رسالة تنبيه بوجود غرامة، وإلا يطبع رحلة سعيدة&quot;
          </div>
        </section>

        {/* 4. محطة التنفيذ */}
        <section className="bg-white/10 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border border-white/20 shadow-2xl">
          <span className="text-7xl block text-center mb-6">💻</span>
          <h3 className="text-3xl font-black text-green-400 mb-6 italic text-right">4. تشغيل الميزان الذكي</h3>
          <textarea 
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-48 bg-black/60 text-purple-300 p-8 rounded-3xl border border-white/10 font-mono text-xl mb-6 focus:ring-4 ring-purple-500/30 outline-none shadow-inner"
            style={{ direction: 'ltr' }}
          />
          <button 
            onClick={() => alert("النظام يعمل بنجاح! تم فحص الوزن بدقة ✈️")}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black py-6 rounded-3xl text-3xl shadow-[0_10px_30px_rgba(124,58,237,0.3)] transition-all active:scale-95"
          >
            Run System ➔
          </button>
        </section>

        {/* أزرار التنقل النهائية - تم الربط بصفحة Success */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center py-10 font-black">
          <Link href="/mission2" className="px-12 py-5 bg-white/10 border border-white/20 rounded-full text-2xl hover:bg-white/20 transition-all text-white no-underline">
            🔙 العودة للمهمة 2
          </Link>
          <Link href="/success" className="px-16 py-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-black rounded-full text-3xl shadow-[0_10px_40px_rgba(234,179,8,0.4)] hover:scale-105 transition-all no-underline">
             إنهاء الكورس واستلام الكأس 🏆
          </Link>
        </div>

      </main>

      {/* الختم الرسمي المحفوظ للمهندسة رنا */}
      <footer className="w-full max-w-5xl bg-black/60 backdrop-blur-xl border-t-4 border-purple-500 rounded-t-[60px] p-10 shadow-2xl mt-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-right">
             <div className="bg-purple-500 text-white px-4 py-1 rounded-lg font-black text-sm mb-2 inline-block shadow-lg">النسخة المطورة 2026</div>
            <h2 className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">رنا محمد حسن</h2>
            <p className="text-purple-400 font-bold mt-2 text-xl italic underline">تواصل: 01118936625</p>
          </div>
          <div className="text-right border-r-4 border-purple-500 pr-6">
            <p className="text-zinc-400 font-black text-lg mb-1 uppercase tracking-widest">تحت إشراف:</p>
            <div className="flex flex-col gap-1">
                <p className="text-white font-bold text-2xl">د/ أمل حسن</p>
                <p className="text-white font-bold text-2xl">م/ محمد عادل</p>
            </div>
          </div>
        </div>
        <p className="text-center mt-10 text-zinc-500 font-bold border-t border-white/5 pt-6">
          💎 جميع الحقوق محفوظة لبرنامج تدريب المهندسة رنا 💎
        </p>
      </footer>
    </div>
  );
}