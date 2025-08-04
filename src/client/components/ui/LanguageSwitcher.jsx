import { useI18n } from '../../context/I18nProvider';

import { getCurrentTheme } from '../../context/Themes.jsx';


export default function LanguageSwitcher() {
  const { t, lang, setLang } = useI18n();

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸'   },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪'   },
    { code: 'es', name: 'Español', flag: '🇪🇸'   },
    { code: 'fr', name: 'Français', flag: '🇫🇷'  },
    { code: 'ar', name: 'العربية', flag: '🇸🇦'  }
  ];

  const handleLanguageChange = (e) => {
    setLang(e.target.value);
  };

  return (
    <div class="relative w-full">
      <select 
      style={{ background: getCurrentTheme().primary, color: getCurrentTheme().textPrimary }}
        class="w-full p-2 rounded cursor-pointer"
        value={lang()}
        onInput={handleLanguageChange}
      >
        {languages.map((language) => (
          <option key={language.code} value={language.code}>
            {language.flag} {language.name}
          </option>
        ))}
      </select>
    </div>
  );
}