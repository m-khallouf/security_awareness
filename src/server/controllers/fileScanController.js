import axios from 'axios';
import FormData from 'form-data';
import { config } from '../utils/config.js';

// VirusTotal API configuration
const VIRUSTOTAL_API_KEY = config.virusTotalApiKey;
const VIRUSTOTAL_BASE_URL = config.virusTotalBaseUrl;

export const submitFileScan = async (req, res) => {
    try {
        console.log('File scan request received');
        console.log('req.file:', req.file);
        console.log('req.body:', req.body);
        
        if (!req.file) {
            console.log('No file found in request');
            return res.status(400).json({
                success: false,
                message: 'File is required'
            });
        }

        const file = req.file;
        console.log('File details:', {
            filename: file.originalname,
            size: file.size,
            mimetype: file.mimetype
        });

        // Create FormData for VirusTotal API
        const formData = new FormData();
        formData.append('file', file.buffer, {
            filename: file.originalname,
            contentType: file.mimetype
        });

        // Submit file to VirusTotal for scanning
        const response = await axios.post(
            `${VIRUSTOTAL_BASE_URL}/files`,
            formData,
            {
                headers: {
                    'x-apikey': VIRUSTOTAL_API_KEY,
                    ...formData.getHeaders()
                },
                maxContentLength: Infinity,
                maxBodyLength: Infinity
            }
        );

        const analysisId = response.data.data.id;

        res.json({
            success: true,
            analysisId,
            message: 'File submitted for scanning',
            fileName: file.originalname,
            fileSize: file.size
        });

    } catch (error) {
        console.error('Error submitting file for scan:', error.response?.data || error.message);
        console.error('Full error:', error);
        
        if (error.response?.status === 401) {
            return res.status(500).json({
                success: false,
                message: 'Invalid VirusTotal API key'
            });
        }

        if (error.response?.status === 413) {
            return res.status(413).json({
                success: false,
                message: 'File too large. Maximum size is 32MB for free VirusTotal accounts.'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to submit file for scanning'
        });
    }
}

export const getFileScanResult = async (req, res) => {
    try {
        const { analysisId } = req.params;

        if (!analysisId) {
            return res.status(400).json({
                success: false,
                message: 'Analysis ID is required'
            });
        }

        // Get scan result from VirusTotal
        const response = await axios.get(
            `${VIRUSTOTAL_BASE_URL}/analyses/${analysisId}`,
            {
                headers: {
                    'x-apikey': VIRUSTOTAL_API_KEY
                }
            }
        );

        res.json({
            success: true,
            data: response.data.data,
            message: 'File scan result retrieved successfully'
        });

    } catch (error) {
        console.error('Error getting file scan result:', error.response?.data || error.message);
        
        if (error.response?.status === 401) {
            return res.status(500).json({
                success: false,
                message: 'Invalid VirusTotal API key'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to get file scan result'
        });
    }
}

export const getFileReputation = async (req, res) => {
    try {
        const { fileHash } = req.body;

        if (!fileHash) {
            return res.status(400).json({
                success: false,
                message: 'File hash is required'
            });
        }

        // Get file reputation from VirusTotal
        const response = await axios.get(
            `${VIRUSTOTAL_BASE_URL}/files/${fileHash}`,
            {
                headers: {
                    'x-apikey': VIRUSTOTAL_API_KEY
                }
            }
        );

        res.json({
            success: true,
            data: response.data.data,
            message: 'File reputation retrieved successfully'
        });

    } catch (error) {
        console.error('Error getting file reputation:', error.response?.data || error.message);
        
        if (error.response?.status === 401) {
            return res.status(500).json({
                success: false,
                message: 'Invalid VirusTotal API key'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to get file reputation'
        });
    }
}