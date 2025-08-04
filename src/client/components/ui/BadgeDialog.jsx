import { createSignal, Show } from 'solid-js';

export default function BadgeDialog(props) {
  const { isOpen, onClose, badge } = props;

  // Test badge data for design testing
  const testBadge = () => badge() || {
    display_name: "Test Master Badge",
    description: "This is a test badge for design purposes",
    image_path: "/assets/phishingIcon.png"
  };


  return (
    <Show when={isOpen()}>
      <div class="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
        <div class="bg-gray-800 p-8 rounded-xl max-w-md w-full mx-4 relative overflow-hidden">          
          {/* Close button */}
          <button
            onClick={onClose}
            class="absolute top-4 right-4 text-white hover:text-gray-200 text-2xl font-bold cursor-pointer"
          >
            ×
          </button>

          {/* Content */}
          <div class="text-center relative z-10">
            <div class="mb-6">
              <h2 class="text-3xl font-bold text-white mb-2">🎉 Congratulations! 🎉</h2>
              <p class="text-yellow-100 text-lg">You've earned a new badge!</p>
            </div>

            {/* Badge Image */}
            <div class="mb-6 flex justify-center">
              <div class="relative">
                <div class="absolute inset-0 bg-white rounded-full blur-lg opacity-50 animate-pulse"></div>
                <img
                  src={testBadge()?.image_path}
                  alt={testBadge()?.display_name}
                  class="relative w-24 h-24 rounded-full border-4 border-white shadow-2xl"
                />
                <div class="absolute -top-2 -right-2 text-2xl animate-bounce">🏆</div>
              </div>
            </div>

            {/* Badge Info */}
            <div class="mb-6">
              <h3 class="text-2xl font-bold text-white mb-2">{badge()?.display_name}</h3>
              <p class="text-yellow-100">{badge()?.description}</p>
            </div>

            {/* Action Buttons */}
            <div class="flex gap-4 justify-center">
              <a
                href="/profile"
                class="px-6 py-3 bg-white text-orange-600 rounded-lg hover:bg-gray-100 transition-all duration-200 font-semibold no-underline cursor-pointer"
                onClick={onClose}
              >
                View All Badges
              </a>
            </div>
          </div>
        </div>
      </div>
    </Show>
  );
}
