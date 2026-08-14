const express = require('express');
const path = require('path');
const { upload, MAX_FILE_SIZE } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.post('/upload', upload.single('file'), (req, res) => {
    // Multer will have already validated type/extension and size via limits.
    // This is the final safety net for files that slip through (e.g. via a raw request).
    if (!req.file) {
        const err = req._validationError;
        if (err) {
            return res.status(400).json({
                success: false,
                message: err.message || 'Validation error',
                code: err.code || 'VALIDATION_ERROR',
            });
        }
        return res.status(400).json({
            success: false,
            message: 'No file provided. Please select a file to upload.',
            code: 'NO_FILE',
        });
    }

    const baseUrl = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}`;
    const fileUrl = `${baseUrl}/uploads/${req.file.filename}`;

    res.json({
        success: true,
        message: 'File uploaded successfully',
        file: {
            name: req.file.originalname,
            url: fileUrl,
            size: req.file.size,
            type: req.file.mimetype,
        },
    });
});

module.exports = router;
