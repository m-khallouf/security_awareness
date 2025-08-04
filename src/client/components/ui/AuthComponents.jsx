// Shared CSS classes for authentication components
export const INPUT_CLASSES = "px-4 py-2 bg-black rounded text-white placeholder-gray-300 focus:outline-none";
export const PASSWORD_INPUT_CLASSES = "px-4 py-2 pr-12 bg-black  rounded text-white placeholder-gray-300 focus:outline-none w-full";
export const BUTTON_CLASSES = "px-4 py-2 mt-2 bg-[#61b3dc] hover:bg-[#61b3dc] text-black font-bold rounded transition-all cursor-pointer";
export const EYE_ICON_CLASSES = "w-[18px] h-[18px] cursor-pointer";

// Password toggle component
export const PasswordToggle = ({ showPassword, setShowPassword }) => (
    <button
        type="button"
        class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
        onClick={() => setShowPassword(!showPassword())}
    >
        {showPassword() ? (
            <img class={EYE_ICON_CLASSES} src="/assets/openEyeIcon.png" alt="Hide password" />
        ) : (
            <img class={EYE_ICON_CLASSES} src="/assets/closedEyeIcon.png" alt="Show password" />
        )}
    </button>
);

// Reusable input component
export const TextInput = ({ type = "text", placeholder, value, onInput, extraClasses = "" }) => (
    <input
        type={type}
        placeholder={placeholder}
        class={`${INPUT_CLASSES} ${extraClasses}`}
        value={value()}
        onInput={onInput}
    />
);

// Password input component
export const PasswordInput = ({ placeholder = "Password", password, setPassword, showPassword, PasswordToggleComponent }) => (
    <div class="relative">
        <input
            type={showPassword() ? "text" : "password"}
            placeholder={placeholder}
            class={PASSWORD_INPUT_CLASSES}
            value={password()}
            onInput={e => setPassword(e.target.value)}
        />
        <PasswordToggleComponent />
    </div>
);

// Error display component
export const ErrorMessage = ({ error }) => {
  return (
    <div>
      {error() && <p class="text-red-500 text-sm">{error()}</p>}
    </div>
  );
};


// Submit button component
export const SubmitButton = ({ children, disabled = false }) => (
    <button 
        type="submit" 
        class={`${BUTTON_CLASSES} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        disabled={disabled}
    >
        {children}
    </button>
);
