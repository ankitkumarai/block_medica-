import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en.json";
import hi from "./hi.json";
import or from "./or.json";

const resources = {
  en: { translation: en },
  hi: { translation: hi },
  or: { translation: or },
};

const savedLang = localStorage.getItem("preferred-language") || "en";

i18n.use(initReactI18next).init({
  resources,
  lng: savedLang,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
