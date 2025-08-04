import { createContext, useContext, createEffect } from "solid-js";
import { createSignal } from "solid-js";
import { apiService } from "../services/apiService";


const I18nContext = createContext();

import translations from "./translations";  

export function I18nProvider(props) {

  const savedLang = localStorage.getItem('app-language') || 'en';
  const [lang, setLang] = createSignal(savedLang);


  createEffect(() => {
    try {
      const currentUser = user();
      
      // Only sync language from user on initial load, not on every change
      if (currentUser && currentUser.language && lang() === 'en' && currentUser.language !== 'en') {
        setLang(currentUser.language);
        localStorage.setItem('app-language', currentUser.language);
      }
    } catch (error) {
      console.warn('Error in I18nProvider effect:', error);
    }
  });

  // Function to sync language when user logs in
  const syncUserLanguage = (userData) => {
    if (userData && userData.language) {
      setLang(userData.language);
      localStorage.setItem('app-language', userData.language);
    }
  };

  // Save language preference when it changes
  const updateLang = async (newLang) => {
    // Update the UI immediately - this should always work
    setLang(newLang);
    localStorage.setItem('app-language', newLang);
    
    if (user()) {
      try {
        await apiService.updateLanguage(newLang);
      } catch (error) {
        console.error('Failed to update language in database:', error);
      }
    }
  };

  // Function to reset language to English (used during logout)
  const resetLanguage = () => {
    setLang('en');
    localStorage.setItem('app-language', 'en');
  };

  const t = (key) => translations[lang()]?.[key] ?? key;

  // RTL languages
  const rtlLanguages = ['ar']; // Add more RTL languages as needed
  const isRTL = () => rtlLanguages.includes(lang());

  // Apply RTL direction to document when language changes
  createEffect(() => {
    if (isRTL()) {
      document.documentElement.dir = 'rtl';
      document.documentElement.style.textAlign = 'right';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.style.textAlign = 'left';
    }
  });

  return (
    <I18nContext.Provider value={{ lang, setLang: updateLang, t, syncUserLanguage, resetLanguage, isRTL }}>
      {props.children}
    </I18nContext.Provider>
  );
}

// inkl. Prüfung, um ein Einbinden ausserhalb zu verhindern. 
// Bei Solid ist die Fehlersuche so leichter. 
export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    console.warn("useI18n called outside of I18nProvider context");
    // Return a fallback object instead of throwing
    return {
      lang: () => 'en',
      setLang: () => {},
      t: (key) => key,
      syncUserLanguage: () => {},
      resetLanguage: () => {},
      isRTL: () => false
    };
  }
  return ctx;
}