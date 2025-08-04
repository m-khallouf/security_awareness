import { createSignal, onCleanup, onMount } from "solid-js";
import URLScanner, { SCAN_STATUS } from "../components/URLScanner";
import FileScanner from "../components/FileScanner";
import { formatScanResult, formatFileScanResult } from "../utils/scanResultUtils";
import { getCurrentTheme } from "../context/Themes";

// Constants
const TABS = {
  URL: 'url',
  FILE: 'file'
};

export default function URLScreen() {
  // State management
  const [activeTab, setActiveTab] = createSignal(TABS.URL);
  const [errorMessage, setErrorMessage] = createSignal("");

  // URL scanning state
  const [urlScanStatus, setUrlScanStatus] = createSignal(SCAN_STATUS.IDLE);
  const [urlScanResult, setUrlScanResult] = createSignal(null);

  // File scanning state
  const [fileScanStatus, setFileScanStatus] = createSignal(SCAN_STATUS.IDLE);
  const [fileScanResult, setFileScanResult] = createSignal(null);

  const [isMobile, setIsMobile] = createSignal(false);

  // Check screen size and update mobile state
  const checkMobileSize = () => {
    setIsMobile(window.innerWidth < 768); // md breakpoint
  };

  onMount(() => {
    // Initial check
    checkMobileSize();

    // Add resize listener
    window.addEventListener('resize', checkMobileSize);
  });

  // Initialize scanners
  const urlScanner = URLScanner({
    onStatusChange: setUrlScanStatus,
    onResultChange: setUrlScanResult,
    onErrorChange: setErrorMessage
  });

  const fileScanner = FileScanner({
    onStatusChange: setFileScanStatus,
    onResultChange: setFileScanResult,
    onErrorChange: setErrorMessage
  });

  // Utility functions
  const resetTabState = (tab) => {
    setErrorMessage("");
    if (tab === TABS.URL) {
      fileScanner.reset();
    } else {
      urlScanner.reset();
    }
  };

  // Event handlers
  const handleTabClick = (tab) => {
    setActiveTab(tab);
    resetTabState(tab);
  };

  // Cleanup polling and event listeners on component unmount
  onCleanup(() => {
    urlScanner.clearPollInterval();
    fileScanner.clearPollInterval();
    window.removeEventListener('resize', checkMobileSize);
  });

  // UI rendering functions
  const renderTabContent = () => {
    return activeTab() === TABS.URL ? urlScanner.render() : fileScanner.render();
  };

  const renderLeftPanel = () => (
    <div style={{ background: getCurrentTheme().secondary }} class={`p-6  border-r border-[#2a2a2a] flex flex-col justify-between ${isMobile() ? "w-full border-r-0 border-b" : "w-1/2"
      }`}>
      <div>
        <h2 style={{ color: getCurrentTheme().accent }} class="text-2xl font-bold mb-4">CyberScan</h2>

        <div class="flex space-x-4 mb-4">
          {["file", "url"].map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabClick(tab)}
              style={
                activeTab() === tab
                  ? { background: getCurrentTheme().accent, color: getCurrentTheme().textPrimary }
                  : { background: getCurrentTheme().primary, color: getCurrentTheme().textPrimary }
              }
              class="px-4 py-2 rounded-lg text-sm font-semibold tracking-wider uppercase cursor-pointer"
            >
              {tab}
            </button>
          ))}
        </div>

        {renderTabContent()}
      </div>

      <p style={{color: getCurrentTheme().textPrimary}} class="text-xs mt-8">
        Powered by VirusTotal API
      </p>
    </div>
  );

  const renderIdleState = () => (
    <div style={{color: getCurrentTheme().textSecondary}} class="text-center">
    </div>
  );

  const renderScanningState = () => (
    <div class="text-cyan-300 text-center">
      <p class="text-lg font-semibold mb-2">
        {activeTab() === TABS.URL
          ? (urlScanner.currentAnalysisId() ? "Analyzing URL..." : "Submitting URL...")
          : "Analyzing file..."
        }
      </p>
      <div class="w-full h-2 bg-[#333] rounded-full overflow-hidden">
        <div class="h-full w-1/2 bg-cyan-500 animate-pulse"></div>
      </div>
    </div>
  );

  const renderLimitedDataResult = () => (
    <div class="bg-[#222] p-4 rounded-xl w-full border border-[#444]">
      <h4 class="text-yellow-400 font-semibold">Limited Data</h4>
      <p class="text-sm text-white/70 mt-1">Analysis complete but no clear results.</p>
    </div>
  );

  const renderScanResult = (result, type = "url") => {
    const isMalicious = result.status === "malicious";
    const titleText = type === "file"
      ? (isMalicious ? "⚠️ Malware Detected" : "✅ File is Clean")
      : (isMalicious ? "⚠️ Threats Detected" : "✅ URL is Clean");

    const threatMessage = type === "file"
      ? `${result.threat} engines detected malware in this file.`
      : `${result.threat} engines flagged this URL as risky.`;

    return (
      <div class={`w-full p-5 rounded-xl border ${isMalicious ? "bg-[#2c0a0a] border-red-500" : "bg-[#0d2f1d] border-green-500"
        }`}>
        <h3 class={`text-xl font-semibold mb-3 ${isMalicious ? "text-red-400" : "text-green-400"
          }`}>
          {titleText}
        </h3>

        {type === "file" && result.fileName && (
          <div class="text-sm text-white/60 mb-3">
            File: {result.fileName}
          </div>
        )}

        <ul class="text-sm space-y-1 text-white/80">
          <li>Total Engines: {result.total}</li>
          <li>Malicious: {result.malicious}</li>
          <li>Suspicious: {result.suspicious}</li>
          <li>Harmless: {result.harmless}</li>
        </ul>

        {result.threat > 0 && (
          <p class="mt-3 text-red-300 text-sm">{threatMessage}</p>
        )}
      </div>
    );
  };

  const renderURLResults = () => {
    if (urlScanStatus() !== SCAN_STATUS.COMPLETED || !urlScanResult() || activeTab() !== TABS.URL) {
      return null;
    }

    const result = formatScanResult(urlScanResult());
    return result ? renderScanResult(result, "url") : renderLimitedDataResult();
  };

  const renderFileResults = () => {
    if (fileScanStatus() !== SCAN_STATUS.COMPLETED || !fileScanResult() || activeTab() !== TABS.FILE) {
      return null;
    }

    const result = formatFileScanResult(fileScanResult());
    return result ? renderScanResult(result, "file") : renderLimitedDataResult();
  };

  const renderRightPanel = () => {
    const isIdle = urlScanStatus() === SCAN_STATUS.IDLE && fileScanStatus() === SCAN_STATUS.IDLE;
    const isScanning = urlScanStatus() === SCAN_STATUS.SCANNING || fileScanStatus() === SCAN_STATUS.SCANNING;

    return (
      <div class={`p-6 flex flex-col justify-center items-center ${isMobile() ? "w-full" : "w-1/2"
        }`}>
        {isIdle && renderIdleState()}
        {isScanning && renderScanningState()}
        {renderURLResults()}
        {renderFileResults()}
      </div>
    );
  };

  return (
    <div style={{ background: getCurrentTheme().primary }} class="min-h-[calc(100vh-70px)]  text-white font-sans flex items-center justify-center px-4">
      <div class={`w-full max-w-5xl bg-[#1a1a1a] rounded-2xl shadow-lg flex overflow-hidden border border-[#2a2a2a] ${isMobile() ? "flex-col" : "flex-row"}`}>
        {renderLeftPanel()}
        {renderRightPanel()}
      </div>
    </div>
  );
}
