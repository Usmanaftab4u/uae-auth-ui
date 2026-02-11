import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getSessionUser } from "../utils/authStore";
import { setPageTitle } from "../utils/pageTitle";
import { toArabicNumbers } from "../utils/arabicNumbers";

export default function Dashboard() {
  const { t, i18n } = useTranslation();
  const user = getSessionUser();
  const isArabic = i18n.language === "ar";

  useEffect(() => {
    setPageTitle({ page: t("nav.dashboard"), siteName: t("siteName") });
  }, [t]);

  const phoneDisplay = isArabic
    ? toArabicNumbers(user?.phone)
    : user?.phone || "";

  return (
    <div className="card">
      <h1 className="title">{t("nav.dashboard")}</h1>

      <p className="muted">
        {t("messages.welcome")} {user?.fullName}
      </p>

      <p className="muted">
        {t("fields.email")}: <span dir="ltr">{user?.email}</span>
      </p>

      <p className="muted">
        {t("fields.phone")}: <span dir="ltr">{phoneDisplay}</span>
      </p>
    </div>
  );
}
