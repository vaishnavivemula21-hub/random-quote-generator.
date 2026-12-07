const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Fetch a random quote from the external API and save it in MySQL.
app.get('/api/quotes/random', async (req, res) => {
  try {
    const response = await fetch('https://dummyjson.com/quotes/random');
    if (!response.ok) throw new Error('The quotes service is unavailable.');
    const data = await response.json();
    const quote = data.quote;
    const author = data.author || 'Unknown';

    const [result] = await pool.execute(
      'INSERT INTO quotes (quote_text, author) VALUES (?, ?)',
      [quote, author]
    );

    res.json({ id: result.insertId, quote, author });
  } catch (error) {
    console.error('Random quote error:', error.message);
    res.status(500).json({ message: 'Unable to fetch and save a quote. Check the API and database connection.' });
  }
});

// Return saved quotes, newest first.
app.get('/api/quotes/history', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, quote_text AS quote, author, created_at FROM quotes ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (error) {
    console.error('History error:', error.message);
    res.status(500).json({ message: 'Unable to load quote history.' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
