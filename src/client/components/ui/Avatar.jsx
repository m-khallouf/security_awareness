import { createMemo } from 'solid-js';

// Avatar component that handles both custom images and default letter avatars
export default function Avatar({ 
    user, 
    size = "h-10 w-10", 
    textSize = "text-sm",
    className = "",
    onClick
}) {
    // Determine if avatar is a default letter avatar
    const isDefaultAvatar = createMemo(() => {
        return user?.avatar && user.avatar.startsWith('default:');
    });

    // Get the letter for default avatar
    const getAvatarLetter = createMemo(() => {
        if (isDefaultAvatar()) {
            return user.avatar.replace('default:', '');
        }
        return user?.email?.charAt(0).toUpperCase() || '?';
    });

    // Generate a consistent color based on the user's email
    const getAvatarColor = createMemo(() => {
        if (!user?.email) return 'bg-gray-300';
        
        const colors = ['bg-blue-500','bg-green-500', 'bg-purple-500','bg-red-500','bg-yellow-500','bg-indigo-500','bg-pink-500','bg-teal-500'];
        let hash = 0;
        for (let i = 0; i < user.email.length; i++) {
            hash = user.email.charCodeAt(i) + ((hash << 5) - hash);
        }
        const index = Math.abs(hash) % colors.length;
        return colors[index];
    });

    return (
        <div 
            class={`${size} rounded-full flex items-center justify-center overflow-hidden ${className} ${onClick ? 'cursor-pointer' : ''}`}
            onClick={onClick}
        >
            {user?.avatar && !isDefaultAvatar() ? (
                <img 
                    src={user.avatar} 
                    alt={`${user.username || user.email}'s avatar`} 
                    class="w-full h-full object-cover"
                />
            ) : (
                <div class={`w-full h-full ${getAvatarColor()} flex items-center justify-center`}>
                    <span class={`text-white font-medium ${textSize}`}>
                        {getAvatarLetter()}
                    </span>
                </div>
            )}
        </div>
    );
}
