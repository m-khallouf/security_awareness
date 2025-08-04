// Utility functions for formatting scan results

export const formatScanResult = (result) => {
  // Handle different response structures from VirusTotal
  let stats = null;

  // Try different paths where stats might be located
  if (result?.data?.attributes?.stats) {
    stats = result.data.attributes.stats;
  } else if (result?.attributes?.stats) {
    stats = result.attributes.stats;
  } else if (result?.data?.attributes?.last_analysis_stats) {
    stats = result.data.attributes.last_analysis_stats;
  } else if (result?.attributes?.last_analysis_stats) {
    stats = result.attributes.last_analysis_stats;
  }

  if (!stats) {
    console.log("Scan result structure:", result);
    return null;
  }

  const total = (stats.harmless || 0) + (stats.malicious || 0) + (stats.suspicious || 0) + (stats.undetected || 0);
  const threat = (stats.malicious || 0) + (stats.suspicious || 0);

  return {
    total, threat,
    harmless: stats.harmless || 0,
    malicious: stats.malicious || 0,
    suspicious: stats.suspicious || 0,
    undetected: stats.undetected || 0,
    status: threat > 0 ? "malicious" : "clean"
  };
};

export const formatFileScanResult = (result) => {
  if (!result?.attributes?.stats) {
    return null;
  }

  const stats = result.attributes.stats;
  const total = (stats.harmless || 0) + (stats.malicious || 0) + (stats.suspicious || 0) + (stats.undetected || 0);
  const threat = (stats.malicious || 0) + (stats.suspicious || 0);

  return {
    total,
    threat,
    harmless: stats.harmless || 0,
    malicious: stats.malicious || 0,
    suspicious: stats.suspicious || 0,
    undetected: stats.undetected || 0,
    status: threat > 0 ? "malicious" : "clean",
    fileName: result.attributes.meaningful_name || "Unknown file"
  };
};
