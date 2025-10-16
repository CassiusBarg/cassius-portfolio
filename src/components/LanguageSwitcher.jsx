import { useTranslation } from "react-i18next";
import { useEffect } from "react";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("preferredLang", lang);
  };

  // 🔄 Mantém o idioma salvo ao recarregar a página
  useEffect(() => {
    const saved = localStorage.getItem("preferredLang");
    if (saved && saved !== i18n.language) {
      i18n.changeLanguage(saved);
    }
  }, []);

  return (
    <div className="fixed top-4 right-6 z-50 flex gap-2 items-center">
      {["en", "pt"].map((lang) => (
        <button
          key={lang}
          onClick={() => changeLang(lang)}
          className={`px-4 py-1.5 text-sm font-semibold rounded-full shadow-md transition-all duration-300 transform
            flex items-center justify-center gap-2
            ${
              i18n.language === lang
                ? lang === "en"
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 scale-105"
                  : "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/30 scale-105"
                : "bg-white/80 dark:bg-gray-700 text-gray-800 dark:text-white hover:scale-105 hover:shadow-md"
            }`}
        >
          {lang === "en" ? "EN" : "PT"}
        </button>
      ))}
    </div>
  );
}

