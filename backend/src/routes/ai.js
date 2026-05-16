const express = require('express');
const router = express.Router();

// Claude AI Chat
router.post('/chat', (req, res) => {
  const { message } = req.body;
  res.json({ response: 'Claude AI response powered by Anthropic' });
});

// Photo Problem Solver
router.post('/solve-photo', (req, res) => {
  res.json({ solution: 'AI analyzed the photo and provided solution' });
});

module.exports = router;
