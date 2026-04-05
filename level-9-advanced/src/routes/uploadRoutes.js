const express = require('express');
const router = express.Router();
const upload = require('../services/uploadService');

router.post('/single', upload.single('file'), (req, res) => {
    res.json({ success: true, file: req.file });
});

router.post('/multiple', upload.array('files', 5), (req, res) => {
    res.json({ success: true, files: req.files });
});

module.exports = router;