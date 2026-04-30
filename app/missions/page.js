"use client";
import Link from 'next/link';

export default function MissionsMenu() {
  return (
    <div style={{ direction: "rtl", backgroundColor: "#f1f5f9", minHeight: "100vh", padding: "40px 20px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        
        <header style={{ textAlign: "center", marginBottom: "50px" }}>
          <h1 style={{ color: "#1e40af", fontSize: "36px" }}>🎯 قائمة المهمات البرمجية</h1>
          <p style={{ color: "#64748b", fontSize: "18px" }}>اختر المهمة التي تريد التغلب عليها اليوم</p>
        </header>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "25px" }}>
          
          {/* كرت المهمة 1 */}
          <div style={cardStyle}>
            <div style={{ fontSize: "40px" }}>🚀</div>
            <h2 style={{ color: "#1e40af" }}>المهمة الأولى</h2>
            <p style={{ color: "#475569" }}>مهمة كابتن سليم: تعلم الاستقبال والحفظ والرد.</p>
            <Link href="/mission1" style={{ ...btnStyle, backgroundColor: "#1e40af" }}>دخول المهمة</Link>
          </div>

          {/* كرت المهمة 2 */}
          <div style={cardStyle}>
            <div style={{ fontSize: "40px" }}>🍕</div>
            <h2 style={{ color: "#059669" }}>المهمة الثانية</h2>
            <p style={{ color: "#475569" }}>مهمة محاسب البيتزا: العمليات الحسابية مع ماريو.</p>
            <Link href="/mission2" style={{ ...btnStyle, backgroundColor: "#059669" }}>دخول المهمة</Link>
          </div>

          {/* كرت المهمة 3 */}
          <div style={cardStyle}>
            <div style={{ fontSize: "40px" }}>⚖️</div>
            <h2 style={{ color: "#7c3aed" }}>المهمة الثالثة</h2>
            <p style={{ color: "#475569" }}>ميزان المطار: اتخاذ القرار باستخدام قاعدة If.</p>
            <Link href="/mission3" style={{ ...btnStyle, backgroundColor: "#7c3aed" }}>دخول المهمة</Link>
          </div>

        </div>

        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <Link href="/" style={{ color: "#1e40af", textDecoration: "none", fontWeight: "bold" }}>🔙 العودة للمقدمة</Link>
        </div>

      </div>
    </div>
  );
}

const cardStyle = {
  backgroundColor: "white",
  padding: "30px",
  borderRadius: "20px",
  textAlign: "center",
  boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
};

const btnStyle = {
  display: "block",
  marginTop: "20px",
  padding: "12px",
  color: "white",
  borderRadius: "10px",
  textDecoration: "none",
  fontWeight: "bold"
};