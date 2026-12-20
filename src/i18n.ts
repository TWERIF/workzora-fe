import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import commonEn from "../public/locales/en/common.json";
import commonUk from "../public/locales/uk/common.json";

export type AppLocale = "en" | "uk";

type Bundles = Record<AppLocale, Record<string, unknown>>;

i18n.use(initReactI18next).init({
  resources: { en: { common: commonEn }, uk: { common: commonUk } },
  ns: ["common"],
  defaultNS: "common",
  fallbackNS: "common",
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export const registerNamespace = (ns: string, bundles: Bundles) => {
  for (const lng of Object.keys(bundles) as AppLocale[]) {
    if (!i18n.hasResourceBundle(lng, ns)) i18n.addResourceBundle(lng, ns, bundles[lng]);
  }
};

export default i18n;
