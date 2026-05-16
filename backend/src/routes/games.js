const express = require('express');
const router = express.Router();

// Get all games
router.get('/', (req, res) => {
  const games = [
    { id: 1, name: 'Logic Puzzle', category: 'puzzle' },
    { id: 2, name: 'Memory Game', category: 'memory' },
    { id: 3, name: 'Brain Teaser', category: 'puzzle' },
    { id: 4, name: 'Pattern Recognition', category: 'pattern' },
    { id: 5, name: 'Word Games', category: 'words' }
  ];
  res.json(games);
});

// Start a game
router.post('/:gameId/start', (req, res) => {
  res.json({ gameId: req.params.gameId, status: 'started' });
});

module.exports = router;
