import { createSignal, onMount } from 'solid-js';
import { useUser } from '../context/UserProvider';
import { apiService } from '../services/apiService';
import Avatar from '../components/ui/Avatar';
import { isDark, persistTheme, getCurrentTheme } from '../context/Themes.jsx';
import { RightArrowSVG } from '../components/ui/SVGs.jsx';

import { useI18n } from '../context/I18nProvider.jsx';


export default function ManageScreen() {
    const { user } = useUser();
    const [users, setUsers] = createSignal([]);
    const [loading, setLoading] = createSignal(true);
    const [error, setError] = createSignal('');
    const [isMobile, setIsMobile] = createSignal(window.innerWidth <= 768);
    const [selectedUser, setSelectedUser] = createSignal(null);

    const { t } = useI18n();

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError('');
            const currentUserTest = await apiService.getCurrentUser();
            const data = await apiService.getAllUsers();
            setUsers(data.users);
        } catch (err) {
            setError(`${err.message} - Check backend authentication middleware`);
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            await apiService.deleteUser(userId);
            fetchUsers();
        } catch (err) {
            setError(err.message);
        }
    };

    onMount(() => {
        const currentUser = user();
        if (!currentUser) {
            setError('You must be logged in to view this page');
            setLoading(false);
            return;
        }

        if (currentUser.role !== 'admin') {
            setError('You do not have permission to access this page');
            setLoading(false);
            return;
        }

        fetchUsers();

        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    });

    return (
        <div style={{ background: getCurrentTheme().primary }} class="min-h-screen p-8">
            <div class="max-w-6xl mx-auto">
                <div style={{ background: getCurrentTheme().secondary }} class="rounded-lg shadow-lg p-6">
                    <h1 style={{ color: getCurrentTheme().textPrimary }} class="sm:text-4xl font-bold mb-2">
                        {t('manage.title')}
                    </h1>
                    <p style={{ color: getCurrentTheme().textPrimary }} class="sm:text-lg mb-6">
                        {t('manage.description')}
                    </p>

                    {loading() && (
                        <div class="flex items-center justify-center py-8">
                            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                            <span class="ml-2 text-gray-600"> {t("common.loading")}</span>
                        </div>
                    )}

                    {error() && (
                        <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                            <p class="font-bold">{t("manage.error")} </p>
                            <p>{error()}</p>
                        </div>
                    )}

                    {!loading() && !error() && (
                        <>
                            {isMobile() ? (
                                <div class="space-y-4">
                                    {users().map((userItem, index) => (
                                        <div
                                            key={index}
                                            class="p-4 rounded-lg shadow-md cursor-pointer bg-white hover:bg-gray-100 transition"
                                            onClick={(e) => {
                                                console.log("Card clicked", userItem);
                                                e.stopPropagation();
                                                setSelectedUser(userItem)
                                            }}
                                            
                                        >
                                            <div class="flex items-center space-x-4 ">
                                                <Avatar user={userItem} size="h-12 w-12" />
                                                <div>
                                                    <p style={{ color: getCurrentTheme().textSecondary }}  class="text-sm font-semibold">{userItem.email}</p>
                                                    <p style={{ color: getCurrentTheme().textSecondary }}  class="text-xs">{userItem.role}</p>
                                                </div>
                                            </div>
                                        </div>

                                    ))}

                                    {selectedUser() && (
                                        <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                                            <div class="bg-white p-6 rounded-lg max-w-sm w-full relative">
                                                <button
                                                    onclick={() => setSelectedUser(null)}
                                                    class="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
                                                >
                                                    ✕
                                                </button>
                                                <div class="flex items-center space-x-4 mb-4">
                                                    <Avatar user={selectedUser()} size="h-14 w-14" />
                                                    <div>
                                                        <p style={{ color: getCurrentTheme().textPrimary }} class="text-lg font-bold">{selectedUser().email}</p>
                                                        <p style={{ color: getCurrentTheme().textPrimary }} class="text-sm">{selectedUser().role}</p>
                                                    </div>
                                                </div>
                                                <p class="text-sm mb-4">Score: {selectedUser().score || 0}</p>
                                                <div class="mt-4 flex justify-end space-x-2">
                                                    <button class="bg-blue-500 text-white px-4 py-2 rounded">
                                                        Edit
                                                    </button>
                                                    <button
                                                        class="bg-red-500 text-white px-4 py-2 rounded"
                                                        onclick={() => {
                                                            deleteUser(selectedUser().id);
                                                            setSelectedUser(null);
                                                        }}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div class="overflow-x-auto">
                                    <table class="min-w-full border border-gray-200 rounded-lg">
                                        <thead style={{ background: getCurrentTheme().accent }} class="bg-gray-50">
                                            <tr>
                                                {[
                                                    t("manage.tableHeader.avatar"),
                                                    t("manage.tableHeader.email"),
                                                    t("manage.tableHeader.role"),
                                                    t("manage.tableHeader.score"),
                                                    t("manage.tableHeader.actions")
                                                ].map((col, idx) => (
                                                    <th
                                                        key={idx}
                                                        style={{ color: getCurrentTheme().textPrimary }}
                                                        class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                                                    >
                                                        {col}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody
                                            style={{ background: getCurrentTheme().primary }}
                                            class="divide-y divide-gray-200"
                                        >
                                            {users().map((userItem, index) => {
                                                const currentUser = user();
                                                const isCurrentUser = currentUser && userItem.email === currentUser.email;
                                                return (
                                                    <tr key={index}>
                                                        <td class="px-6 py-4 whitespace-nowrap">
                                                            <Avatar user={userItem} size="h-10 w-10" />
                                                        </td>
                                                        <td
                                                            style={{ color: getCurrentTheme().textPrimary }}
                                                            class="px-6 py-4 whitespace-nowrap text-sm"
                                                        >
                                                            {userItem.email}
                                                        </td>
                                                        <td class="px-6 py-4 whitespace-nowrap">
                                                            <span
                                                                style={{ color: getCurrentTheme().textPrimary }}
                                                                class="px-2 inline-flex text-xs font-semibold"
                                                            >
                                                                {userItem.role}
                                                            </span>
                                                        </td>
                                                        <td
                                                            style={{ color: getCurrentTheme().textPrimary }}
                                                            class="px-6 py-4 whitespace-nowrap text-sm"
                                                        >
                                                            {userItem.score || 0}
                                                        </td>
                                                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                            <button class="text-blue-600 hover:text-blue-900 mr-3">
                                                                {t("manage.edit")}
                                                            </button>
                                                            {!isCurrentUser && (
                                                                <button
                                                                    onclick={() => deleteUser(userItem.id)}
                                                                    class="text-red-600 hover:text-red-900"
                                                                >
                                                                    {t("manage.delete")}
                                                                </button>
                                                            )}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {users().length === 0 && (
                                <div class="text-center py-8 text-gray-500"> {t("manage.error")}</div>
                            )}
                        </>
                    )}

                    <div class="mt-6 flex justify-between items-center">
                        <div style={{ color: getCurrentTheme().textPrimary }} class="text-sm">
                            {t("manage.totalUsers")} {users().length}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
