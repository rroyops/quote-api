const express = require('express');
const router = express.Router();
const quotesController = require('../controllers/quotesController');

// IMPORTANT: /random must be registered before /:id,
// otherwise Express would try to parse "random" as an :id parameter.
router.get('/random', quotesController.getRandomQuote);
router.get('/:id', quotesController.getQuoteById);
router.get('/', quotesController.getAllQuotes);
router.post('/', quotesController.createQuote);

module.exports = router;
