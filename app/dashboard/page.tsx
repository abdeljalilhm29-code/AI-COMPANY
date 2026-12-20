import "./overview.css";

import {
  Activity,
  ArrowDownLeft,
  ArrowUpLeft,
  BrainCircuit,
  CheckCheck,
  Clock3,
  ListTodo,
  Plus,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";

const employeePreview = [
  ["01", "محلل السوق", "Market Analyst", "أبحاث السوق", "MA"],
  ["02", "مدير التسويق", "Marketing Manager", "الاستراتيجية", "MM"],
  ["03", "خبير أفكار الإعلانات", "Ad Concept Specialist", "الأفكار الإعلانية", "AD"],
  ["04", "المسوّق", "Marketer", "المحتوى والنصوص", "MK"],
  ["05", "مختص تنفيذ الإعلانات", "Ad Implementation", "الإعداد التقني", "IM"],
  ["06", "المعلن", "Advertiser", "إدارة الحملات", "AV"],
  ["07", "المحاسب", "Accountant", "العمليات المالية", "AC"],
  ["08", "مندوب المبيعات", "Sales Representative", "العملاء والصفقات", "SR"],
  ["09", "خدمة العملاء", "Customer Support", "الدعم والمتابعة", "CS"],
  ["10", "محلل البيانات", "Data Analyst", "التحليل والتحسين", "DA"],
];

const activities = [
  ["brain", "العقل المركزي", "تم إعداد مساحة العمل الأولية للشركة", "الآن"],
  ["market", "محلل السوق", "بانتظار ربط مصادر بيانات السوق", "تجريبي"],
  ["marketing", "مدير التسويق", "بانتظار تعريف أهداف التسويق", "تجريبي"],
];

export default function DashboardPage() {
  return (
    <div className="dash-page">
      <section className="dash-welcome">
        <div>
          <div className="dash-eyebrow"><Sparkles size={14} /> مساحة الإدارة الذكية · AI WORKSPACE</div>
          <h1>مرحباً بك في شركتك الذكية</h1>
          <p>من هنا تتابع فريقك، وتدير المهام، وتنسّق العمل مع العقل المركزي.</p>
        </div>
        <a href="/dashboard/brain" className="dash-primary-action"><BrainCircuit size={17} /> افتح العقل المركزي</a>
      </section>

      <section className="dash-metrics" aria-label="Company overview demo metrics">
        <article className="dash-metric-card">
          <div className="dash-metric-top"><span>الموظفون</span><span className="dash-metric-icon blue"><Users size={18}/></span></div>
          <strong>10</strong><small>موظفون متخصصون في المخطط</small>
          <div className="dash-metric-foot"><span>AI Employees</span><ArrowUpLeft size={14}/></div>
        </article>
        <article className="dash-metric-card">
          <div className="dash-metric-top"><span>المهام النشطة</span><span className="dash-metric-icon purple"><ListTodo size={18}/></span></div>
          <strong>—</strong><small>ستظهر بعد ربط نظام المهام</small>
          <div className="dash-metric-foot"><span>Active Tasks</span><Clock3 size={14}/></div>
        </article>
        <article className="dash-metric-card">
          <div className="dash-metric-top"><span>المهام المكتملة</span><span className="dash-metric-icon green"><CheckCheck size={18}/></span></div>
          <strong>—</strong><small>لا توجد بيانات تنفيذ بعد</small>
          <div className="dash-metric-foot"><span>Completed</span><ArrowUpLeft size={14}/></div>
        </article>
        <article className="dash-metric-card">
          <div className="dash-metric-top"><span>مسارات العمل</span><span className="dash-metric-icon amber"><Workflow size={18}/></span></div>
          <strong>1</strong><small>مسار توضيحي في وثيقة المشروع</small>
          <div className="dash-metric-foot"><span>Workflow plan</span><Activity size={14}/></div>
        </article>
      </section>

      <section className="dash-grid-main">
        <article className="dash-panel">
          <div className="dash-panel-head">
            <div><h2>نشاط الشركة</h2><p>آخر عناصر النشاط في مساحة العمل</p></div>
            <span className="dash-tag">عرض تجريبي</span>
          </div>
          <div className="dash-activity-list">
            {activities.map(([kind, name, detail, time]) => (
              <div className="dash-activity" key={name}>
                <span className={kind === "brain" ? "dash-activity-icon brain" : "dash-activity-icon"}>{kind === "brain" ? <BrainCircuit size={17}/> : <Activity size={17}/>}</span>
                <div className="dash-activity-copy"><strong>{name}</strong><p>{detail}</p></div>
                <time>{time}</time>
              </div>
            ))}
          </div>
          <div className="dash-empty-note">هذه العناصر أمثلة توضيحية وليست سجلات تنفيذ فعلية.</div>
        </article>

        <article className="dash-panel brain-panel">
          <div className="brain-orbit"><div><BrainCircuit size={31}/></div></div>
          <span className="dash-tag">CENTRAL BRAIN</span>
          <h2>العقل المركزي</h2>
          <p>مركز التنسيق الذي سيحلل طلباتك، ويختار الموظفين، ويتابع تنفيذ المهام ويراجع النتائج.</p>
          <a href="/dashboard/brain" className="dash-outline-action">الانتقال إلى العقل المركزي <ArrowDownLeft size={15}/></a>
          <small>التشغيل الفعلي يتطلب ربط مزود الذكاء الاصطناعي وقاعدة البيانات.</small>
        </article>
      </section>

      <section className="dash-panel employee-panel">
        <div className="dash-panel-head">
          <div><h2>فريق الذكاء الاصطناعي</h2><p>عشرة اختصاصات ضمن مساحة عمل واحدة</p></div>
          <a href="/dashboard/employees" className="dash-text-link">عرض جميع الموظفين <ArrowDownLeft size={14}/></a>
        </div>
        <div className="dash-employee-grid">
          {employeePreview.map(([number, name, english, specialty, initials], index) => (
            <article className="dash-employee-card" key={number}>
              <div className={`dash-employee-avatar avatar-tone-${index % 5}`}><span>{initials}</span><i>{number}</i></div>
              <h3>{name}</h3>
              <p className="employee-en">{english}</p>
              <p className="employee-specialty">{specialty}</p>
              <span className="employee-status"><i/> ضمن الفريق المخطط</span>
            </article>
          ))}
        </div>
      </section>

      <section className="dash-bottom-grid">
        <article className="dash-panel">
          <div className="dash-panel-head"><div><h2>المهام الأخيرة</h2><p>ستظهر المهام الحقيقية بعد تفعيل النظام</p></div><ListTodo size={18}/></div>
          <div className="dash-placeholder"><Clock3 size={20}/><strong>لا توجد مهام مسجلة بعد</strong><span>يمكن إنشاء المهام بعد تشغيل العقل المركزي.</span></div>
        </article>
        <article className="dash-panel">
          <div className="dash-panel-head"><div><h2>اختصارات سريعة</h2><p>الوصول إلى أهم أقسام الإدارة</p></div><Plus size={18}/></div>
          <div className="dash-quick-links">
            <a href="/dashboard/brain"><BrainCircuit size={17}/> محادثة العقل المركزي</a>
            <a href="/dashboard/employees"><Users size={17}/> استعراض الموظفين</a>
            <a href="/dashboard/workflows"><Workflow size={17}/> متابعة سير العمل</a>
          </div>
        </article>
      </section>
    </div>
  );
}
