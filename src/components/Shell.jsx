import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Shell({ children, lang }) {
  const location = useLocation();
  const navigate = useNavigate();

  const isArabic = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [lang, isArabic]);

  const currentPath = location.pathname; // e.g. /en/signup
  const rest = currentPath.startsWith("/en/")
    ? currentPath.slice(3)
    : currentPath.startsWith("/ar/")
    ? currentPath.slice(3)
    : "/signup";

  const toggleLang = () => {
    const nextLang = isArabic ? "en" : "ar";
    navigate(`/${nextLang}${rest}`);
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="crest" aria-hidden="true" />
          <div className="brandText">
            <div className="brandTitle">
              {isArabic ? "بوابة خدمات الإمارات" : "UAE Service Portal"}
            </div>
            <div className="brandSub">
              {isArabic ? "تجربة واجهة فقط" : "Frontend UI Only"}
            </div>
          </div>
        </div>

        <div className="actions">
          <nav className="nav">
            <Link
              className={currentPath.endsWith("/signup") ? "active" : ""}
              to={`/${lang}/signup`}
            >
              {isArabic ? "إنشاء حساب" : "Create account"}
            </Link>
            <Link
              className={currentPath.endsWith("/login") ? "active" : ""}
              to={`/${lang}/login`}
            >
              {isArabic ? "تسجيل الدخول" : "Sign in"}
            </Link>
          </nav>

          <button className="langBtn" onClick={toggleLang} type="button">
            {isArabic ? "English" : "العربية"}
          </button>
        </div>
      </header>

      <main className="main">
        <div className="card">{children}</div>
        <p className="note">
          {isArabic
            ? "واجهة فقط. يتم حفظ الحسابات في التخزين المحلي داخل المتصفح."
            : "Frontend demo only. Accounts are stored in browser local storage."}
        </p>
      </main>

      <footer className="footer">
        <span>{isArabic ? "© نموذج واجهة" : "© UI Demo"}</span>
      </footer>
    </div>
  );
}
