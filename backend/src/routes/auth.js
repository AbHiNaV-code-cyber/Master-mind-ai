const express = require('express');
const router = express.Router();

// Gmail Login
router.post('/gmail-login', (req, res) => {
  res.json({ message: 'Gmail login endpoint' });
});

// Face ID Login
router.post('/faceid-login', (req, res) => {
  res.json({ message: 'Face ID login endpoint' });
});

module.exports = router;
