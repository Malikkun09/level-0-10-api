const express = require('express');
const router = express.Router();
const PostModel = require('../models/PostModel');

router.get('/', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 10, 100);
    const result = PostModel.findAll(page, limit);
    res.json({ success: true, ...result });
});

router.post('/', (req, res) => {
    const { title, content, user_id } = req.body;
    if (!title || !content) return res.status(400).json({ success: false, message: 'Title and content required' });
    const post = PostModel.create({ title, content, user_id: user_id || 1 });
    res.status(201).json({ success: true, data: post });
});

module.exports = router;