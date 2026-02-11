import { useEffect } from "react";
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { useTranslation } from "react-i18next";
import { logout } from "../utils/authStore";

const allowedLangs = ["en", "ar"];

export default function Shell() {
  const { lang } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const activeLang = allowedLangs.includes(lang) ? lang : "en";
  const isArabic = activeLang === "ar";

  useEffect(() => {
    if (!allowedLangs.includes(lang)) {
      navigate(`/en/login`, { replace: true });
      return;
    }
    i18n.changeLanguage(activeLang);

    document.documentElement.lang = activeLang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [activeLang, isArabic, i18n, lang, navigate]);

  const switchLang = () => {
    const next = isArabic ? "en" : "ar";
    const newPath = location.pathname.replace(/^\/(en|ar)\b/, `/${next}`);
    navigate(newPath);
  };

  const doLogout = () => {
    logout();
    navigate(`/${activeLang}/login`);
  };

  return (
    <div className={`app ${isArabic ? "rtl" : "ltr"}`}>
      <header className="topbar">
        <div className="brand">{t("siteName")}</div>

        <nav className="nav">
          <NavLink to={`/${activeLang}/signup`}>{t("nav.signup")}</NavLink>
          <NavLink to={`/${activeLang}/login`}>{t("nav.login")}</NavLink>
          <NavLink to={`/${activeLang}/dashboard`}>
            {t("nav.dashboard")}
          </NavLink>
        </nav>

        <div className="actions">
          <button className="btn ghost" onClick={switchLang}>
            {isArabic ? t("common.langEnglish") : t("common.langArabic")}
          </button>
          <button className="btn" onClick={doLogout}>
            {t("nav.logout")}
          </button>
        </div>
      </header>

      <main className="container">
        <p className="note">{t("common.frontendNote")}</p>
        <Outlet />
      </main>
    </div>
  );
}
