const employees = [
  ["01", "محلل السوق", "Market Analyst", "أبحاث السوق والمنافسين"],
  ["02", "مدير التسويق", "Marketing Manager", "الاستراتيجية والنمو"],
  ["03", "خبير أفكار الإعلانات", "Ad Concept Specialist", "الأفكار والزوايا الإعلانية"],
  ["04", "المسوّق", "Marketer", "المحتوى والنصوص"],
  ["05", "مختص تنفيذ الإعلانات", "Ad Implementation", "الإعدادات والتتبع"],
  ["06", "المعلن", "Advertiser", "إدارة الحملات وقياسها"],
  ["07", "المحاسب", "Accountant", "السجلات والتقارير المالية"],
  ["08", "مندوب المبيعات", "Sales Representative", "العملاء والصفقات"],
  ["09", "خدمة العملاء", "Customer Support", "الدعم والمتابعة"],
  ["10", "محلل البيانات", "Data Analyst", "المؤشرات والتحسين"],
];

const features = [
  ["◈", "عقل مركزي واحد", "يفهم أهداف شركتك، يراجع سياقها، ويوزع العمل على الموظفين المناسبين."],
  ["▦", "فريق متخصص", "عشرة موظفين رقميين لكل منهم تخصص ومهام ومخرجات واضحة."],
  ["⌘", "سير عمل مترابط", "حوّل الأعمال المتكررة إلى مراحل مترابطة مع مراجعة واعتماد."],
  ["▤", "ذاكرة دائمة", "احتفظ بملفات الشركة وقراراتها ونتائج العمل في مساحة منظمة."],
  ["◷", "متابعة وقياس", "راقب تقدم المهام والنتائج ومؤشرات الأداء من لوحة واحدة."],
  ["◎", "تحكم وموافقات", "احتفظ بالقرار النهائي بيد صاحب الشركة قبل أي إجراء خارجي حساس."],
];

export default function HomePage() {
  return (
    <main>
      <header className="container topbar">
        <a className="brand" href="#" aria-label="AI-COMPANY home">
          <span className="brand-mark">✦</span>
          <span>AI-COMPANY</span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#features">المميزات</a>
          <a href="#employees">الموظفون</a>
          <a href="#how">كيف تعمل</a>
        </nav>
        <div className="nav-auth">
          <a href="/login" className="nav-login">تسجيل الدخول</a>
          <a href="/signup" className="nav-signup">ابدأ الآن</a>
        </div>
        <button className="lang" type="button" aria-label="Language switcher preview">العربية / EN</button>
      </header>

      <section className="container hero">
        <div>
          <span className="eyebrow">✦ منصة إدارة أعمال مدعومة بالذكاء الاصطناعي</span>
          <h1>شركتك تعمل بذكاء.<br /><span className="gradient-text">وفريقك يبدأ من هنا.</span></h1>
          <p className="lead">
            عقل مركزي ينسّق عشرة موظفين متخصصين لمساعدتك في تحليل السوق،
            والتسويق، والمبيعات، وخدمة العملاء، والعمليات — ضمن مساحة عمل واحدة.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href="#how">اكتشف طريقة العمل ←</a>
            <a className="btn btn-secondary" href="#employees">تعرّف على الفريق</a>
          </div>
        </div>

        <div className="preview" aria-label="Illustrative dashboard preview">
          <div className="preview-head">
            <strong>نظرة على مساحة العمل</strong>
            <span><i className="status-dot" />معاينة توضيحية</span>
          </div>
          <div className="preview-grid">
            <div className="metric"><span>موظفو الذكاء الاصطناعي</span><strong>10</strong></div>
            <div className="metric"><span>العقل المركزي</span><strong>01</strong></div>
            <div className="metric"><span>أقسام العمل</span><strong>06</strong></div>
            <div className="metric"><span>مساحة موحدة</span><strong>24/7</strong></div>
          </div>
          <div className="preview-task">
            <div className="task-line"><span>العقل المركزي</span><span className="pill">تنسيق العمل</span></div>
            <div className="task-line"><span>محلل السوق — دراسة المنافسين</span><span>01</span></div>
            <div className="task-line"><span>مدير التسويق — إعداد الاستراتيجية</span><span>02</span></div>
            <div className="task-line"><span>محلل البيانات — قياس النتائج</span><span>10</span></div>
          </div>
        </div>
      </section>

      <section className="container section" id="features">
        <div className="section-head">
          <div><h2>منظومة واحدة لإدارة العمل</h2><p>من التخطيط إلى التنفيذ والمراجعة.</p></div>
        </div>
        <div className="feature-grid">
          {features.map(([icon, title, description]) => (
            <article className="feature" key={title}>
              <div className="avatar">{icon}</div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section" id="employees">
        <div className="section-head">
          <div><h2>تعرّف على فريقك الذكي</h2><p>عشرة اختصاصات تعمل بتنسيق العقل المركزي.</p></div>
          <span className="pill">10 AI Employees</span>
        </div>
        <div className="employee-grid">
          {employees.map(([number, name, english, role]) => (
            <article className="employee" key={number}>
              <div className="avatar">{number}</div>
              <h3>{name}</h3>
              <p>{english}<br />{role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section" id="how">
        <div className="section-head">
          <div><h2>كيف تعمل AI-COMPANY؟</h2><p>سير عمل منظم مع بقاء القرار النهائي بيدك.</p></div>
        </div>
        <div className="feature-grid">
          <article className="feature"><span className="pill">01 · فهم</span><h3>تحدد هدفك</h3><p>تشرح المطلوب للعقل المركزي، ويسترجع سياق شركتك وقراراتها السابقة.</p></article>
          <article className="feature"><span className="pill">02 · تنسيق</span><h3>يوزع المهام</h3><p>يختار الموظفين المتخصصين، ويحدد المخرجات ومراحل العمل.</p></article>
          <article className="feature"><span className="pill">03 · مراجعة</span><h3>تراجع النتيجة</h3><p>تُجمع المخرجات وتُراجع، ثم تعتمد الإجراءات التي تتطلب موافقتك.</p></article>
        </div>
      </section>

      <footer className="container footer">
        <div className="brand"><span className="brand-mark">✦</span><span>AI-COMPANY</span></div>
        <p>مساحة عمل ذكية للشركات — نسخة تأسيسية قيد التطوير.</p>
        <p>© AI-COMPANY. جميع الحقوق محفوظة.</p>
      </footer>
    </main>
  );
}
