const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');

// 1. 获取指定类别的评论
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    // 按类别查询，并按时间降序排序（最新的在前）
    const comments = await Comment.find({ category }).sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: '获取评论失败' });
  }
});

// 2. 添加新评论
router.post('/', async (req, res) => {
  try {
    const newComment = new Comment(req.body);
    await newComment.save();
    res.status(201).json(newComment);
  } catch (err) {
    res.status(400).json({ error: '添加评论失败' });
  }
});

module.exports = router;