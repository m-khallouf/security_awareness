import { createSignal } from "solid-js";

export default function SessionHijacking() {
  const [step, setStep] = createSignal(0);
  const [result, setResult] = createSignal("");

  const next = (choice) => {
    if (choice === "secure") {
      setResult("✅ Session was encrypted over HTTPS. No hijacking possible.");
    } else {
      setResult("💣 Session token stolen via unencrypted HTTP. Attacker logged in as you.");
    }
    setStep(99); // Always go to result
  };

  return (
    <div class="min-h-screen bg-gray-950 text-white p-8">
      <h1 class="text-3xl font-bold text-blue-400 mb-4">🌐 Session Hijacking Simulation</h1>

      {step() === 0 && (
        <>
          <p>You're logging into your bank account from a public café Wi-Fi.</p>
          <p class="mt-2">Which connection are you using?</p>
          <div class="mt-4 space-x-4">
            <button class="bg-red-600 px-4 py-2 rounded" onClick={() => next("insecure")}>Unsecure HTTP</button>
            <button class="bg-green-600 px-4 py-2 rounded" onClick={() => next("secure")}>Secure HTTPS</button>
          </div>
        </>
      )}

      {step() === 99 && (
        <div class="mt-6 bg-neutral-800 p-6 rounded-xl">
          <p class="text-lg text-yellow-300">{result()}</p>
          <h3 class="mt-4 text-green-300 font-bold">🔐 How to Avoid Session Hijacking:</h3>
          <ul class="list-disc list-inside mt-2">
            <li>Always use HTTPS (look for the lock icon in browser)</li>
            <li>Never log in to sensitive accounts on public Wi-Fi without VPN</li>
            <li>Logout and clear cookies after using shared machines</li>
            <li>Use browsers that isolate sessions securely (like Firefox containers)</li>
          </ul>
        </div>
      )}
    </div>
  );
}
