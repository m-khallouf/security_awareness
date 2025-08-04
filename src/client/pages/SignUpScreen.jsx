import { createSignal } from 'solid-js';
import { useI18n } from '../context/I18nProvider';
import { apiService } from '../services/apiService';
import { TextInput, PasswordInput, ErrorMessage, SubmitButton, PasswordToggle } from '../components/ui/AuthComponents';

export default function SignUpScreen({ onSwitchToSignIn }) {
    // Form state signals
    const [email, setEmail] = createSignal("");
    const [password, setPassword] = createSignal("");
    const [username, setUsername] = createSignal("");
    const [error, setError] = createSignal(null);
    const [showPassword, setShowPassword] = createSignal(false);
    const [isLoading, setIsLoading] = createSignal(false);

    // Get translation function and language controls
    const { t, lang } = useI18n();

    // Validation helper
    const validateForm = () => {
        if (!email().trim() || !password().trim()) {
            setError("Email and password cannot be empty.");
            return false;
        }
        
        if (!username().trim()) {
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
                language: lang()
            };

            console.log('Signup data:', signupData);

            await apiService.signup(signupData);

            // Clear form and switch to sign in
            setEmail("");
            setPassword("");
            setUsername("");
            setError("Account created successfully! Please sign in.");
            
            // Switch to sign in after a short delay to show success message
            setTimeout(() => {
                onSwitchToSignIn();
            }, 2000);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div class="w-full">
            <div class="flex items-center justify-center mb-6">
                <span class="text-3xl font-bold h-12 w-29">Sign Up</span>
            </div>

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

                <PasswordInputComponent />
                <ErrorMessage error={error} />
                <SubmitButton disabled={isLoading()}>
                    {isLoading() ? "Creating Account..." : "Sign Up"}
                </SubmitButton>
            </form>

            <div class="mt-6 text-center">
                <p class="mt-4 text-sm text-gray-300">
                    Already have an account?
                    <span
                        class="text-[#61b3dc] cursor-pointer hover:underline"
                        onClick={onSwitchToSignIn}
                    >
                        {" "}Login here
                    </span>
                </p>
            </div>
        </div>
    );
}
