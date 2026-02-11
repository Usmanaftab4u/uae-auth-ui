import i18n from "i18next";
import { initReactI18next } from "react-i18next";

export const resources = {
  en: {
    translation: {
      siteName: "CivicPortal",
      nav: {
        signup: "Create account",
        login: "Sign in",
        dashboard: "Dashboard",
        logout: "Sign out",
      },
      common: {
        langEnglish: "English",
        langArabic: "العربية",
        frontendNote:
          "Frontend demo only. Accounts are stored in browser local storage.",
      },
      fields: {
        fullName: "Full name",
        email: "Email",
        phone: "Mobile number",
        password: "Password",
        confirmPassword: "Confirm password",
        agreeTerms: "I agree to the Terms and Privacy Policy",
      },
      actions: { createAccount: "Create account", signIn: "Sign in" },
      messages: {
        welcome: "Welcome",
        invalidCredentials: "Invalid email or password.",
      },
      validation: {
        required: "This field is required.",
        email: "Enter a valid email like name@domain.ae.",
        phone: "Enter a valid UAE mobile number (e.g. 0501234567).",
        password:
          "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.",
        confirmPassword: "Passwords do not match.",
        terms: "You must agree before continuing.",
        emailExists: "An account with this email already exists.",
      },
    },
  },
  ar: {
    translation: {
      siteName: "بوابة الخدمات",
      nav: {
        signup: "إنشاء حساب",
        login: "تسجيل الدخول",
        dashboard: "لوحة التحكم",
        logout: "تسجيل الخروج",
      },
      common: {
        langEnglish: "English",
        langArabic: "العربية",
        frontendNote:
          "عرض تجريبي فقط. يتم حفظ الحسابات في التخزين المحلي داخل المتصفح.",
      },
      fields: {
        fullName: "الاسم الكامل",
        email: "البريد الإلكتروني",
        phone: "رقم الهاتف المتحرك",
        password: "كلمة المرور",
        confirmPassword: "تأكيد كلمة المرور",
        agreeTerms: "أوافق على الشروط وسياسة الخصوصية",
      },
      actions: { createAccount: "إنشاء حساب", signIn: "تسجيل الدخول" },
      messages: {
        welcome: "مرحباً",
        invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      },
      validation: {
        required: "هذا الحقل مطلوب.",
        email: "أدخل بريداً صحيحاً مثل name@domain.ae.",
        phone: "أدخل رقم هاتف إماراتي صحيح (مثال: 0501234567).",
        password:
          "يجب أن تكون كلمة المرور 8 أحرف على الأقل وتحتوي على حرف كبير وصغير ورقم ورمز خاص.",
        confirmPassword: "كلمتا المرور غير متطابقتين.",
        terms: "يجب الموافقة قبل المتابعة.",
        emailExists: "يوجد حساب مسجل بهذا البريد الإلكتروني.",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
