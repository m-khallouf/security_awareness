import link from 'daisyui/components/link';
import { createSignal } from 'solid-js';

const savedTheme = localStorage.getItem('theme') || 'light';
export const [isDark, setIsDark] = createSignal(savedTheme === 'dark');

export const getCurrentTheme = () => {
  return isDark()
    ? {
        primary: "#101214",
        secondary: "#22272B",
        thirdly: "#454F59",
        fourthly: "#FFFFFF",
        accent: "#00BCB4",
        textPrimary: "#FFFFFF",
        textSecondary: "#000000",
        border: "#FFFFFF",
        error: "#EF4444",
        success: "#22C55E",
        link: "#1E88E5"
      }
    : {
        primary: "#F7F8F9",
        secondary: "#B3B9C4",
        thirdly: "#F1F2F4",
        fourthly: "#000000",
        accent: "#2563EB",
        textPrimary: "#000000",
        textSecondary: "#FFFFFF",
        border: "#000000",
        error: "#EF4444",
        success: "#22C55E",
        link: "#1E88E5"
      };
};



// Save theme to localStorage when changed
export function persistTheme(newTheme) {
    localStorage.setItem('theme', newTheme);
    setIsDark(newTheme === 'dark');
}
