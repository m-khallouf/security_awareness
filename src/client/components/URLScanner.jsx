import { createSignal } from "solid-js";
import { apiService } from "../services/apiService";

// Constants
const SCAN_STATUS = {
  IDLE: 'idle',
  SCANNING: 'scanning',
  COMPLETED: 'completed',
  ERROR: 'error'
};

const POLL_INTERVAL = 3000; // 3 seconds

export default function URLScanner({ onStatusChange, onResultChange, onErrorChange }) {
  // URL scanning state
  const [urlInput, setUrlInput] = createSignal("");
  const [scanStatus, setScanStatus] = createSignal(SCAN_STATUS.IDLE);
  const [scanResult, setScanResult] = createSignal(null);
  const [currentAnalysisId, setCurrentAnalysisId] = createSignal(null);
  const [errorMessage, setErrorMessage] = createSignal("");

  let pollInterval = null;

  // Utility functions
  const clearPollInterval = () => {
    if (pollInterval) {
      clearInterval(pollInterval);
      pollInterval = null;
    }
  };

  // URL scanning logic
  const handleUrlScan = async () => {
    const url = urlInput().trim();
    if (!url) {
      const error = "Please enter a URL";
      setErrorMessage(error);
      onErrorChange?.(error);
      return;
    }

    try {
      setScanStatus(SCAN_STATUS.SCANNING);
      setErrorMessage("");
      setScanResult(null);
      onStatusChange?.(SCAN_STATUS.SCANNING);
      onErrorChange?.("");

      // Try immediate reputation lookup first
      try {
        const reputationResult = await apiService.getUrlReputation(url);
        setScanResult(reputationResult.data);
        setScanStatus(SCAN_STATUS.COMPLETED);
        onStatusChange?.(SCAN_STATUS.COMPLETED);
        onResultChange?.(reputationResult.data);
        return;
      } catch (reputationError) {
        if (reputationError.message.includes("not found")) {
          console.log("URL not in database, submitting for scanning...");
        } else {
          throw reputationError;
        }
      }

      // Submit for new scan
      const scanResponse = await apiService.submitUrlScan(url);
      setCurrentAnalysisId(scanResponse.analysisId);
      pollForResults(scanResponse.analysisId);
    } catch (error) {
      console.error("Error scanning URL:", error);
      const errorMsg = error.message || "Failed to scan URL";
      setErrorMessage(errorMsg);
      setScanStatus(SCAN_STATUS.ERROR);
      onStatusChange?.(SCAN_STATUS.ERROR);
      onErrorChange?.(errorMsg);
    }
  };

  const pollForResults = (analysisId) => {
    pollInterval = setInterval(async () => {
      try {
        const result = await apiService.getScanResult(analysisId);

        if (result.status === SCAN_STATUS.COMPLETED) {
          setScanResult(result.data);
          setScanStatus(SCAN_STATUS.COMPLETED);
          onStatusChange?.(SCAN_STATUS.COMPLETED);
          onResultChange?.(result.data);
          clearPollInterval();
        } else if (result.status === "queued") {
          console.log("Analysis still in progress...");
        }
      } catch (error) {
        console.error("Error polling for results:", error);
        const errorMsg = "Failed to get scan results";
        setErrorMessage(errorMsg);
        setScanStatus(SCAN_STATUS.ERROR);
        onStatusChange?.(SCAN_STATUS.ERROR);
        onErrorChange?.(errorMsg);
        clearPollInterval();
      }
    }, POLL_INTERVAL);
  };

  const reset = () => {
    setScanStatus(SCAN_STATUS.IDLE);
    setScanResult(null);
    setUrlInput("");
    setErrorMessage("");
    clearPollInterval();
    onStatusChange?.(SCAN_STATUS.IDLE);
    onResultChange?.(null);
    onErrorChange?.("");
  };

  const getButtonClassName = (isDisabled) => {
    const baseClass = "w-full py-2 rounded-lg font-semibold tracking-wide transition";
    const disabledClass = "bg-gray-600 text-white/60 cursor-not-allowed";
    const enabledClass = "bg-cyan-500 hover:bg-cyan-600 text-black cursor-pointer";
    
    return `${baseClass} ${isDisabled ? disabledClass : enabledClass}`;
  };

  const isScanning = () => scanStatus() === SCAN_STATUS.SCANNING;

  return {
    urlInput, scanStatus, scanResult, currentAnalysisId, errorMessage, isScanning,
    handleUrlScan, reset, clearPollInterval,
    
    // UI Component
    render: () => (
      <>
        <label className="text-sm text-white/70">Enter a URL to scan</label>
        <input
          type="text"
          className="w-full mt-2 mb-4 px-4 py-2 bg-[#222] border border-[#444] rounded focus:outline-none focus:ring-2 focus:ring-cyan-500"
          placeholder="https://example.com"
          value={urlInput()}
          onInput={(e) => setUrlInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !isScanning() && handleUrlScan()}
        />

        {errorMessage() && (
          <p className="text-red-400 text-sm mb-2">{errorMessage()}</p>
        )}

        <button
          onClick={handleUrlScan}
          disabled={isScanning()}
          className={getButtonClassName(isScanning())}
        >
          {isScanning() ? "Scanning..." : "Scan URL"}
        </button>
      </>
    )
  };
}

export { SCAN_STATUS };
