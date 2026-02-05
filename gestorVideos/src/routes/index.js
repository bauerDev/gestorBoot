const express = require('express');
const db = require('../db/database');
const router = express.Router();

// Home
router.get('/', (req, res) => {
  res.render('index');
});

// Login SIMPLIFICADO (sin auth)
router.get('/login', (req, res) => {
  res.render('login');
});

// Galería - TODOS los juegos

router.get('/gallery', (req, res) => {
  const allGames = db.prepare('SELECT * FROM games ORDER BY title').all();
  res.render('gallery', { allGames, session: req.session });
});

//Login POST
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  const user = db.prepare('SELECT * FROM users WHERE username = ? AND password = ?')
    .get(username, password);
  
  if (user) {
    req.session.userId = user.id;
    req.session.username = username;
    res.redirect('/my-space');
  } else {
    res.render('login', { error: 'Usuario o contraseña incorrectos' });
  }
});

//Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

//Mi Espacio (protegido)
router.get('/my-space', (req, res) => {
  if (!req.session.userId) return res.redirect('/login');
  
  console.log('Buscando juegos para userId:', req.session.userId);
  
  const myGames = db.prepare(`
    SELECT g.*, ug.id as user_game_id, ug.status, ug.user_id
    FROM user_games ug 
    JOIN games g ON g.id = ug.game_id 
    WHERE ug.user_id = ?
    ORDER BY g.title
  `).all(req.session.userId);
  
  console.log('Encontrados', myGames.length, 'juegos');
  myGames.forEach((game, i) => {
    console.log(`${i+1}. ${game.title} → user_game_id: ${game.user_game_id}`);
  });
  
  res.render('my-space', { 
    myGames, 
    session: req.session 
  });
});


// Añadir juego desde galería
router.post('/add-game', (req, res) => {
  const { gameId } = req.body;
  const userId = req.session.userId;
  
  console.log('Añadiendo gameId:', gameId, 'para userId:', userId);
  
  if (!userId) {
    return res.json({ success: false, message: 'No logueado' });
  }
  
  if (!gameId) {
    return res.json({ success: false, message: 'Falta gameId' });
  }
  
  // Verificar si ya existe
  const exists = db.prepare('SELECT id FROM user_games WHERE user_id = ? AND game_id = ?')
    .get(userId, gameId);
    
  if (exists) {
    return res.json({ success: false, message: 'Ya tienes este juego' });
  }
  
  // CAMBIAR 'pendiente' por 'in_progress'
  db.prepare('INSERT INTO user_games (user_id, game_id, status) VALUES (?, ?, ?)')
    .run(userId, gameId, 'in_progress');  // ← ESTA ES LA LÍNEA
  
  console.log('Juego añadido correctamente');
  res.json({ success: true, message: 'Juego añadido' });
});

//ACTUALIZAR ESTADO
router.post('/update-game-status', (req, res) => {
  const { userGameId, status } = req.body;
  
  if (!userGameId || !['in_progress', 'completed'].includes(status)) {
    return res.json({ success: false });
  }
  
  db.prepare('UPDATE user_games SET status = ? WHERE id = ?')
    .run(status, userGameId);
    
  res.json({ success: true });
});

//BORRAR JUEGO - CON VERIFICACIÓN
router.post('/delete-game', (req, res) => {
  const { userGameId } = req.body;
  const userId = req.session.userId;
  
  console.log('Borrando userGameId:', userGameId, 'userId:', userId); // DEBUG
  
  if (!userGameId || !userId) {
    console.log('Faltan datos');
    return res.json({ success: false, error: 'Faltan datos' });
  }
  
  // Verificar que el juego pertenece al usuario
  const gameBelongsToUser = db.prepare(`
    SELECT id FROM user_games WHERE id = ? AND user_id = ?
  `).get(userGameId, userId);
  
  if (!gameBelongsToUser) {
    console.log('Juego no pertenece al usuario');
    return res.json({ success: false, error: 'Juego no encontrado' });
  }
  
  // BORRAR
  const result = db.prepare('DELETE FROM user_games WHERE id = ?').run(userGameId);
  console.log('🗑️ Borrado:', result.changes, 'filas');
  
  res.json({ success: true });
});


//RUTA /my-space con user_game_id
router.get('/my-space', (req, res) => {
  if (!req.session.userId) return res.redirect('/login');
  
  const myGames = db.prepare(`
    SELECT g.*, ug.status, ug.id as user_game_id
    FROM user_games ug 
    JOIN games g ON g.id = ug.game_id 
    WHERE ug.user_id = ?
    ORDER BY g.title
  `).all(req.session.userId);
  
  res.render('my-space', { myGames, session: req.session });
});



// API para crear juegos personalizados
router.post('/api/games', (req, res) => {
  const { title, genre, platform } = req.body;
  
  const result = db.prepare(`
    INSERT INTO games (title, genre, platform) 
    VALUES (?, ?, ?)
  `).run(title, genre, platform);
  
  res.json({ id: result.lastInsertRowid });
});



module.exports = router;
