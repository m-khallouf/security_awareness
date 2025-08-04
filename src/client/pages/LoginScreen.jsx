import { createSignal } from 'solid-js';
import LetterGlitch from '../components/ui/LetterGlitch';
import { user, setUser, saveToken } from '../store/auth';
import { useNavigate } from "@solidjs/router";
import { apiService } from '../services/apiService';
import LanguageSwitcher from '../components/ui/LanguageSwitcher';
import { useI18n } from '../context/I18nProvider';

// Constants
const TABS = {
    SIGNIN: "signin",
    SIGNUP: "signup",
};

// Shared CSS classes
const INPUT_CLASSES = "px-4 py-2 bg-black border border-white/30 rounded text-white placeholder-gray-300 focus:outline-none";
const PASSWORD_INPUT_CLASSES = "px-4 py-2 pr-12 bg-black border border-white/30 rounded text-white placeholder-gray-300 focus:outline-none w-full";
const BUTTON_CLASSES = "px-4 py-2 mt-2 bg-[#61b3dc]/70 hover:bg-[#61b3dc] text-black font-bold rounded transition-all cursor-pointer";
const EYE_ICON_CLASSES = "w-[18px] h-[18px] cursor-pointer";

export default function LoginScreen() {
    

    // Form state signals
    const [email, setEmail] = createSignal("");
    const [password, setPassword] = createSignal("");
    const [username, setUsername] = createSignal("");
    const [error, setError] = createSignal(null);
    const [activeTab, setActiveTab] = createSignal(TABS.SIGNIN);
    const [showPassword, setShowPassword] = createSignal(false);
    const [isLoading, setIsLoading] = createSignal(false);

    // Get translation function and language controls
    const { t, lang, syncUserLanguage } = useI18n();
    const navigate = useNavigate();

    // Validation helper
    const validateForm = () => {
        if (!email().trim() || !password().trim()) {
            setError("Email and password cannot be empty.");
            return false;
        }
        
        if (activeTab() === TABS.SIGNUP && !username().trim()) {
            setError("Username cannot be empty.");
            return false;
        }
        
        return true;
    };

    // Common form reset
    const resetForm = () => {
        setError(null);
    };

    // Password toggle component
    const PasswordToggle = () => (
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
    const TextInput = ({ type = "text", placeholder, value, onInput, extraClasses = "" }) => (
        <input
            type={type}
            placeholder={placeholder}
            class={`${INPUT_CLASSES} ${extraClasses}`}
            value={value()}
            onInput={onInput}
        />
    );

    // Password input component
    const PasswordInput = ({ placeholder = "Password" }) => (
        <div class="relative">
            <input
                type={showPassword() ? "text" : "password"}
                placeholder={placeholder}
                class={PASSWORD_INPUT_CLASSES}
                value={password()}
                onInput={e => setPassword(e.target.value)}
            />
            <PasswordToggle />
        </div>
    );

    // Error display component
    const ErrorMessage = () => (
        error() && <p class="text-red-500 text-sm">{error()}</p>
    );

    // Submit button component
    const SubmitButton = ({ children, disabled = false }) => (
        <button 
            type="submit" 
            class={`${BUTTON_CLASSES} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={disabled}
        >
            {children}
        </button>
    );

    // Event handlers
    const handleSignIn = async (e) => {
        e.preventDefault();
        resetForm();

        if (!validateForm()) return;

        try {
            const data = await apiService.login({
                email: email().trim(),
                password: password().trim(),
            });

            saveToken(data.token);
            const userData = data.user || { email: email().trim() };
            setUser(userData);

            // Sync user's language preference
            syncUserLanguage(userData);

            navigate("/");
            console.log("Login successful!");
        } catch (err) {
            setError(err.message);
        }
    };

    const handleSignUp = async (e) => {
        e.preventDefault();
        resetForm();

        if (!validateForm()) return;

        try {
            setIsLoading(true);
            const signupData = {
                username: username().trim(),
                email: email().trim(),
                password: password(),
                language: lang() // Include selected language
            };

            console.log('Signup data:', signupData);

            await apiService.signup(signupData);

            // Clear form and switch to sign in
            setEmail("");
            setPassword("");
            setUsername("");
            setActiveTab(TABS.SIGNIN);
            setError("Account created successfully! Please sign in.");
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleTab = () => {
        setActiveTab(activeTab() === TABS.SIGNIN ? TABS.SIGNUP : TABS.SIGNIN);
    };

    // Form components
    const SignUpForm = () => (
        <form class="flex flex-col gap-4" onSubmit={handleSignUp}>
            <TextInput
                type="email"
                placeholder="Email"
                value={email}
                onInput={e => setEmail(e.target.value)}
            />
            <TextInput
                placeholder="Username"
                value={username}
                onInput={e => setUsername(e.target.value)}
            />

            <LanguageSwitcher />
            <PasswordInput />
            <ErrorMessage />
            <SubmitButton disabled={isLoading()}>
                {isLoading() ? "Creating Account..." : "Sign Up"}
            </SubmitButton>
        </form>
    );

    const SignInForm = () => (
        <form class="flex flex-col gap-4" onSubmit={handleSignIn}>
            <TextInput
                type="email"
                placeholder="Email"
                value={email}
                onInput={e => setEmail(e.target.value)}
            />
            <PasswordInput />
            <ErrorMessage />
            <SubmitButton>Sign In</SubmitButton>
        </form>
    );

    // Tab switching component
    const TabSwitcher = () => {
        const isSignIn = () => activeTab() === TABS.SIGNIN;

        return (
            <div class="mt-6 text-center">
                <p class="mt-4 text-sm text-gray-300">
                    {isSignIn() ? "Don't have an account?" : "Already have an account?"}
                    <span
                        class="text-[#61b3dc] cursor-pointer hover:underline"
                        onClick={toggleTab}
                    >
                        {isSignIn() ? " create one now" : " Login here"}
                    </span>
                </p>
            </div>
        );
    };

    return (
        <div class="relative w-full h-[calc(100vh-70px)] overflow-hidden font-sans">
            {/* Background effect */}
            <LetterGlitch
                glitchSpeed={60}
                glitchColors={['#61b3dc', '#61dca3', '#ffffff']}
                outerVignette={false}
                centerVignette={false}
            />

            <div class="absolute top-1/2 left-1/2 w-[400px] max-w-[90%]  -white rounded-xl backdrop-blur-lg z-50 ">
                <div class="flex items-center justify-center mb-6">
                    <span class="text-3xl font-bold h-12 w-29">
                        {activeTab() === TABS.SIGNUP ? "Sign Up" : "Sign In"}
                    </span>
                </div>

                {activeTab() === TABS.SIGNUP ? <SignUpForm /> : <SignInForm />}

                <TabSwitcher />
            </div>
        </div>
    );
}