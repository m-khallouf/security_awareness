import { createSignal } from 'solid-js';
import { useI18n } from '../../context/I18nProvider';

export default function LanguageDropdown() {
  const { t, lang, setLang } = useI18n();
  const [isOpen, setIsOpen] = createSignal(false);

  const languages = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
    { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
    { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' }
  ];

  const currentLanguage = () => languages.find(l => l.code === lang()) || languages[0];

  const handleLanguageChange = (langCode) => {
    setLang(langCode);
    setIsOpen(false);
  };

  return (
    <div class="relative inline-block text-left">
      <button
        type="button"
        class="inline-flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-white bg-gray-800 border border-gray-600 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        onClick={() => setIsOpen(!isOpen())}
      >
        <span class="mr-2">{currentLanguage().flag}</span>
        <span class="mr-2">{currentLanguage().nativeName}</span>
        <svg 
          class={`w-4 h-4 transition-transform ${isOpen() ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen() && (
        <div class="absolute right-0 z-50 mt-2 w-48 bg-gray-800 border border-gray-600 rounded-lg shadow-lg">
          <div class="py-1">
            {languages.map((language) => (
              <button
                key={language.code}
                type="button"
                class={`w-full text-left px-4 py-2 text-sm hover:bg-gray-700 transition-colors ${
                  lang() === language.code 
                    ? 'bg-gray-700 text-blue-400' 
                    : 'text-white'
                }`}
                onClick={() => handleLanguageChange(language.code)}
              >
                <span class="mr-3">{language.flag}</span>
                <span class="font-medium">{language.nativeName}</span>
                {lang() === language.code && (
                  <span class="ml-2 text-blue-400">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
