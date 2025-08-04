import {PhishingSection, MalwareSection, PasswordSection, PhysicalSecuritySection} from '../components/sections';

import { getCurrentTheme } from "../context/Themes";

export default function QuizScreen() {
  return (
    <div
      class=" w-full min-h-[calc(100vh-70px)]"
      style={{ background: getCurrentTheme().primary, color: getCurrentTheme().textPrimary }}
    >
      <PhishingSection />
      <MalwareSection />
      <PasswordSection />
      <PhysicalSecuritySection />
    </div>
  );
}
