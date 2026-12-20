import Link from "next/link";
import { signUpAction } from "@/app/actions/auth";
import "./auth.css";

const errors: Record<string, string> = {
  invalid: "أكمل اسم الشركة والبريد الإلكتروني، واستخدم كلمة مرور من 8 أحرف على الأقل.",
  signup: "تعذر إنشاء الحساب. قد يكون البريد مستخدماً بالفعل أو أن إعدادات البريد تحتاج إلى مراجعة.",
  "not-configured": "لم يتم ربط قاعدة البيانات بعد. يلزم إعداد Supabase أولاً.",
  "company-create": "تم إنشاء جلسة الحساب لكن تعذر إنشاء مساحة الشركة. راجع إعدادات قاعدة البيانات وسياسات الأمان.",
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  const params = await searchParams;
  const errorMessage = params.error ? errors[params.error] : undefined;

  return (
    <main className="auth-shell" dir="rtl">
      <section className="auth-card">
        <Link href="/" className="auth-brand"><span>✦</span> AI-COMPANY</Link>
        <div className="auth-heading">
          <span className="auth-eyebrow">ابدأ مساحة عمل جديدة</span>
          <h1>أنشئ حساب شركتك</h1>
          <p>أنشئ حساب المالك، ثم ستُجهّز مساحة الشركة وملفات فريقك عند تأكيد الحساب.</p>
        </div>
        {errorMessage ? <div className="auth-message error" role="alert">{errorMessage}</div> : null}
        {params.success === "confirm-email" ? (
          <div className="auth-message success" role="status">
            تم إرسال طلب إنشاء الحساب. افتح رسالة التأكيد في بريدك الإلكتروني لإكمال التسجيل.
          </div>
        ) : null}
        <form action={signUpAction} className="auth-form">
          <label htmlFor="companyName">اسم الشركة</label>
          <input id="companyName" name="companyName" type="text" autoComplete="organization" required maxLength={160} placeholder="مثال: شركتي للتجارة" />
          <label htmlFor="email">البريد الإلكتروني</label>
          <input id="email" name="email" type="email" autoComplete="email" required placeholder="name@example.com" />
          <label htmlFor="password">كلمة المرور</label>
          <input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} placeholder="ثمانية أحرف على الأقل" />
          <button type="submit" className="auth-submit">إنشاء حساب الشركة <span>←</span></button>
        </form>
        <p className="auth-switch">لديك حساب بالفعل؟ <Link href="/login">تسجيل الدخول</Link></p>
        <Link href="/" className="auth-back">العودة إلى الصفحة الرئيسية</Link>
      </section>
      <p className="auth-footnote">إنشاء الحساب لا يفعّل اشتراكاً مدفوعاً ولا يرسل أي إعلان أو رسالة للعملاء.</p>
    </main>
  );
}
