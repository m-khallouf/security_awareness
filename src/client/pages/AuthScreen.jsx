import { createSignal } from "solid-js";
import LetterGlitch from '../components/ui/LetterGlitch';
import SignInScreen from './SignInScreen';
import SignUpScreen from './SignUpScreen';

// Constants
const TABS = {
    SIGNIN: "signin",
    SIGNUP: "signup",
};

export default function AuthScreen() {
    const [activeTab, setActiveTab] = createSignal(TABS.SIGNIN);

    const switchToSignUp = () => setActiveTab(TABS.SIGNUP);
    const switchToSignIn = () => setActiveTab(TABS.SIGNIN);

    return (
        <div class="relative w-full h-[calc(100vh-70px)] overflow-hidden font-sans">
            {/* Background effect */}
            <LetterGlitch
                glitchSpeed={60}
                glitchColors={['#61b3dc', '#61dca3', '#ffffff']}
                outerVignette={false}
                centerVignette={false}
            />

            <div class="absolute top-1/2 left-1/2 w-[400px] max-w-[90%] p-8 rounded-xl backdrop-blur-lg z-50 transform -translate-x-1/2 -translate-y-1/2 text-white ">
                {activeTab() === TABS.SIGNUP ? 
                    <SignUpScreen onSwitchToSignIn={switchToSignIn} /> : 
                    <SignInScreen onSwitchToSignUp={switchToSignUp} />
                }
            </div>
        </div>
    );
}