// Updated backend/routes/documentRoutes.js (Full file upload handling)
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
  shareDocument,
  getReceivedDocuments,
  getSentDocuments,
} = require('../controllers/documentController');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Create 'uploads' folder in backend root
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /pdf|doc|docx|txt|jpg|jpeg|png|zip/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Invalid file type'));
  },
});

// POST /api/documents/share - Upload file + save metadata
router.post('/share', upload.single('file'), shareDocument);

// GET routes for fetching
router.get('/received/:userUid', getReceivedDocuments);
router.get('/sent/:userUid', getSentDocuments);

module.exports = router;