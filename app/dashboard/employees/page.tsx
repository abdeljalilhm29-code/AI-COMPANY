import "./employees.css";
import { ArrowUpRight, BrainCircuit, Search, ShieldCheck, Sparkles } from "lucide-react";

const team = [
  { id:"01", name:"محلل السوق", en:"Market Analyst", specialty:"أبحاث السوق والمنافسين والفرص", focus:"Research", color:"tone-blue" },
  { id:"02", name:"مدير التسويق", en:"Marketing Manager", specialty:"الاستراتيجية والأهداف التسويقية", focus:"Strategy", color:"tone-violet" },
  { id:"03", name:"خبير أفكار الإعلانات", en:"Ad Concept Specialist", specialty:"ابتكار الأفكار والزوايا الإعلانية", focus:"Creative", color:"tone-amber" },
  { id:"04", name:"المسوّق", en:"Marketer", specialty:"كتابة المحتوى والنصوص التسويقية", focus:"Content", color:"tone-green" },
  { id:"05", name:"مختص تنفيذ الإعلانات", en:"Ad Implementation", specialty:"إعداد الحملات ومتطلبات التتبع", focus:"Technical", color:"tone-cyan" },
  { id:"06", name:"المعلن", en:"Advertiser", specialty:"متابعة الحملات وتحسين الأداء", focus:"Campaigns", color:"tone-rose" },
  { id:"07", name:"المحاسب", en:"Accountant", specialty:"السجلات والتقارير المالية", focus:"Finance", color:"tone-slate" },
  { id:"08", name:"مندوب المبيعات", en:"Sales Representative", specialty:"العملاء والفرص والصفقات", focus:"Sales", color:"tone-orange" },
  { id:"09", name:"خدمة العملاء", en:"Customer Support", specialty:"الاستفسارات والدعم والمتابعة", focus:"Support", color:"tone-indigo" },
  { id:"10", name:"محلل البيانات", en:"Data Analyst", specialty:"المؤشرات والتحليل والتحسين", focus:"Analytics", color:"tone-teal" },
];

export default function EmployeesPage() {
  return (
    <div className="dash-page">
      <section className="dash-welcome">
        <div>
          <div className="dash-eyebrow"><Sparkles size={14}/> AI EMPLOYEE DIRECTORY</div>
          <h1>فريق الذكاء الاصطناعي</h1>
          <p>عشرة موظفين متخصصين، لكل منهم دور واضح ومخرجات ومسؤوليات محددة.</p>
        </div>
        <span className="dash-tag">10 موظفين في المخطط</span>
      </section>
      <section className="employee-directory-toolbar">
        <div><strong>جميع الموظفين</strong><span> / AI Team</span></div>
        <div className="employee-search"><Search size={15}/><span>البحث والتصفية ستتوفر عند ربط بيانات الفريق</span></div>
      </section>
      <section className="employee-directory-grid">
        {team.map((person) => (
          <article className="employee-directory-card" key={person.id}>
            <div className="employee-card-top">
              <span className={`employee-portrait ${person.color}`}><BrainCircuit size={27}/></span>
              <span className="employee-number">EMPLOYEE {person.id}</span>
            </div>
            <div className="employee-title-block"><h2>{person.name}</h2><p>{person.en}</p></div>
            <p className="employee-description">{person.specialty}</p>
            <div className="employee-card-bottom"><span className="employee-focus">{person.focus}</span><span className="employee-planned"><i/> مُخطط</span></div>
            <div className="employee-card-actions"><button type="button" disabled title="سيتم تفعيل الملف بعد بناء نظام الموظفين">الملف الوظيفي <ArrowUpRight size={14}/></button></div>
          </article>
        ))}
      </section>
      <div className="employee-notice"><ShieldCheck size={17}/><span>هذه ملفات تعريف أولية. الموظفون غير متصلين بمحركات ذكاء اصطناعي بعد، ولن تظهر حالة تشغيل فعلية قبل ربطها واختبارها.</span></div>
    </div>
  );
}
