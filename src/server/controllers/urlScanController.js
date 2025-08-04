import axios from 'axios';
import { config } from '../utils/config.js';

// VirusTotal API configuration
const VIRUSTOTAL_API_KEY = config.virusTotalApiKey;
const VIRUSTOTAL_BASE_URL = config.virusTotalBaseUrl;

/**
 * Submit URL for scanning
 * POST /api/scan-url
 */
export const submitUrlScan = async (req, res) => {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({
                success: false,
                message: 'URL is required'
            });
        }

        // Validate URL format
        try {
            new URL(url);
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: 'Invalid URL format'
            });
        }

        // Submit URL to VirusTotal for scanning
        const response = await axios.post(
            `${VIRUSTOTAL_BASE_URL}/urls`,
            new URLSearchParams({ url }),
            {
                headers: {
                    'x-apikey': VIRUSTOTAL_API_KEY,
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            }
        );

        const analysisId = response.data.data.id;

        res.json({
            success: true,
            analysisId,
            message: 'URL submitted for scanning'
        });

    } catch (error) {
        console.error('Error submitting URL for scan:', error.response?.data || error.message);
        
        if (error.response?.status === 401) {
            return res.status(500).json({
                success: false,
                message: 'Invalid VirusTotal API key'
            });
        }

        if (error.response?.status === 429) {
            return res.status(429).json({
                success: false,
                message: 'Rate limit exceeded. Please try again later.'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to submit URL for scanning'
        });
    }
};

/**
 * Get scan results
 * GET /api/scan-result/:analysisId
 */
export const getScanResult = async (req, res) => {
    try {
        const { analysisId } = req.params;

        if (!analysisId) {
            return res.status(400).json({
                success: false,
                message: 'Analysis ID is required'
            });
        }

        // Get analysis results from VirusTotal
        const response = await axios.get(
            `${VIRUSTOTAL_BASE_URL}/analyses/${analysisId}`,
            {
                headers: {
                    'x-apikey': VIRUSTOTAL_API_KEY
                }
            }
        );

        const analysisData = response.data;

        // Check if analysis is complete
        if (analysisData.data.attributes.status === 'queued') {
            return res.json({
                success: true,
                status: 'queued',
                message: 'Analysis is still in progress'
            });
        }

        // If analysis is complete, get the URL analysis results
        if (analysisData.data.attributes.status === 'completed') {
            // Get the URL ID from the analysis result metadata
            const metaData = analysisData.data.attributes.meta;
            
            if (metaData && metaData.url_info && metaData.url_info.id) {
                const urlId = metaData.url_info.id;
                
                try {
                    // Get detailed URL report
                    const urlResponse = await axios.get(
                        `${VIRUSTOTAL_BASE_URL}/urls/${urlId}`,
                        {
                            headers: {
                                'x-apikey': VIRUSTOTAL_API_KEY
                            }
                        }
                    );

                    return res.json({
                        success: true,
                        status: 'completed',
                        data: urlResponse.data
                    });
                } catch (urlError) {
                    console.error('Error getting URL details:', urlError.message);
                    // Fallback to analysis data
                    return res.json({
                        success: true,
                        status: 'completed',
                        data: analysisData
                    });
                }
            }
        }

        res.json({
            success: true,
            data: analysisData
        });

    } catch (error) {
        console.error('Error getting scan result:', error.response?.data || error.message);
        
        if (error.response?.status === 404) {
            return res.status(404).json({
                success: false,
                message: 'Analysis not found'
            });
        }

        if (error.response?.status === 401) {
            return res.status(500).json({
                success: false,
                message: 'Invalid VirusTotal API key'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to get scan result'
        });
    }
};

/**
 * Get URL reputation (direct lookup for already scanned URLs)
 * POST /api/url-reputation
 */
export const getUrlReputation = async (req, res) => {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({
                success: false,
                message: 'URL is required'
            });
        }

        // Validate URL format
        try {
            new URL(url);
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: 'Invalid URL format'
            });
        }

        // Encode URL for VirusTotal API
        const urlId = Buffer.from(url).toString('base64').replace(/=/g, '');

        // Get URL report from VirusTotal
        const response = await axios.get(
            `${VIRUSTOTAL_BASE_URL}/urls/${urlId}`,
            {
                headers: {
                    'x-apikey': VIRUSTOTAL_API_KEY
                }
            }
        );

        res.json({
            success: true,
            data: response.data
        });

    } catch (error) {
        console.error('Error getting URL reputation:', error.response?.data || error.message);
        
        if (error.response?.status === 404) {
            // URL not found in VirusTotal database, submit for scanning
            return res.status(404).json({
                success: false,
                message: 'URL not found in database. Please submit for scanning first.',
                code: 'URL_NOT_FOUND'
            });
        }

        if (error.response?.status === 401) {
            return res.status(500).json({
                success: false,
                message: 'Invalid VirusTotal API key'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to get URL reputation'
        });
    }
};
