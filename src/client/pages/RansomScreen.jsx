import { createSignal, onCleanup } from "solid-js";
import ActionButton from "../components/ui/ActionButton";
import { useNavigate } from "@solidjs/router";

const ransomMessage = `All your important documents, pictures, and files are now encrypted.
To restore access, you must pay a ransom.
If you do not pay within 24 hours, your data will be lost forever.`;

export default function RansomScreen(props) {
  const navigate = useNavigate();
  const [typedText, setTypedText] = createSignal("");
  const [showButtons, setShowButtons] = createSignal(false);

  let typeIndex = 0;
  let typeInterval;

  const typeText = () => {
    typeInterval = setInterval(() => {
      setTypedText((prev) => prev + ransomMessage[typeIndex]);
      typeIndex++;
      if (typeIndex >= ransomMessage.length) {
        clearInterval(typeInterval);
        setShowButtons(true);
      }
    }, 30);
  };

  // Start typing on mount
  setTimeout(typeText, 500);

  onCleanup(() => clearInterval(typeInterval));

  return (
    <div class="w-full h-[calc(100vh-70px)] bg-black flex flex-col items-center justify-center p-8 animate-fadeIn text-white font-mono">
      <h1 class="text-4xl text-red-500 mb-4 glitch relative z-10">YOUR FILES HAVE BEEN ENCRYPTED</h1>
      <p class="text-center max-w-xl text-gray-300 text-lg mb-6 whitespace-pre-line text-left">
        {typedText()}
      </p>

      {showButtons() && (
        <div class="flex gap-6 mt-6 animate-fadeInSlow">
          <ActionButton variant="red" onClick={()=> navigate("/?value=ransom")}>Try Again</ActionButton>
        </div>
      )}
    </div>
  );
}
