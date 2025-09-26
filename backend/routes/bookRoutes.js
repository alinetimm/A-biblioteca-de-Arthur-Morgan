// routes/bookRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { getBooks, uploadBook, deleteBook, downloadBook } = require('../controllers/bookController');
const { protect, authorize } = require('../middleware/authMiddleware');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`)
    }
});
const upload = multer({ storage: storage });

router.route('/')
    .get(protect, getBooks) 
    .post(protect, authorize('admin'), upload.single('pdf'), uploadBook); 

router.route('/:id')
    .delete(protect, authorize('admin'), deleteBook); 

router.get('/download/:filename', protect, authorize('admin', 'subscriber'), downloadBook);

module.exports = router;