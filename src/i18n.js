import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      appName: "UAE Service Portal",
      signup: "Create account",
      login: "Sign in",
      logout: "Sign out",
      fullName: "Full name",
      email: "Email",
      phone: "Mobile number",
      password: "Password",
      confirmPassword: "Confirm password",
      haveAccount: "Already have an account?",
      noAccount: "Don’t have an account?",
      goToLogin: "Go to login",
      goToSignup: "Create one",
      terms: "I agree to the terms and conditions",
      required: "This field is required",
      invalidEmail: "Enter a valid email address",
      invalidPhone: "Enter a valid UAE mobile number (e.g. 0501234567)",
      passMin: "Password must be at least 8 characters",
      passMatch: "Passwords do not match",
      termsReq: "You must accept the terms",
      signupSuccess: "Account created successfully. Please sign in.",
      badLogin: "Incorrect email or password",
      demoNote:
        "Frontend demo only. Accounts are stored in your browser (localStorage).",
    },
  },
  ar: {
    translation: {
      appName: "بوابة خدمات الإمارات",
      signup: "إنشاء حساب",
      login: "تسجيل الدخول",
      logout: "تسجيل الخروج",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف المتحرك",
      password: "كلمة المرور",
      confirmPassword: "تأكيد كلمة المرور",
      haveAccount: "لديك حساب بالفعل؟",
      noAccount: "لا تملك حسابًا؟",
      goToLogin: "اذهب لتسجيل الدخول",
      goToSignup: "أنشئ حسابًا",
      terms: "أوافق على الشروط والأحكام",
      required: "هذا الحقل مطلوب",
      invalidEmail: "أدخل بريدًا إلكترونيًا صحيحًا",
      invalidPhone: "أدخل رقم هاتف إماراتي صحيح (مثال: 0501234567)",
      passMin: "كلمة المرور يجب أن تكون 8 أحرف على الأقل",
      passMatch: "كلمتا المرور غير متطابقتين",
      termsReq: "يجب الموافقة على الشروط",
      signupSuccess: "تم إنشاء الحساب بنجاح. يرجى تسجيل الدخول.",
      badLogin: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
      demoNote: "تجربة واجهة فقط. يتم حفظ الحسابات في المتصفح (localStorage).",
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
