"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Mission2() {
  const [code, setCode] = useState(`# كود حساب فاتورة البيتزا
pizza_price = 150
tax = 20
total = pizza_price + tax
print("Total Bill is:")
print(total)`);

  return (
    // توحيد الخلفية مع الصفحة الرئيسية (Midnight Purple & Black)
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e1b4b] text-white flex flex-col items-center justify-between p-4" dir="rtl">
      
      {/* سطر 14: هيدر المهمة - ستايل زجاجي موحد */}
      <header className="max-w-5xl w-full text-center py-12 bg-black/40 backdrop-blur-2xl border border-white/10 rounded-[50px] shadow-2xl mt-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full"></div>
        <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-lg">
          🍕 المهمة 2: <span className="text-yellow-400">محاسب البيتزا الذكي</span>
        </h1>
        <p className="text-xl md:text-2xl mt-4 text-zinc-300 font-bold px-4">
          اليوم سنتعلم كيف نجعل الكمبيوتر يقوم بالعمليات الحسابية بدلاً منا!
        </p>
      </header>

      <main className="max-w-5xl w-full my-10 space-y-12">
        
        {/* 1. الموقف الإبداعي */}
        <section className="bg-black/40 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border border-white/10 shadow-2xl">
          <span className="text-7xl block text-center mb-6">👨‍🍳</span>
          <h3 className="text-3xl font-black text-yellow-400 mb-6 border-b border-yellow-400/30 pb-4 italic text-right">1. الموقف (The Situation)</h3>
          <p className="text-2xl md:text-3xl leading-relaxed text-zinc-100">
            السيد <span className="text-yellow-400 font-bold underline">ماريو</span> يملك مطعماً للبيتزا الإيطالية، ويواجه مشكلة في حساب الفواتير بسرعة. طلب منك تصميم برنامج يأخذ <span className="text-blue-400 font-bold underline">سعر البيتزا</span>، ويضيف عليه <span className="text-red-400 font-bold underline">الضريبة</span>، ثم يطبع للزبون الإجمالي النهائي.
          </p>
        </section>

        {/* 2. خوارزمية الحل */}
        <section className="bg-white/5 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border border-white/10 shadow-2xl">
          <span className="text-7xl block text-center mb-6">🧮</span>
          <h3 className="text-3xl font-black text-purple-400 mb-6 border-b border-purple-500/30 pb-4 italic text-right">2. خوارزمية الحل (The Algorithm)</h3>
          <div className="space-y-6 text-xl md:text-2xl">
             <ul className="space-y-6">
                <li className="bg-black/40 p-6 rounded-3xl border-r-8 border-blue-500 shadow-lg">
                    <b>المتغير الأول:</b> <code className="text-blue-400">pizza_price</code> لتخزين السعر.
                </li>
                <li className="bg-black/40 p-6 rounded-3xl border-r-8 border-red-500 shadow-lg">
                    <b>المتغير الثاني:</b> <code className="text-red-400">tax</code> لتخزين الضريبة.
                </li>
                <li className="bg-black/40 p-6 rounded-3xl border-r-8 border-yellow-500 shadow-lg">
                    <b>المعادلة:</b> نجمع المتغيرين في متغير ثالث يسمى <code className="text-yellow-400">total</code>.
                </li>
             </ul>
          </div>
        </section>

        {/* سطر 80: محطة القيادة - الـ Prompt */}
        <section className="bg-black/60 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border-2 border-yellow-500/30 shadow-2xl relative">
          <div className="absolute -top-6 -left-6 bg-yellow-500 text-black font-black px-6 py-2 rounded-full transform -rotate-12 shadow-xl text-xl">PROMPT</div>
          <h3 className="text-3xl font-black text-yellow-400 mb-6 italic text-center underline">3. اطلب من الـ AI (The Prompt)</h3>
          <div className="bg-black/80 p-8 rounded-3xl border-2 dashed border-yellow-500/50 text-zinc-100 text-2xl font-mono text-center leading-relaxed shadow-inner">
            &quot;اكتب لي كود بايثون يقوم بتعريف متغير لسعر البيتزا بقيمة 150 ومتغير للضريبة بقيمة 20، ثم يجمعهم ويطبع كلمة Total Bill متبوعة بالناتج&quot;
          </div>
        </section>

        {/* 4. محطة التنفيذ */}
        <section className="bg-black/40 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border border-white/10 shadow-2xl">
          <span className="text-7xl block text-center mb-6">⚡</span>
          <h3 className="text-3xl font-black text-white mb-6 italic text-right">4. تشغيل المحرك الحسابي</h3>
          <textarea 
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-48 bg-black/80 text-yellow-400 p-8 rounded-3xl border border-white/10 font-mono text-xl mb-6 focus:ring-4 ring-yellow-500/30 outline-none shadow-inner"
            style={{ direction: 'ltr' }}
          />
          <button 
            onClick={() => alert("فاتورة ماريو جاهزة! الحساب صحيح تماماً 🍕")}
            className="w-full bg-gradient-to-r from-yellow-600 to-yellow-400 hover:from-yellow-500 hover:to-yellow-300 text-black font-black py-6 rounded-3xl text-3xl shadow-[0_10px_40px_rgba(234,179,8,0.3)] transition-all active:scale-95"
          >
            استخراج الفاتورة (Run) ➔
          </button>
        </section>

        {/* أزرار التنقل */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center py-10 font-black">
          <Link href="/" className="px-12 py-5 bg-white/5 border border-white/10 rounded-full text-2xl hover:bg-white/10 transition-all text-white no-underline shadow-xl">
            🏠 الصفحة الرئيسية
          </Link>
          <Link href="/mission3" className="px-16 py-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full text-3xl shadow-[0_10px_40px_rgba(124,58,237,0.4)] hover:scale-105 transition-all no-underline">
            المهمة الثالثة ⚖️ ➔
          </Link>
        </div>

      </main>

      {/* سطر 100: الفوتر الثابت والموحد مع الصفحة الرئيسية */}
      <footer className="w-full max-w-5xl bg-black/60 backdrop-blur-xl border-t-4 border-yellow-400 rounded-t-[60px] p-10 shadow-2xl mt-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-right">
             <div className="bg-yellow-500 text-black px-4 py-1 rounded-lg font-black text-sm mb-2 inline-block">النسخة المطورة 2026</div>
            <h2 className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">رنا محمد حسن</h2>
            <p className="text-yellow-400 font-bold mt-2 text-xl italic underline">تواصل: 01118936625</p>
          </div>
          <div className="text-right border-r-4 border-yellow-400 pr-6">
            <p className="text-zinc-400 font-black text-lg mb-1 uppercase tracking-widest text-right">تحت إشراف:</p>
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