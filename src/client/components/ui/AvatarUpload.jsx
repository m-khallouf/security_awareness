import { createSignal, createEffect } from 'solid-js';
import { useUser } from '../../context/UserProvider';
import { apiService } from '../../services/apiService';
import Avatar from './Avatar';

import { getCurrentTheme } from '../../context/Themes';
import { UploadSVG } from './SVGs';

// Constants
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

// Profile Avatar Component for upload functionality
const ProfileAvatar = ({ profileImage, uploading, onImageClick, currentUser, t }) => (
    <div class="relative">
        <div
            class="w-25 h-25 cursor-pointer overflow-hidden relative"
            onClick={onImageClick}
        >
            {uploading() && (
                <div class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10 rounded-full">
                    <div class="text-white text-xs">{t ? t('common.saving') : 'Saving...'}</div>
                </div>
            )}

            {/* Use the new Avatar component but with custom avatar if available */}
            {profileImage() && !profileImage().startsWith('default:') ? (
                <div class="w-25 h-25 rounded-full overflow-hidden">
                    <img class="w-full h-full object-cover" src={profileImage()} alt="Profile" />
                </div>
            ) : (
                <Avatar
                    user={currentUser}
                    size="w-25 h-25"
                    textSize="text-2xl"
                />
            )}
        </div>
    </div>
);

export default function AvatarUpload({ t, showUpdateButton = true, containerClass = "flex flex-col items-center justify-center h-60 col-span-1 space-y-9"}) {
    
    const { user, setUser } = useUser();

    // Local state for avatar management
    const [profileImage, setProfileImage] = createSignal(null);
    const [uploading, setUploading] = createSignal(false);

    // Initialize profile image from user data
    createEffect(() => {
        const currentUser = user();
        if (currentUser?.avatar) {
            setProfileImage(currentUser.avatar);
        }
    });

    let fileInputRef;

    const handleImageClick = () => {
        fileInputRef.click();
    };

    const handleAvatarUpdate = async (avatarData) => {
        try {
            setUploading(true);

            // Update the profile image locally first for immediate feedback
            setProfileImage(avatarData);
            await apiService.updateAvatar(avatarData);

            // Update the user object with the new avatar
            const currentUser = user();
            if (currentUser) {
                setUser({ ...currentUser, avatar: avatarData });
            }

            console.log('Avatar updated successfully');
        } catch (error) {
            console.error('Error updating avatar:', error);

            // Revert the profile image on error
            const currentUser = user();
            setProfileImage(currentUser?.avatar || null);

            alert(t ? t('profile.avatarUpdateError') || 'Failed to update avatar. Please try again.' : 'Failed to update avatar. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        // Validate file size
        if (file.size > MAX_FILE_SIZE) {
            alert(t ? t('profile.fileSizeError') || 'File size must be less than 5MB' : 'File size must be less than 5MB');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const avatarData = e.target.result;
            handleAvatarUpdate(avatarData);
        };
        reader.readAsDataURL(file);
    };

    return (
        <div class={containerClass}>
            <ProfileAvatar
                profileImage={profileImage}
                uploading={uploading}
                currentUser={user()}
                t={t}
            />

            {showUpdateButton && (
                <div style={{ color: getCurrentTheme().textPrimary }} class='flex items-center w-40 h-10 border border-gray-300 rounded-lg space-x-2 p-2 cursor-pointer' onClick={handleImageClick}>
                    <UploadSVG />
                    <p style={{ color: getCurrentTheme().textPrimary }}>{t ? t('change avater') : 'update avatar'}</p>
                </div>
            )}

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style="display: none;"
                onChange={handleFileChange}
            />
        </div>
    );
}
