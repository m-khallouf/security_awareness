import { createEffect, createMemo, createSignal } from 'solid-js'; 
import { useI18n } from '../../context/I18nProvider';
import { useUser } from '../../context/UserProvider';
import { useLocation, A } from '@solidjs/router';

import { getCurrentTheme } from '../../context/Themes.jsx';
import { style } from 'solid-js/web';



export default function NavBar() {
  const { t } = useI18n();
  const { user } = useUser();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = createSignal(false);

  createEffect(() => {
    console.log('NavBar user changed:', user());
  });

  // Create a reactive memo for navigation items
  const items = createMemo(() => {
    const currentUser = user();
    return [
      
      ...(currentUser
        ? [
          { label: t('nav.home'), href: '/' },
            ...(currentUser.role === 'admin'
              ? [
                  { label: t('nav.manage'), href: '/manage' }
                ]
              : []),
            { label: t('nav.quiz'), href: '/quiz' },
            { label: t('nav.leaderboard'), href: '/leaderboard' },
            { label: t('nav.profile'), href: '/profile' },
          ]
        : [{ label: t('nav.login'), href: '/login' }]),
    ];
  });

  // Check if current path matches the item href
  const isActive = (href) => {
    const pathname = location.pathname;
    if ((pathname === '/' || pathname === '/demo') && href === '/') return true;
    if (pathname === href) return true;
    return false;
  };

  return (
    <div style={{background: getCurrentTheme().secondary}} class={` shadow-lg transition-all duration-300 ${
      isMobileMenuOpen() ? 'min-h-[400px]' : 'h-[70px]'
    }`}>
      <div class="max-w-7xl h-[350px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center justify-center h-[70px]">
          
          {/* Desktop Navigation */}
          <div class="hidden md:flex space-x-8">
            {items().map((item) => (
              <A
                href={item.href}
                style={
                  isActive(item.href)
                    ? { background: getCurrentTheme().accent, color: getCurrentTheme().textSecondary }
                    : { color: getCurrentTheme().textPrimary }
                }
                class={`px-4 py-2 rounded-md transition-all duration-300 hover:bg-gray-700 ${
                  isActive(item.href)
                    ? 'font-semibold'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
              </A>
            ))}
          </div>
          <div class="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen())}
              class="p-2 rounded-md hover:bg-gray-700 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen() ? (
                <svg 
                  width="48" 
                  height="48" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  class="transition-transform duration-200"
                >
                  <path d="M18 6L6 18M6 6l12 12" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              ) : (
                <svg 
                  width="48" 
                  height="48" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  class="transition-transform duration-200"
                >
                  <path d="M4 7L7 7M20 7L11 7" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"></path>
                  <path d="M20 17H17M4 17L13 17" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"></path>
                  <path d="M4 12H7L20 12" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"></path>
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          class={`md:hidden transition-all duration-300 ease-in-out h-full ${
            isMobileMenuOpen() ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div class="py-2 space-y-1 border-t border-gray-700">
            {items().map((item) => (
              <A
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                class={`block px-4 py-3 rounded-md transition-all duration-300 hover:bg-gray-700 ${
                  isActive(item.href) 
                    ? 'bg-cyan-600 text-white font-semibold' 
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
              </A>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
