const express = require('express');
const db = require('../db/database');
const router = express.Router();

// Login GET (formulario)
router.get('/login', (req, res) => {
  res.render('login');
});

// Login POST (autenticación)
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  // Usuario de prueba
  if (username === 'test' && password === '1234') {
    req.session.userId = 1; // Usuario ID ficticio
    req.session.username = username;
    return res.redirect('/my-space');
  }
  
  res.render('login', { error: 'Usuario/contraseña incorrectos' });
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

module.exports = router;
