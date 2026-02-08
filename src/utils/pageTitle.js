export const SITE_NAME = {
  en: "UAE Service Portal",
  ar: "بوابة خدمات الإمارات",
};

export function setPageTitle({ lang, page }) {
  const siteName = SITE_NAME[lang];
  document.title = `${page} | ${siteName}`;
}
