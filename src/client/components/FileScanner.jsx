import { createSignal } from "solid-js";
import { apiService } from "../services/apiService";

// Constants
const SCAN_STATUS = {
  IDLE: 'idle',
  SCANNING: 'scanning',
  COMPLETED: 'completed',
  ERROR: 'error'
};

const MAX_FILE_SIZE = 32 * 1024 * 1024; // 32MB
const POLL_INTERVAL = 3000; // 3 seconds

export default function FileScanner({ onStatusChange, onResultChange, onErrorChange }) {
  // File scanning state
  const [fileInput, setFileInput] = createSignal(null);
  const [fileScanStatus, setFileScanStatus] = createSignal(SCAN_STATUS.IDLE);
  const [fileScanResult, setFileScanResult] = createSignal(null);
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

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileInput(file);
      setErrorMessage("");
      onErrorChange?.("");
    }
  };

  // File scanning logic
  const handleFileScan = async () => {
    if (!fileInput()) {
      const error = "Please select a file";
      setErrorMessage(error);
      onErrorChange?.(error);
      return;
    }

    const file = fileInput();
    if (file.size > MAX_FILE_SIZE) {
      const error = "File too large. Maximum size is 32MB.";
      setErrorMessage(error);
      onErrorChange?.(error);
      return;
    }

    try {
      setFileScanStatus(SCAN_STATUS.SCANNING);
      setErrorMessage("");
      setFileScanResult(null);
      onStatusChange?.(SCAN_STATUS.SCANNING);
      onErrorChange?.("");

      const scanResponse = await apiService.submitFileScan(file);
      setCurrentAnalysisId(scanResponse.analysisId);
      pollForFileResults(scanResponse.analysisId);
    } catch (error) {
      console.error("Error scanning file:", error);
      const errorMsg = error.message || "Failed to scan file";
      setErrorMessage(errorMsg);
      setFileScanStatus(SCAN_STATUS.ERROR);
      onStatusChange?.(SCAN_STATUS.ERROR);
      onErrorChange?.(errorMsg);
    }
  };

  const pollForFileResults = (analysisId) => {
    pollInterval = setInterval(async () => {
      try {
        const result = await apiService.getFileScanResult(analysisId);

        if (result.data.attributes.status === SCAN_STATUS.COMPLETED) {
          setFileScanResult(result.data);
          setFileScanStatus(SCAN_STATUS.COMPLETED);
          onStatusChange?.(SCAN_STATUS.COMPLETED);
          onResultChange?.(result.data);
          clearPollInterval();
        } else {
          console.log("File analysis still in progress...");
        }
      } catch (error) {
        console.error("Error polling for file results:", error);
        const errorMsg = "Failed to get scan results";
        setErrorMessage(errorMsg);
        setFileScanStatus(SCAN_STATUS.ERROR);
        onStatusChange?.(SCAN_STATUS.ERROR);
        onErrorChange?.(errorMsg);
        clearPollInterval();
      }
    }, POLL_INTERVAL);
  };

  const reset = () => {
    setFileScanStatus(SCAN_STATUS.IDLE);
    setFileScanResult(null);
    setFileInput(null);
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

  const isScanning = () => fileScanStatus() === SCAN_STATUS.SCANNING;
  const hasFile = () => !!fileInput();
  const isDisabled = () => isScanning() || !hasFile();

  return {
    // State getters
    fileInput, fileScanStatus, fileScanResult, currentAnalysisId, errorMessage, isScanning, hasFile, isDisabled,
    handleFileScan, handleFileSelect, reset, clearPollInterval,
    
    // UI Component
    render: () => (
      <>
        <label class="text-sm text-white/70">Select a file to scan</label>
        <div class="mt-2 mb-4">
          <input
            type="file"
            accept="*"
            onChange={handleFileSelect}
            class="hidden"
            id="file-input"
          />
          <label
            htmlFor="file-input"
            class="w-full px-4 py-2 bg-[#222] border border-[#444] rounded cursor-pointer hover:bg-[#333] transition-colors flex items-center justify-center"
          >
            <span class="text-white/70">
              {hasFile() ? fileInput().name : "Choose File"}
            </span>
          </label>
          {hasFile() && (
            <div class="mt-2 text-xs text-white/50">
              Size: {(fileInput().size / 1024 / 1024).toFixed(2)} MB
            </div>
          )}
        </div>

        {errorMessage() && (
          <p class="text-red-400 text-sm mb-2">{errorMessage()}</p>
        )}

        <button
          onClick={handleFileScan}
          disabled={isDisabled()}
          class={getButtonClassName(isDisabled())}
        >
          {isScanning() ? "Scanning..." : "Scan File"}
        </button>
      </>
    )
  };
}

export { SCAN_STATUS, MAX_FILE_SIZE };
