"use client";
import React from 'react';
import Link from 'next/link';

export default function SolutionEngineerHome() {
  return (
    <div className="min-h-screen bg-[#0f172a] bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#4338ca] text-white flex flex-col items-center justify-between p-4" dir="rtl">
      
      {/* الكارت الرئيسي - Glassmorphism داكن لتباين أقوى */}
      <main className="max-w-5xl w-full bg-black/40 backdrop-blur-2xl border border-white/10 rounded-[50px] p-8 md:p-16 shadow-[0_30px_60px_rgba(0,0,0,0.5)] mt-10 mb-10 relative overflow-hidden">
        
        {/* العنوان الرئيسي - سطر واحد وحجم ضخم */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight text-white drop-shadow-2xl">
            مرحباً بك يا بطل.. أنت الآن <span className="text-yellow-400 inline-block whitespace-nowrap">&quot;مهندس الحلول&quot;! 🛠️</span>
          </h1>
        </div>

        {/* المحتوى التعليمي الكامل بدون اختصار */}
        <div className="space-y-10 text-2xl md:text-3xl text-right leading-[1.8] font-medium">
          
          <div className="bg-white/5 p-8 rounded-[30px] border-r-[12px] border-yellow-400 shadow-xl">
            <p className="text-zinc-100">هل كنت تعتقد أن البرمجة هي مجرد كتابة آلاف السطور المعقدة من الأكواد المملة؟ 
            <span className="block font-black text-yellow-300 mt-4 italic text-3xl">انسَ هذا تماماً!</span></p>
          </div>

          <p className="text-white drop-shadow-md px-4">
            في هذا المكان، نحن لا نعلمك كيف تكون <span className="text-pink-400 font-bold border-b-4 border-pink-400">&quot;كاتباً&quot;</span> للكود، بل نعلمك كيف تكون <span className="text-blue-400 font-bold border-b-4 border-blue-400">&quot;عقلاً&quot;</span> يدير التكنولوجيا.
          </p>

          <div className="bg-indigo-900/50 p-10 rounded-[40px] border border-indigo-400/30 shadow-inner">
            <h2 className="text-4xl font-bold mb-6 flex items-center gap-4 text-blue-300">💡 ما هي فكرتنا؟</h2>
            <p className="text-zinc-100 mb-6">
              في عالمنا اليوم، أصبح لدينا مساعدين أذكياء جداً (الذكاء الاصطناعي - AI). هؤلاء المساعدون يعرفون كل لغات البرمجة في العالم، لكنهم يفتقدون شيئاً واحداً تملكه أنت: 
              <span className="block text-4xl font-black text-yellow-400 mt-4 leading-snug drop-shadow-lg">&quot;القدرة على التفكير وحل المشكلات&quot;.</span>
            </p>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              هنا، ستتعلم كيف تستخدم ذكاءك أنت لتفكيك أي مشكلة تقابلك، ثم تعطي الأوامر للذكاء الاصطناعي ليقوم هو بالعمل الشاق (كتابة الكود) بدلاً منك.
            </p>
          </div>

          {/* قسم الأزرار للانتقال للمحتوى - الإضافة الجديدة */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10">
            <Link href="/mission1" className="bg-blue-600 hover:bg-blue-500 p-6 rounded-3xl text-center transition-all hover:scale-105 shadow-lg no-underline group border-b-4 border-blue-800">
               <span className="text-4xl block mb-2">🚀</span>
               <h4 className="text-xl font-black text-white group-hover:text-yellow-300">بدء المهمة 1</h4>
            </Link>
            <Link href="/mission2" className="bg-green-600 hover:bg-green-500 p-6 rounded-3xl text-center transition-all hover:scale-105 shadow-lg no-underline group border-b-4 border-green-800">
               <span className="text-4xl block mb-2">📊</span>
               <h4 className="text-xl font-black text-white group-hover:text-yellow-300">بدء المهمة 2</h4>
            </Link>
            <Link href="/mission3" className="bg-purple-600 hover:bg-purple-500 p-6 rounded-3xl text-center transition-all hover:scale-105 shadow-lg no-underline group border-b-4 border-purple-800">
               <span className="text-4xl block mb-2">⚖️</span>
               <h4 className="text-xl font-black text-white group-hover:text-yellow-300">بدء المهمة 3</h4>
            </Link>
          </div>
        </div>
      </main>

      {/* الختم الرسمي المحفوظ للمهندسة رنا - الستايل الموحد */}
      <footer className="w-full max-w-5xl bg-black/60 backdrop-blur-xl border-t-4 border-yellow-400 rounded-t-[60px] p-10 shadow-2xl mt-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-right">
             <div className="bg-yellow-500 text-black px-4 py-1 rounded-lg font-black text-sm mb-2 inline-block">النسخة المطورة 2026</div>
            <h2 className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">رنا محمد حسن</h2>
            <p className="text-yellow-400 font-bold mt-2 text-xl italic underline">تواصل: 01118936625</p>
          </div>
          <div className="text-right border-r-4 border-yellow-400 pr-6">
            <p className="text-zinc-400 font-black text-lg mb-1 uppercase tracking-widest">تحت إشراف:</p>
            <div className="flex flex-col gap-1 text-white font-bold text-2xl">
                <span>د/ أمل حسن</span>
                <span>م/ محمد عادل</span>
            </div>
          </div>
        </div>
        <div className="text-center mt-10 pt-6 border-t border-white/10 text-zinc-500 font-bold text-lg italic">
          💎 جميع الحقوق محفوظة لبرنامج تدريب المهندسة رنا 💎
        </div>
      </footer>
    </div>
  );
}