import Link from "next/link";
import { signInAction } from "@/app/actions/auth";
import "./auth.css";

const messages: Record<string, string> = {
  missing: "أدخل البريد الإلكتروني وكلمة المرور.",
  credentials: "تعذر تسجيل الدخول. تحقق من البريد الإلكتروني وكلمة المرور.",
  "not-configured": "لم يتم ربط قاعدة البيانات بعد. يلزم إعداد Supabase أولاً.",
  callback: "تعذر تأكيد جلسة الدخول. حاول تسجيل الدخول مرة أخرى.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const params = await searchParams;
  const message = params.error ? messages[params.error] : undefined;

  return (
    <main className="auth-shell" dir="rtl">
      <section className="auth-card">
        <Link href="/" className="auth-brand"><span>✦</span> AI-COMPANY</Link>
        <div className="auth-heading">
          <span className="auth-eyebrow">مساحة عملك الذكية</span>
          <h1>مرحباً بعودتك</h1>
          <p>سجّل الدخول للوصول إلى مساحة شركتك وفريق الذكاء الاصطناعي.</p>
        </div>
        {message ? <div className="auth-message error" role="alert">{message}</div> : null}
        <form action={signInAction} className="auth-form">
          <label htmlFor="email">البريد الإلكتروني</label>
          <input id="email" name="email" type="email" autoComplete="email" required placeholder="name@example.com" />
          <label htmlFor="password">كلمة المرور</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required minLength={8} placeholder="ثمانية أحرف على الأقل" />
          <button type="submit" className="auth-submit">تسجيل الدخول <span>←</span></button>
        </form>
        <p className="auth-switch">ليس لديك حساب؟ <Link href="/signup">أنشئ حساب شركتك</Link></p>
        <Link href="/" className="auth-back">العودة إلى الصفحة الرئيسية</Link>
      </section>
      <p className="auth-footnote">بيانات شركتك محمية بصلاحيات وصول منفصلة عند تفعيل قاعدة البيانات.</p>
    </main>
  );
}
