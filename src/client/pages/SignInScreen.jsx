import { createSignal } from 'solid-js';
import { useNavigate } from "@solidjs/router";
import { useI18n } from '../context/I18nProvider';
import { useUser } from '../context/UserProvider';
import { apiService } from '../services/apiService';
import { 
    TextInput, 
    PasswordInput, 
    ErrorMessage, 
    SubmitButton, 
    PasswordToggle 
} from '../components/ui/AuthComponents';

export default function SignInScreen({ onSwitchToSignUp }) {
    // Form state signals
    const [email, setEmail] = createSignal("");
    const [password, setPassword] = createSignal("");
    const [error, setError] = createSignal(null);
    const [showPassword, setShowPassword] = createSignal(false);

    // Get translation function and language controls
    const { t, syncUserLanguage } = useI18n();
    const { login } = useUser(); // Use UserProvider's login function
    const navigate = useNavigate();

    // Validation helper
    const validateForm = () => {
        if (!email().trim() || !password().trim()) {
            setError("Email and password cannot be empty.");
            return false;
        }
        return true;
    };

    // Common form reset
    const resetForm = () => {
        setError(null);
    };

    // Password toggle component
    const PasswordToggleComponent = () => (
        <PasswordToggle showPassword={showPassword} setShowPassword={setShowPassword} />
    );

    // Password input component
    const PasswordInputComponent = ({ placeholder = "Password" }) => (
        <PasswordInput 
            placeholder={placeholder}
            password={password}
            setPassword={setPassword}
            showPassword={showPassword}
            PasswordToggleComponent={PasswordToggleComponent}
        />
    );

    // Event handlers
    const handleSignIn = async (e) => {
        e.preventDefault();
        resetForm();

        if (!validateForm()) return;

        try {
            
            const data = await login(email().trim(), password().trim());

            // Sync user's language preference
            syncUserLanguage(data.user);

            navigate("/");
            console.log("Login successful!");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div class="w-full">
            <div class="flex items-center justify-center mb-6">
                <span class="text-3xl font-bold h-12 w-29">Sign In</span>
            </div>

            <form class="flex flex-col gap-4" onSubmit={handleSignIn}>
                <TextInput
                    type="email"
                    placeholder="Email"
                    value={email}
                    onInput={e => setEmail(e.target.value)}
                />
                <PasswordInputComponent />
                

                <ErrorMessage error={error} />
                <SubmitButton>Sign In</SubmitButton>
            </form>

            <div class="mt-6 text-center">
                <p class="mt-4 text-sm text-gray-300">
                    Don't have an account?
                    <span
                        class="text-[#61b3dc] cursor-pointer hover:underline"
                        onClick={onSwitchToSignUp}
                    >
                        {" "}create one now
                    </span>
                </p>
            </div>
        </div>
    );
}
