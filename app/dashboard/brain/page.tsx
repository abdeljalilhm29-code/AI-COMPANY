import "./brain.css";
import { Activity, ArrowDown, ArrowLeft, BrainCircuit, CheckCircle2, CircleDot, Clock3, Database, GitBranch, LockKeyhole, MessageSquareText, Network, RefreshCw, ShieldCheck, Sparkles, Users, Workflow } from "lucide-react";

const stages = [
  { n:"01", title:"استقبال الطلب", owner:"العقل المركزي", detail:"فهم الهدف وتحديد المعلومات الناقصة", icon:MessageSquareText, tone:"blue" },
  { n:"02", title:"دراسة السوق والبيانات", owner:"محلل السوق + محلل البيانات", detail:"جمع الأدلة والأسعار وفحص جودة المصادر", icon:Activity, tone:"cyan" },
  { n:"03", title:"الاستراتيجية والإبداع", owner:"مدير التسويق + خبير الإعلانات", detail:"تحديد العميل والتموضع وزوايا الإعلان", icon:Sparkles, tone:"purple" },
  { n:"04", title:"المحتوى والتنفيذ", owner:"المسوّق + مختص تنفيذ الإعلانات", detail:"إعداد النصوص وخطة الحملة ومتطلبات القياس", icon:Workflow, tone:"amber" },
  { n:"05", title:"المبيعات والدعم", owner:"مندوب المبيعات + خدمة العملاء", detail:"تجهيز مسار البيع والأسئلة والاعتراضات", icon:Users, tone:"green" },
  { n:"06", title:"المالية والمراجعة", owner:"المحاسب + العقل المركزي", detail:"حساب السيناريوهات ومراجعة التناقضات", icon:ShieldCheck, tone:"rose" },
];

const rules = [
  ["تسليم موثق", "كل مهمة لها مدخلات ومخرجات وموظف مسؤول."],
  ["اعتماد التبعيات", "لا تبدأ المهمة التابعة قبل اكتمال مدخلاتها."],
  ["مراجعة وتصحيح", "العقل المركزي يطلب التصحيح عند نقص الأدلة أو تعارض النتائج."],
  ["سجل دائم", "تُحفظ القرارات والنتائج في ذاكرة الشركة بعد ربط قاعدة البيانات."],
];

export default function BrainPage() {
  return (
    <div className="brain-page" dir="rtl">
      <section className="brain-hero">
        <div className="brain-hero-main">
          <div className="brain-eyebrow"><Sparkles size={14}/> CENTRAL INTELLIGENCE · مركز القيادة</div>
          <h1>العقل المركزي للشركة</h1>
          <p>مركز تنسيق موحّد يستقبل أهدافك، يقسمها إلى مهام، يوزعها على الموظفين، يراجع المخرجات ويجمعها في قرار واحد.</p>
          <div className="brain-hero-tags"><span><Users size={14}/> 10 اختصاصات</span><span><Network size={14}/> سير عمل مترابط</span><span><Database size={14}/> ذاكرة دائمة قيد الربط</span></div>
        </div>
        <div className="brain-core-visual"><div className="brain-core-ring"><BrainCircuit size={40}/></div><strong>AI EXECUTIVE</strong><small>COORDINATION HUB</small></div>
      </section>

      <div className="brain-notice"><LockKeyhole size={18}/><div><strong>حالة التنفيذ: تصميم التنسيق جاهز — التشغيل الذكي غير مفعّل بعد</strong><p>هذه الصفحة توضح آلية العمل المستهدفة. توزيع المهام تلقائياً وحفظ الذاكرة يحتاجان إلى مصادقة وقاعدة بيانات ومزود ذكاء اصطناعي متصل ومختبر.</p></div></div>

      <section className="brain-command-panel">
        <div className="brain-panel-heading"><div><span className="brain-kicker">COMMAND CENTER</span><h2>أعطِ الشركة هدفاً</h2><p>مثال: أريد دراسة هذا المنتج ومعرفة هل يستحق إطلاقه في الجزائر.</p></div><MessageSquareText size={22}/></div>
        <div className="brain-command-input"><span>اكتب هدف شركتك أو المهمة التي تريد تنفيذها...</span><button type="button" disabled><Sparkles size={16}/> إرسال إلى العقل المركزي</button></div>
        <div className="brain-command-foot"><span><LockKeyhole size={13}/> الإرسال معطّل حتى ربط محرك الذكاء الاصطناعي</span><span>AR / EN</span></div>
      </section>

      <section className="brain-section">
        <div className="brain-section-title"><div><span className="brain-kicker">ORCHESTRATION MAP</span><h2>كيف يتعاون الموظفون؟</h2><p>سير عمل مترابط مع تبعيات وتسليمات ومراجعة مركزية.</p></div><span className="brain-status-tag"><CircleDot size={12}/> مخطط التنسيق</span></div>
        <div className="brain-flow">
          {stages.map((stage,index) => { const Icon=stage.icon; return <article className="brain-flow-card" key={stage.n}><div className="brain-flow-top"><span className="brain-flow-number">{stage.n}</span><span className={`brain-flow-icon ${stage.tone}`}><Icon size={19}/></span></div><h3>{stage.title}</h3><p>{stage.detail}</p><div className="brain-flow-owner"><Users size={13}/>{stage.owner}</div>{index<stages.length-1?<div className="brain-flow-arrow"><ArrowDown size={15}/></div>:null}</article>; })}
        </div>
      </section>

      <section className="brain-lower-grid">
        <article className="brain-panel">
          <div className="brain-panel-heading"><div><span className="brain-kicker">COORDINATION RULES</span><h2>قواعد العمل الجماعي</h2></div><GitBranch size={20}/></div>
          <div className="brain-rules">{rules.map(([title,detail],i)=><div className="brain-rule" key={title}><span>{String(i+1).padStart(2,"0")}</span><div><strong>{title}</strong><p>{detail}</p></div></div>)}</div>
        </article>
        <article className="brain-panel">
          <div className="brain-panel-heading"><div><span className="brain-kicker">EXECUTION MONITOR</span><h2>مراقبة التنفيذ</h2></div><Activity size={20}/></div>
          <div className="brain-monitor-empty"><div><Clock3 size={24}/></div><strong>لا توجد عمليات تنفيذ فعلية بعد</strong><p>ستظهر هنا المهام الجارية والمتوقفة والمكتملة، مع أسباب التعطيل ووقت التنفيذ.</p></div>
          <div className="brain-monitor-foot"><RefreshCw size={14}/> التحديث التلقائي يتطلب ربط قاعدة البيانات</div>
        </article>
      </section>

      <section className="brain-guardrail"><CheckCircle2 size={18}/><div><strong>مبدأ لا يتغير: لا موظف يعمل بمعزل عن الفريق.</strong><p>كل موظف يشارك السياق والنتائج ذات الصلة عبر سجلات الشركة، ويُمنع تجاوز مهمة فاشلة أو معلّقة بصمت. لا تُنفّذ إعلانات أو رسائل أو مصاريف خارجية دون موافقتك.</p></div><ArrowLeft size={17}/></section>
    </div>
  );
}
