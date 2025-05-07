import { useLanguageContext } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

export function useLanguage() {
  const { language, setLanguage } = useLanguageContext();

  const t = (key: keyof typeof translations.en): string => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "zh" : "en");
  };

  return {
    t,
    language,
    setLanguage,
    toggleLanguage,
  };
}
