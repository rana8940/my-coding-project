"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function SuccessPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-6 overflow-hidden relative" dir="rtl">
      
      {/* تأثيرات خلفية احتفالية */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/20 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600/20 blur-[120px] animate-pulse"></div>
      </div>

      <main className="max-w-4xl w-full text-center z-10 space-y-10">
        
        {/* أيقونة الإنجاز */}
        <div className="relative inline-block">
            <span className="text-9xl block animate-bounce">🏆</span>
            <div className="absolute -top-4 -right-4 bg-yellow-400 text-black text-xs font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-xl">Level Up</div>
        </div>

        {/* رسالة التهنئة الضخمة */}
        <header className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400 animate-gradient-x drop-shadow-2xl">
            ألف مبروك يا بطل!
          </h1>
          <p className="text-2xl md:text-3xl text-blue-200 font-bold italic">
            لقد أتممت رحلة المهندسة رنا البرمجية بنجاح باهر! 🚀
          </p>
        </header>

        {/* ماذا تعلمت؟ - لوحة الإنجازات */}
        <section className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[50px] p-8 md:p-12 shadow-2xl">
          <h3 className="text-3xl font-black text-green-400 mb-8 underline decoration-green-500/30">ماذا حققت اليوم؟</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-black/40 p-6 rounded-3xl border border-white/5 hover:border-blue-500 transition-colors">
              <span className="text-4xl block mb-2">💬</span>
              <p className="font-bold">أتقنت فن الطباعة والترحيب</p>
            </div>
            <div className="bg-black/40 p-6 rounded-3xl border border-white/5 hover:border-yellow-500 transition-colors">
              <span className="text-4xl block mb-2">📊</span>
              <p className="font-bold">سيطرت على المتغيرات والحسابات</p>
            </div>
            <div className="bg-black/40 p-6 rounded-3xl border border-white/5 hover:border-purple-500 transition-colors">
              <span className="text-4xl block mb-2">⚖️</span>
              <p className="font-bold">بنيت أول عقل ذكي يتخذ القرار</p>
            </div>
          </div>
        </section>

        {/* رسالة تشجيعية دافئة */}
        <div className="bg-gradient-to-r from-blue-900/40 to-purple-900/40 p-10 rounded-[50px] border-x-4 border-blue-500 shadow-xl">
           <p className="text-2xl md:text-3xl leading-relaxed font-medium italic text-zinc-200">
             &quot;تذكر دائماً أن كل مبرمج عظيم في العالم بدأ بـ <span className="text-yellow-400 font-bold italic">Hello World</span> مثلك تماماً. الأساسيات هي قوتك، والاستمرار هو سر نجاحك. لا تتوقف عن التعلم، فالمستقبل ينتظر بصمتك!&quot;
           </p>
        </div>

        {/* أزرار العودة والاحتفال */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center py-6">
          <Link href="/" className="px-16 py-6 bg-white text-black rounded-full text-3xl font-black shadow-[0_10px_40px_rgba(255,255,255,0.2)] hover:scale-105 transition-all no-underline">
             العودة للرئيسية 🏠
          </Link>
        </div>

      </main>

      {/* الختم الأسطوري (The Signature Footer) */}
      <footer className="w-full max-w-5xl bg-black/60 backdrop-blur-xl border-t-4 border-blue-500 rounded-t-[60px] p-10 shadow-2xl mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-right">
             <div className="bg-blue-600 text-white px-4 py-1 rounded-lg font-black text-sm mb-2 inline-block">النسخة المطورة 2026</div>
            <h2 className="text-4xl md:text-5xl font-black text-white">رنا محمد حسن</h2>
            <p className="text-blue-400 font-bold mt-2 text-xl italic underline">تواصل: 01118936625</p>
          </div>
          
          <div className="text-right border-r-4 border-blue-500 pr-6">
            <p className="text-zinc-400 font-black text-lg mb-1 uppercase tracking-widest">تحت إشراف:</p>
            <div className="flex flex-col gap-1">
                <p className="text-white font-bold text-2xl">د/ أمل حسن</p>
                <p className="text-white font-bold text-2xl">م/ محمد عادل</p>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-10 pt-6 border-t border-white/10 text-zinc-400 font-bold text-lg">
          💎 جميع الحقوق محفوظة لبرنامج تدريب المهندسة رنا 💎
        </div>
      </footer>
    </div>
  );
}