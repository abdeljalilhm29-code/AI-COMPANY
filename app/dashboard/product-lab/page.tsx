"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, ArrowLeft, BarChart3, BrainCircuit, Camera, CheckCircle2, CircleDollarSign, ImagePlus, LoaderCircle, Search, ShieldCheck, Sparkles, Users } from "lucide-react";
import "./product-lab.css";

const stages = [
  ["01", "التعرّف على المنتج", "استخراج الاسم والفئة والخصائص من الصورة"],
  ["02", "دراسة السوق", "الأسعار والمنافسون والطلب والعملاء"],
  ["03", "دراسة الربحية", "التكاليف والهامش ونقطة التعادل"],
  ["04", "خطة إطلاق المشروع", "التسويق والمبيعات والدعم والقياس"],
];

export default function ProductLabPage() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [productName, setProductName] = useState("");
  const [purchaseCost, setPurchaseCost] = useState("");
  const [shippingCost, setShippingCost] = useState("");
  const [targetMarket, setTargetMarket] = useState("الجزائر");
  const [currency, setCurrency] = useState("DZD");

  useEffect(() => {
    if (!image) { setPreview(""); return; }
    const url = URL.createObjectURL(image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  return (
    <div className="product-lab-page" dir="rtl">
      <section className="pl-hero">
        <div className="pl-hero-copy">
          <div className="pl-eyebrow"><Sparkles size={14}/> PRODUCT INTELLIGENCE · مختبر المنتجات</div>
          <h1>من صورة المنتج إلى مشروع تجاري</h1>
          <p>ارفع صورة منتجك، ودع فريق AI-COMPANY ينسّق دراسة السوق والعميل والمنافسة والتكاليف والربحية وخطة الإطلاق في تقرير واحد.</p>
          <div className="pl-hero-points"><span><Users size={15}/> فريق من 10 موظفين</span><span><ShieldCheck size={15}/> قرار مبني على الأدلة</span></div>
        </div>
        <div className="pl-hero-symbol"><BrainCircuit size={43}/><span>ONE TEAM · ONE PLAN</span></div>
      </section>

      <div className="pl-preview-alert"><AlertTriangle size={18}/><div><strong>واجهة جاهزة للتجهيز — التحليل المباشر غير مفعّل بعد</strong><p>رفع الصورة ومعاينة البيانات يعملان داخل الواجهة. لن ندّعي وجود أسعار أو نتائج سوق حقيقية قبل ربط مصادر البحث ومحرك الذكاء الاصطناعي.</p></div></div>

      <div className="pl-content-grid">
        <section className="pl-panel pl-input-panel">
          <div className="pl-section-heading"><div><span className="pl-step">01 / INPUT</span><h2>أخبرنا عن المنتج</h2><p>الصورة أساسية، وبقية البيانات اختيارية لتحسين دقة الحساب.</p></div><ImagePlus size={22}/></div>

          <label className="pl-upload" htmlFor="product-image">
            {preview ? <img src={preview} alt="معاينة صورة المنتج المرفوعة"/> : <div className="pl-upload-empty"><span><Camera size={25}/></span><strong>اضغط لإضافة صورة المنتج</strong><small>JPG أو PNG أو WEBP · من هاتفك أو حاسوبك</small></div>}
            <input id="product-image" type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => setImage(event.target.files?.[0] ?? null)}/>
            {preview ? <span className="pl-change-photo">تغيير الصورة</span> : null}
          </label>
          {image ? <div className="pl-file-meta"><CheckCircle2 size={15}/><span>{image.name}</span><button type="button" onClick={() => setImage(null)}>إزالة</button></div> : null}

          <div className="pl-form-fields">
            <label>اسم المنتج (إن كنت تعرفه)<input value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="مثال: جهاز تنظيف البشرة"/></label>
            <div className="pl-fields-two">
              <label>تكلفة الشراء<input inputMode="decimal" value={purchaseCost} onChange={(e) => setPurchaseCost(e.target.value)} placeholder="مثال: 1200"/></label>
              <label>عملة الحساب<select value={currency} onChange={(e) => setCurrency(e.target.value)}><option value="DZD">الدينار الجزائري DZD</option><option value="USD">الدولار USD</option><option value="EUR">اليورو EUR</option></select></label>
            </div>
            <div className="pl-fields-two">
              <label>الشحن والتجهيز<input inputMode="decimal" value={shippingCost} onChange={(e) => setShippingCost(e.target.value)} placeholder="إن كانت معروفة"/></label>
              <label>السوق المستهدف<input value={targetMarket} onChange={(e) => setTargetMarket(e.target.value)} placeholder="الجزائر"/></label>
            </div>
          </div>
          <button className="pl-analyze-button" type="button" disabled><LoaderCircle size={17}/> محرك التحليل لم يُربط بعد</button>
          <p className="pl-privacy-note"><ShieldCheck size={14}/> لا يتم إرسال الصورة إلى أي مزود خارجي في هذه النسخة.</p>
        </section>

        <section className="pl-panel pl-process-panel">
          <div className="pl-section-heading"><div><span className="pl-step">02 / COMPANY WORKFLOW</span><h2>كيف تعمل الشركة على منتجك؟</h2><p>العقل المركزي يوزع المهام ويربط نتائج الموظفين.</p></div><BarChart3 size={22}/></div>
          <div className="pl-stages">
            {stages.map(([number, title, description], index) => <div className="pl-stage" key={number}><span className="pl-stage-number">{number}</span><div><strong>{title}</strong><p>{description}</p></div>{index < stages.length - 1 ? <span className="pl-stage-link"/> : null}</div>)}
          </div>
          <div className="pl-team-box"><div className="pl-team-icon"><Users size={20}/></div><div><strong>الموظفون العشرة يعملون كفريق واحد</strong><p>كل نتيجة تُمرّر إلى الموظف التالي، مع حفظ مصدرها وحالة المهمة ومراجعتها قبل التقرير النهائي.</p></div></div>
          <div className="pl-report-preview">
            <div className="pl-report-title"><CircleDollarSign size={18}/><strong>التقرير النهائي الذي ستحصل عليه</strong></div>
            <div className="pl-report-items"><span>أسعار السوق والمنافسون</span><span>العملاء والطلب المتوقع</span><span>تكلفة الوحدة وسعر البيع</span><span>هامش الربح ونقطة التعادل</span><span>سيناريو متحفظ ومتوسط ومتفائل</span><span>المخاطر وخطة اختبار المنتج</span></div>
            <div className="pl-decision"><span className="pl-decision-dot"/> قرار واضح: واعد / غير واعد / أدلة غير كافية</div>
          </div>
        </section>
      </div>

      <section className="pl-principles">
        <div><ShieldCheck size={19}/><strong>لا أرباح وهمية</strong><p>كل رقم يوضح هل هو سعر مرصود أم تقدير أم افتراض.</p></div>
        <div><Search size={19}/><strong>مصادر قابلة للمراجعة</strong><p>روابط وتواريخ وملاحظات حول جودة بيانات السوق.</p></div>
        <div><CheckCircle2 size={19}/><strong>القرار لك</strong><p>الشركة توصي وتشرح، وأنت توافق على إطلاق المنتج.</p></div>
      </section>
    </div>
  );
}
