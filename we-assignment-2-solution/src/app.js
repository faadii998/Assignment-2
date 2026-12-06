const express = require('express');
const { pool } = require('./db');

const app = express();
app.use(express.json());

app.post('/users', async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required.' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email, created_at',
      [name, email]
    );
    return res.status(201).json({
      message: 'User created successfully.',
      user: result.rows[0],
    });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ message: 'A user with this email already exists.' });
    }
    console.error(error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
});

module.exports = app;
