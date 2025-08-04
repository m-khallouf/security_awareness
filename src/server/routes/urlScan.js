import express from 'express';
import multer from 'multer';
import { submitUrlScan, getScanResult, getUrlReputation} from '../controllers/urlScanController.js';
import { submitFileScan, getFileScanResult, getFileReputation } from '../controllers/fileScanController.js';

const router = express.Router();

// Configure multer for file uploads (in-memory storage)
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 32 * 1024 * 1024, // 32MB limit (VirusTotal free account limit)
    },
    fileFilter: (req, file, cb) => {
        // Allow all file types for malware scanning
        cb(null, true);
    }
});

// Submit URL for scanning
router.post('/scan-url', submitUrlScan);

// Get scan results by analysis ID
router.get('/scan-result/:analysisId', getScanResult);

// Get URL reputation (direct lookup)
router.post('/url-reputation', getUrlReputation);

// submit file for scanning (with file upload middleware)
router.post('/scan-file', (req, res, next) => {
    console.log('Received file scan request');
    next();
}, upload.single('file'), (req, res, next) => {
    console.log('After multer middleware, req.file:', !!req.file);
    next();
}, submitFileScan);
// get file scan results by analysis ID
router.get('/file-scan-result/:analysisId', getFileScanResult);
// get file reputation (direct lookup)
router.post('/file-reputation', getFileReputation);

export default router;