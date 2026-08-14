const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Allowed file types: extension -> array of MIME types
const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'pdf'];

const ALLOWED_MIME_TYPES = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'application/pdf',
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

// Upload directory (absolute path, created if missing)
const UPLOAD_DIR = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

/**
 * Generate a safe, unique filename so existing files are never overwritten.
 * Format: <timestamp>-<random>-<sanitized-original-name>
 */
function generateSafeFilename(file, cb) {
    const timestamp = Date.now();
    const random = Math.round(Math.random() * 1e9);
    // Strip directory components from the user-provided name (no path traversal).
    const baseName = path.basename(file.originalname || 'file');
    // Remove any character that is not alphanumeric, dot, dash, or underscore.
    const sanitized = baseName.replace(/[^a-zA-Z0-9._-]/g, '_');
    const ext = path.extname(sanitized).toLowerCase();
    const nameWithoutExt = path.basename(sanitized, ext);
    const uniqueName = `${timestamp}-${random}-${nameWithoutExt}${ext}`;
    cb(null, uniqueName);
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) => generateSafeFilename(file, cb),
});

/**
 * Multer file filter — independently validate extension and MIME type.
 */
function fileFilter(req, file, cb) {
    // Validate extension
    const ext = path.extname(file.originalname || '').toLowerCase().slice(1);
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
        return cb(
            Object.assign(new Error('Unsupported file type. Only JPG, PNG, WEBP, and PDF are allowed.'), {
                code: 'EXT_INVALID',
            }),
            false
        );
    }

    // Validate MIME type (defensive — browsers usually report correctly)
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
        return cb(
            Object.assign(new Error('Unsupported file type. Only JPG, PNG, WEBP, and PDF are allowed.'), {
                code: 'MIME_INVALID',
            }),
            false
        );
    }

    cb(null, true);
}

const upload = multer({
    storage,
    limits: {
        fileSize: MAX_FILE_SIZE,
        files: 1,
    },
    fileFilter,
});

module.exports = { upload, MAX_FILE_SIZE, ALLOWED_EXTENSIONS, ALLOWED_MIME_TYPES };
