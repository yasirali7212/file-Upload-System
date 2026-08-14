const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const uploadRoutes = require('./routes/uploadRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Ensure the uploads directory exists before we serve from it.
const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded files publicly: /uploads/<filename>
app.use('/uploads', express.static(UPLOAD_DIR));

// API routes
app.use('/api', uploadRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Global error handler — catches Multer errors and returns clean JSON responses.
app.use((err, req, res, next) => {
    if (err && err.code === 'MULTER_FILE_TOO_LARGE') {
        return res.status(413).json({
            success: false,
            message: 'File size exceeds the 10 MB limit.',
            code: 'FILE_TOO_LARGE',
        });
    }
    if (err && (err.code === 'EXT_INVALID' || err.code === 'MIME_INVALID')) {
        return res.status(400).json({
            success: false,
            message: err.message,
            code: err.code,
        });
    }
    // Attach the validation error to the request so the route can read it.
    if (req) {
        req._validationError = err;
    }
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        code: 'INTERNAL_ERROR',
    });
});

app.listen(PORT, () => {
    console.log(`🚀 File upload server running on http://localhost:${PORT}`);
    console.log(`📁 Uploads directory: ${UPLOAD_DIR}`);
    console.log(`⚡ API ready: POST /api/upload`);
});
