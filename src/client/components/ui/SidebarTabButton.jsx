import { getCurrentTheme } from '../../context/Themes';

export default function SidebarTabButton({ active, onClick, children, theme }) {
    console.log('SidebarTabButton active:', active);
    return (
        <button
            type="button"
            style={{
                background: active ? theme.accent : theme.thirdly,
                color: active ? theme.textSecondary : theme.textPrimary
            }}
            class="flex items-center justify-between w-full text-lg sm:text-xl font-semibold px-3 py-2 transition-colors cursor-pointer rounded"
            onClick={onClick}
        >
            <span>{children}</span>
            <svg
                class="w-4 h-4 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M6 12H18M18 12L13 7M18 12L13 17"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        </button>
    );
}