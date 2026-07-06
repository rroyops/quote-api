const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'data', 'quotes.json');

function readQuotes() {
  const raw = fs.readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeQuotes(quotes) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(quotes, null, 2));
}

/** GET /api/quotes - list all quotes, optionally filtered by category */
function getAllQuotes(req, res) {
  const quotes = readQuotes();
  const { category } = req.query;

  if (category) {
    const filtered = quotes.filter(
      (q) => q.category.toLowerCase() === category.toLowerCase()
    );
    return res.json(filtered);
  }

  res.json(quotes);
}

/** GET /api/quotes/random - one random quote, optionally scoped to a category */
function getRandomQuote(req, res) {
  const quotes = readQuotes();
  const { category } = req.query;

  const pool = category
    ? quotes.filter((q) => q.category.toLowerCase() === category.toLowerCase())
    : quotes;

  if (pool.length === 0) {
    return res.status(404).json({ error: 'No quotes found for that category' });
  }

  const randomIndex = Math.floor(Math.random() * pool.length);
  res.json(pool[randomIndex]);
}

/** GET /api/quotes/:id - a single quote by id */
function getQuoteById(req, res) {
  const quotes = readQuotes();
  const id = parseInt(req.params.id, 10);
  const quote = quotes.find((q) => q.id === id);

  if (!quote) {
    return res.status(404).json({ error: `Quote with id ${id} not found` });
  }

  res.json(quote);
}

/** POST /api/quotes - submit a new quote */
function createQuote(req, res) {
  const { text, author, category } = req.body;

  if (!text || !author || !category) {
    return res.status(400).json({
      error: 'text, author, and category are all required'
    });
  }

  const quotes = readQuotes();
  const newQuote = {
    id: quotes.length > 0 ? Math.max(...quotes.map((q) => q.id)) + 1 : 1,
    text,
    author,
    category
  };

  quotes.push(newQuote);
  writeQuotes(quotes);

  res.status(201).json(newQuote);
}

module.exports = {
  getAllQuotes,
  getRandomQuote,
  getQuoteById,
  createQuote
};
