import { createSignal, createEffect, onMount, createMemo } from 'solid-js';
import { apiService } from '../services/apiService.js';
import { useI18n } from '../context/I18nProvider';
import { useUser } from '../context/UserProvider';
import AvatarUpload from '../components/ui/AvatarUpload';
import Avatar from '../components/ui/Avatar';
import LanguageSwitcher from '../components/ui/LanguageSwitcher';

import { isDark, persistTheme, getCurrentTheme } from '../context/Themes.jsx';
import { TrophySVG, PowerSVG, UserSVG, SchieldSVG, BrushSVG, TargetSVG } from '../components/ui/SVGs.jsx';

const SETTINGS_TABS = {
    ACCOUNT: 'account',
    PASSWORD: 'password',
    THEMES: 'themes',
    BADGES: 'badges'
};

// Badge Card Component
const BadgeCard = ({ badge, t }) => (
    <div class="bg-gradient-to-br from-gray-400 via-black-500 to-blue-600 p-4 rounded-xl text-center">
        <div class="mb-3">
            <img src={badge.image_path} alt={badge.display_name}
                class="w-16 h-16 mx-auto rounded-full border-2 border-white shadow-lg"
            />
        </div>
        <h3 class="text-white font-bold text-sm mb-1">{badge.display_name}</h3>
        <p class="text-yellow-100 text-xs mb-2">{badge.description}</p>
        <p class="text-yellow-200 text-xs">
            {t('common.earnedAt')} {new Date(badge.earned_at).toLocaleDateString()}
        </p>
    </div>
);


export default function ProfileScreen() {
    const { t, lang, setLang, resetLanguage } = useI18n();
    const { user, logout: userLogout } = useUser();
    const [loggingOut, setLoggingOut] = createSignal(false);
    const [userBadges, setUserBadges] = createSignal([]);
    const [loadingBadges, setLoadingBadges] = createSignal(false);
    const [settingsActiveTab, setSettingsActiveTab] = createSignal(
        localStorage.getItem('profileSettingsActiveTab') || SETTINGS_TABS.ACCOUNT
    );
    const [mobileSettingsOpen, setMobileSettingsOpen] = createSignal(false);
    const isMobile = () => window.innerWidth < 640;


    const MobileBackButton = () => (
        <button
            class="flex items-center space-x-2 text-white px-4 py-2"
            onClick={() => setMobileSettingsOpen(false)}
        >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
        </button>
    );

    // Effects and lifecycle
    onMount(() => {
        loadUserBadges();
    });

    createEffect(() => {
        localStorage.setItem('profileSettingsActiveTab', settingsActiveTab());
    });

    const toggleTheme = (newTheme) => {
        user().theme = newTheme;
        persistTheme(newTheme);
        apiService.updateTheme(newTheme, user().id)
            .then(() => {
                console.log('Theme updated successfully');
            })
            .catch((error) => {
                console.error('Error updating theme:', error);
                alert(t('settings.themeUpdateError'));
            });
    };

    // API functions
    const loadUserBadges = async () => {
        if (!user()) return;

        try {
            setLoadingBadges(true);
            const data = await apiService.getUserBadges();
            setUserBadges(data.badges);
        } catch (error) {
            console.error('Error loading badges:', error);
        } finally {
            setLoadingBadges(false);
        }
    };

    const logout = async () => {
        try {
            setLoggingOut(true);

            // Use UserProvider's logout function
            userLogout();

            // Reset language to English
            resetLanguage();

            // Redirect to login page
            window.location.href = '/login';
        } catch (error) {
            console.error('Error during logout:', error);
            alert('Failed to logout. Please try again.');
        } finally {
            setLoggingOut(false);
        }
    };

    // Render functions for different sections
    const renderProfileHeader = () => (
        <div
            style={{
                background: getCurrentTheme().secondary,
                color: getCurrentTheme().textSecondary
            }}
            class="w-full h-100 flex flex-col items-center justify-center"

        >
            <div class="flex justify-center items-center">
                <Avatar user={user()} size="w-16 h-16 sm:w-20 sm:h-20" textSize="text-xl sm:text-2xl" />
            </div>
            <div class="flex justify-center items-center">
                <h1
                    style={{ color: getCurrentTheme().textPrimary }}
                    class="font-bold text-lg sm:text-xl text-center">Hello {user()?.username}</h1>
            </div>
        </div>
    );

    const renderAccountTap = () => (
        <div style={{ background: getCurrentTheme().thirdly, color: getCurrentTheme().textSecondary }}
            class="w-full h-screen">
            <div style={{ background: getCurrentTheme().secondary, color: getCurrentTheme().textPrimary }}
                class="w-full h-25 flex items-center justify-center relative">
                <div class="absolute left-4 sm:hidden">
                    <MobileBackButton />
                </div>

                <h2 style={{ color: getCurrentTheme().textPrimary }} class="flex text-xl text-center sm:text-2xl font-bold">
                    {t('account.title')}
                </h2>
            </div>

            <div class="pt-30 px-4 sm:px-30 sm:space-y-5 sm:w-full sm:h-full sm:flex sm:flex-col sm:pt-20">
                <div class="w-full">
                    <AvatarUpload t={t} showUpdateButton={true}
                        containerClass="flex flex-col items-center justify-center h-40 sm:h-60 lg:col-span-1 space-y-4 sm:space-y-9" />
                </div>

                <div class=" w-full space-y-10">
                    <div>
                        <label
                            style={{ color: getCurrentTheme().textPrimary }}
                            class="block text-sm font-medium mb-2">{t('account.username')}</label>
                        <input
                            type="text"
                            value={user()?.username || ''}
                            style={{ background: getCurrentTheme().primary, color: getCurrentTheme().textPrimary }}
                            class="w-full p-2 sm:p-3 rounded-lg"
                        />
                    </div>
                    <div>
                        <label style={{ color: getCurrentTheme().textPrimary }} class="block text-sm font-medium mb-2">{t('account.email')}</label>
                        <input
                            type="email"
                            value={user()?.email || ''}
                            style={{ background: getCurrentTheme().primary, color: getCurrentTheme().textPrimary }}
                            class="w-full p-2 sm:p-3  rounded-lg "
                        />
                    </div>
                </div>
            </div>

        </div>
    );

    const renderPasswordTab = () => (
        <div style={{ background: getCurrentTheme().thirdly, color: getCurrentTheme().textSecondary }} class="w-full h-screen">
            <div style={{ background: getCurrentTheme().secondary, color: getCurrentTheme().textPrimary }}
                class="w-full h-25 flex items-center justify-center">
                <div class="absolute left-4 sm:hidden">
                    <MobileBackButton />
                </div>
                <h2 style={{ color: getCurrentTheme().textPrimary }}
                    class="flex text-xl text-center sm:text-2xl font-bold ">

                    {t('password.title')}
                </h2>
            </div>
            <div
                class="w-full flex flex-col items-center justify-center pt-30 px-4 gap-10 sm:px-30"
            >
                <div class="w-full">
                    <label style={{ color: getCurrentTheme().textPrimary }} class="text-sm font-medium  mb-2">{t('password.current')}</label>
                    <input
                        type="password"
                        style={{ background: getCurrentTheme().primary, color: getCurrentTheme().textPrimary }}
                        class="w-full p-2 sm:p-3 rounded-lg"
                    />
                </div>
                <div class="w-full">
                    <label style={{ color: getCurrentTheme().textPrimary }} class="text-sm font-medium mb-2">{t('password.new')}</label>
                    <input
                        type="password"
                        style={{ background: getCurrentTheme().primary, color: getCurrentTheme().textPrimary }}
                        class="w-full p-2 sm:p-3 rounded-lg"
                    />
                </div>
                <div class="w-full">
                    <label style={{ color: getCurrentTheme().textPrimary }} class="text-sm font-medium mb-2">{t('password.confirm')}</label>
                    <input
                        type="password"
                        style={{ background: getCurrentTheme().primary, color: getCurrentTheme().textPrimary }}
                        class="w-full p-2 sm:p-3 rounded-lg"
                    />
                </div>
            </div>
        </div>
    );

    const renderThemesTab = () => (
        <div style={{ background: getCurrentTheme().thirdly, olor: getCurrentTheme().textSecondary }} class="w-full h-screen">
            <div style={{ background: getCurrentTheme().secondary, color: getCurrentTheme().textPrimary, borderColor: '1px solid' + getCurrentTheme().border }}
                class="w-full h-25 border flex items-center justify-center">
                <div class="absolute left-4 sm:hidden">
                    <MobileBackButton />
                </div>
                <h2 style={{ color: getCurrentTheme().textPrimary }}
                    class="flex text-xl text-center sm:text-2xl font-bold ">

                    {t('settings.language')}
                </h2>
            </div>
            <div class="w-full flex flex-col items-start justify-center gap-3 pt-2 px-4 sm:px-30">
                <h2 style={{ color: getCurrentTheme().textPrimary }} class="text-xl text-left sm:text-2xl font-bold ">{t('settings.language')}</h2>
                <LanguageSwitcher />
                <h2 style={{ color: getCurrentTheme().textPrimary }} class="text-xl text-left sm:text-2xl font-bold ">{t('settings.theme')}</h2>

                <select
                    style={{ background: getCurrentTheme().primary, color: getCurrentTheme().textPrimary }}
                    class="w-full p-2 sm:p-3 rounded-lg cursor-pointer"
                    onChange={(e) => toggleTheme(e.target.value)}
                    value={isDark() ? 'dark' : 'light'}
                >
                    <option class='cursor-pointer' value="light">{t('theme.light')}</option>
                    <option class='cursor-pointer' value="dark">{t('theme.dark')}</option>
                </select>

                <h2
                    style={{ color: getCurrentTheme().error }}
                    class="text-xl text-left sm:text-2xl font-bold text-white mt-4 ">{t('settings.themePreview')}</h2>

                <img
                    class="w-full h-60 sm:h-80 object-cover rounded-lg"
                    src="/assets/lightModeMeme.jpg"
                    alt="light_mode_meme"
                />
            </div>

        </div>


    );

    const EmptyBadgesState = ({ t }) => (
        <div style={{ background: getCurrentTheme().thirdly, color: getCurrentTheme().textPrimary }}
            class="w-full h-full flex flex-col items-center justify-center gap-6 px-4 py-16 sm:px-10"
        >
            <TargetSVG />

            <div class="text-center max-w-lg space-y-2">
                <p class="text-2xl font-semibold">{t('profile.noBadges')}</p>
                <p class="text-md text-gray-400">{t('profile.noBadgesDesc')}</p>
                <a
                    href="/quiz"
                    class="inline-block mt-4 px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200 rounded-lg font-medium"
                >
                    {t('profile.takeQuizzes')}
                </a>
            </div>
        </div>
    );

    const renderBadgesTab = () => (

        <div style={{ background: getCurrentTheme().thirdly, color: getCurrentTheme().textSecondary }} class="w-full h-screen">
            <div style={{ background: getCurrentTheme().secondary, color: getCurrentTheme().textPrimary, borderColor: '1px solid' + getCurrentTheme().border }} class="w-full h-25 border flex items-center justify-center">
                <div class="absolute left-4 sm:hidden"> <MobileBackButton /> </div>
                <h2 style={{ color: getCurrentTheme().textPrimary }} class="flex text-xl text-center sm:text-2xl font-bold ">
                    {t('profile.yourBadges')}
                </h2>
            </div>
            <div
                style={{ background: getCurrentTheme().thirdly }}
                class="w-full p-4 rounded-lg ">
                {userBadges().length > 0 ? (
                    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {userBadges().map((badge) => (
                            <BadgeCard key={badge.id} badge={badge} t={t} />
                        ))}
                    </div>
                ) : !loadingBadges() ? (
                    <EmptyBadgesState t={t} />
                ) : null}
            </div>

        </div>
    );

    const renderSideTabButtons = () => (
        <div style={{ background: getCurrentTheme().thirdly, border: '1px solid ' + getCurrentTheme().border, color: getCurrentTheme().textPrimary }}
            class="w-full h-full flex flex-col space-y-4 px-3 pt-4">
            <button type='button'
                style={{
                    background: settingsActiveTab() === SETTINGS_TABS.ACCOUNT ? getCurrentTheme().accent : getCurrentTheme().thirdly,
                    color: settingsActiveTab() === SETTINGS_TABS.ACCOUNT ? getCurrentTheme().textSecondary : getCurrentTheme().textPrimary
                }}
                class="flex items-center justify-between w-full text-lg sm:text-xl font-semibold px-3 py-2 transition-colors cursor-pointer rounded"
                onClick={(e) => {
                    e.stopPropagation();
                    setSettingsActiveTab(SETTINGS_TABS.ACCOUNT);
                    if (isMobile()) setMobileSettingsOpen(!mobileSettingsOpen());
                }}
            >
                <span>{t('profile.account')}</span>
                <UserSVG />
            </button>
            <button type='button'
                style={{
                    background: settingsActiveTab() === SETTINGS_TABS.PASSWORD ? getCurrentTheme().accent : getCurrentTheme().thirdly,
                    color: settingsActiveTab() === SETTINGS_TABS.PASSWORD ? getCurrentTheme().textSecondary : getCurrentTheme().textPrimary
                }}
                class="flex items-center justify-between w-full text-lg sm:text-xl font-semibold px-3 py-2 transition-colors cursor-pointer rounded"
                onClick={(e) => {
                    e.stopPropagation();
                    setSettingsActiveTab(SETTINGS_TABS.PASSWORD);
                    if (isMobile()) setMobileSettingsOpen(!mobileSettingsOpen());
                }}
            >
                <span>{t('profile.password')}</span>
                <SchieldSVG />

            </button>
            <button type='button'
                style={{
                    background: settingsActiveTab() === SETTINGS_TABS.THEMES ? getCurrentTheme().accent : getCurrentTheme().thirdly,
                    color: settingsActiveTab() === SETTINGS_TABS.THEMES ? getCurrentTheme().textSecondary : getCurrentTheme().textPrimary
                }}
                class="flex items-center justify-between w-full text-lg sm:text-xl font-semibold px-3 py-2 transition-colors cursor-pointer rounded"
                onClick={() => {
                    setSettingsActiveTab(SETTINGS_TABS.THEMES);
                    if (isMobile()) setMobileSettingsOpen(!mobileSettingsOpen());
                }}
            >
                <span>{t('profile.themes')}</span>
                <BrushSVG />

            </button>
            <button type='button'
                style={{
                    background: settingsActiveTab() === SETTINGS_TABS.BADGES ? getCurrentTheme().accent : getCurrentTheme().thirdly,
                    color: settingsActiveTab() === SETTINGS_TABS.BADGES ? getCurrentTheme().textSecondary : getCurrentTheme().textPrimary
                }}
                class="flex items-center justify-between w-full text-lg sm:text-xl font-semibold px-3 py-2 transition-colors cursor-pointer rounded"
                onClick={(e) => {
                    e.stopPropagation();
                    setSettingsActiveTab(SETTINGS_TABS.BADGES);
                    if (isMobile()) setMobileSettingsOpen(!mobileSettingsOpen());
                }}
            >
                <span>{t('profile.badges')}</span>
                <TrophySVG />
            </button>


            <button
                onclick={logout}
                disabled={loggingOut()}
                type='button'
                class="flex items-center justify-between w-full text-lg sm:text-xl font-semibold px-3 py-2 transition-colors cursor-pointer rounded mt-auto"

            >
                <span>{t('profile.logout')}</span>

                <PowerSVG />
            </button>
        </div>
    );

    return (
        <div style={{ background: getCurrentTheme().primary, color: getCurrentTheme().textPrimary }}
            class="w-full h-[calc(100vh-70px)] flex items-center justify-center overflow-hidden">

            {/* Mobile & Desktop sidebar */}
            <div
                style={{
                    border: '1px solid ' + getCurrentTheme().border,
                    background: getCurrentTheme().secondary,
                    color: getCurrentTheme().textSecondary,
                }}
                class="flex flex-col items-center justify-center h-[90%] w-full sm:w-[15%] "
            >
                {renderProfileHeader()}
                {renderSideTabButtons()}
            </div>

            {/* Mobile & Desktop content panel */}
            <div
                style={{
                    background: getCurrentTheme().secondary,
                    color: getCurrentTheme().textPrimary,
                    border: '1px solid ' + getCurrentTheme().border
                }}
                class={`flex flex-col items-center justify-center  h-[90%] ${mobileSettingsOpen() ? 'w-full fixed top-0 left-0 z-50 mt-20' : 'hidden sm:flex w-[40%]'}`}
            >
                {mobileSettingsOpen() && (
                    <>

                        {settingsActiveTab() === SETTINGS_TABS.ACCOUNT ? renderAccountTap()
                            : settingsActiveTab() === SETTINGS_TABS.PASSWORD ? renderPasswordTab()
                                : settingsActiveTab() === SETTINGS_TABS.THEMES ? renderThemesTab()
                                    : renderBadgesTab()}
                    </>
                )}

                {!mobileSettingsOpen() && (
                    settingsActiveTab() === SETTINGS_TABS.ACCOUNT
                        ? renderAccountTap()
                        : settingsActiveTab() === SETTINGS_TABS.PASSWORD
                            ? renderPasswordTab()
                            : settingsActiveTab() === SETTINGS_TABS.THEMES
                                ? renderThemesTab()
                                : renderBadgesTab()
                )}
            </div>

        </div >
    );
}