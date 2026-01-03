const express = require('express');
const router = express.Router();
const pool = require('../db');


router.post('/register', async (req, res) => {
  try {
    const { name, mobile } = req.body;

    if (!name || !mobile) {
      return res.status(400).json({ message: 'Name and mobile are required' });
    }

    const existingUser = await pool.query(
      'SELECT * FROM users WHERE mobile = $1',
      [mobile]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: 'Mobile already registered' });
    }

    const newUser = await pool.query(
      'INSERT INTO users (name, mobile) VALUES ($1, $2) RETURNING *',
      [name, mobile]
    );

    res.status(201).json({
      message: 'User registered successfully',
      user: newUser.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
