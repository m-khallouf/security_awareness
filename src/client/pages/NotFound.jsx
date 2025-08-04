import LetterGlitch from "../components/ui/LetterGlitch";

export default function NotFound() {
    return(
        <div class="bg-black w-full min-h-[calc(100vh-70px)] text-white relative overflow-hidden">
            {/* Background Glitch Effect */}
            <LetterGlitch 
                glitchSpeed={60} 
                glitchColors={['#61b3dc', '#61dca3', '#ffffff']} 
                outerVignette={true} 
                centerVignette={false}
            />

            <div class="absolute top-1/2 left-1/2 w-[450px] max-w-[90%] h-[auto] px-6 py-10 bg-white/10 border border-white/20 rounded-2xl backdrop-blur-md z-50 transform -translate-x-1/2 -translate-y-1/2 text-center shadow-2xl">
                <h1 class="text-6xl font-bold mb-4 text-[#61dca3] tracking-widest">404</h1>
                <p class="text-lg mb-6">Oops. Looks like you're trying to hack the Matrix.</p>
                <p class="text-sm text-gray-300 italic mb-4">Unfortunately, Neo isn’t here... just this lonely page.</p>

                <button
                    class="mt-2 px-4 py-2 bg-[#61b3dc]/70 hover:bg-[#61b3dc] text-black font-bold rounded transition-all cursor-pointer"
                    onclick={() => window.location.href = '/'}
                >
                    Go back before the agents find you 🕶️
                </button>

                <div class="mt-6 text-xs text-gray-400 animate-pulse">Error code: [REDACTED] - Glitching in progress…</div>
            </div>
        </div>
    );
}