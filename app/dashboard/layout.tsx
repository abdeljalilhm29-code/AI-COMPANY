import Link from "next/link";
import {
  Activity,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  Calculator,
  ChevronDown,
  CircleHelp,
  CreditCard,
  FileText,
  FolderKanban,
  LayoutDashboard,
  ImagePlus,
  Megaphone,
  Settings,
  Users,
  Workflow,
} from "lucide-react";
import "./dashboard.css";
import { signOutAction } from "@/app/actions/auth";

const navigation = [
  { href: "/dashboard", label: "لوحة القيادة", en: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/brain", label: "العقل المركزي", en: "Central Brain", icon: BrainCircuit },
  { href: "/dashboard/product-lab", label: "مختبر المنتجات", en: "Product Intelligence", icon: ImagePlus },
  { href: "/dashboard/employees", label: "الموظفون", en: "AI Employees", icon: Users },
  { href: "/dashboard/workflows", label: "سير العمل", en: "Workflows", icon: Workflow },
  { href: "/dashboard/tasks", label: "المهام", en: "Tasks", icon: FolderKanban },
  { href: "/dashboard/files", label: "الملفات والذاكرة", en: "Files & Memory", icon: FileText },
  { href: "/dashboard/marketing", label: "التسويق والإعلانات", en: "Marketing & Ads", icon: Megaphone },
  { href: "/dashboard/sales", label: "العملاء والمبيعات", en: "Customers & Sales", icon: BriefcaseBusiness },
  { href: "/dashboard/accounting", label: "المحاسبة", en: "Accounting", icon: Calculator },
  { href: "/dashboard/analytics", label: "التحليلات", en: "Analytics", icon: BarChart3 },
  { href: "/dashboard/subscriptions", label: "الاشتراكات", en: "Subscriptions", icon: CreditCard },
  { href: "/dashboard/settings", label: "إعدادات الشركة", en: "Company Settings", icon: Settings },
];

export default function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="workspace" dir="rtl">
      <aside className="sidebar">
        <Link href="/dashboard" className="workspace-brand">
          <span className="workspace-brand-mark">✦</span>
          <span><strong>AI-COMPANY</strong><small>مساحة عمل الشركة</small></span>
        </Link>

        <div className="company-switcher">
          <span className="company-avatar"><Building2 size={18} /></span>
          <span className="company-name"><strong>مساحة شركتك</strong><small>Company workspace</small></span>
          <ChevronDown size={15} />
        </div>

        <div className="nav-caption">مساحة العمل · WORKSPACE</div>
        <nav className="workspace-nav" aria-label="Workspace navigation">
          {navigation.map(({ href, label, en, icon: Icon }, index) => (
            <Link href={href} key={href} className={index === 0 ? "workspace-nav-link active" : "workspace-nav-link"}>
              <Icon size={17} strokeWidth={1.8} />
              <span className="nav-link-copy"><strong>{label}</strong><small>{en}</small></span>
              {index === 0 ? <span className="nav-active-dot" /> : null}
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <CircleHelp size={18} />
            <div><strong>تحتاج إلى مساعدة؟</strong><small>مركز المساعدة · Help center</small></div>
          </div>
          <div className="profile-row">
            <div className="profile-avatar">م</div>
            <div className="profile-copy"><strong>حساب الشركة</strong><small>Company workspace</small></div>
            <form action={signOutAction}>
              <button className="signout-button" type="submit" aria-label="تسجيل الخروج">خروج</button>
            </form>
          </div>
        </div>
      </aside>

      <div className="workspace-main">
        <header className="workspace-topbar">
          <div className="breadcrumb"><span>مساحة العمل</span><b>/</b><strong>لوحة القيادة</strong></div>
          <div className="topbar-actions">
            <span className="demo-indicator"><i /> بيئة عرض تجريبية</span>
            <form action={signOutAction}>
              <button className="topbar-signout" type="submit">تسجيل الخروج</button>
            </form>
            <button className="topbar-icon" aria-label="Notifications">♧</button>
            <button className="language-switch" type="button">AR <span>/</span> EN</button>
          </div>
        </header>
        <main className="workspace-content">{children}</main>
      </div>
    </div>
  );
}
