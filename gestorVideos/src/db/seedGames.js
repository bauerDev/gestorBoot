const db = require('./database');

const games = [
  { title: 'The Legend of Zelda: Breath of the Wild', genre: 'Acción-Aventura', platform: 'Nintendo Switch' },
  { title: 'Elden Ring', genre: 'Action RPG', platform: 'PC/PS5/Xbox' },
  { title: 'God of War Ragnarök', genre: 'Acción-Aventura', platform: 'PS5' },
  { title: 'Hollow Knight', genre: 'Metroidvania', platform: 'PC/Switch' },
  { title: 'Celeste', genre: 'Plataformas', platform: 'PC/Switch' },
  { title: 'Red Dead Redemption 2', genre: 'Mundo Abierto', platform: 'PS4/Xbox/PC' },
  { title: 'The Witcher 3: Wild Hunt', genre: 'Action RPG', platform: 'PC/PS4/Switch' },
  { title: 'Stardew Valley', genre: 'Simulación-RPG', platform: 'PC/Switch' },
  { title: 'Minecraft', genre: 'Sandbox', platform: 'PC/PS/Switch/Xbox' },
  { title: 'Dark Souls III', genre: 'Action RPG', platform: 'PC/PS4/Xbox' },
  { title: 'Super Mario Odyssey', genre: 'Plataformas 3D', platform: 'Nintendo Switch' },
  { title: 'Persona 5 Royal', genre: 'JRPG', platform: 'PS4/Switch/PC' },
  { title: 'Hades', genre: 'Roguelike', platform: 'PC/Switch' },
  { title: 'Cyberpunk 2077', genre: 'Action RPG', platform: 'PC/PS5/Xbox' },
  { title: 'Sekiro: Shadows Die Twice', genre: 'Action', platform: 'PC/PS4/Xbox' },
  { title: 'Ori and the Will of the Wisps', genre: 'Metroidvania', platform: 'PC/Xbox' },
  { title: 'Final Fantasy VII Remake', genre: 'JRPG', platform: 'PS4/PS5/PC' },
  { title: 'Monster Hunter World', genre: 'Action RPG', platform: 'PC/PS4/Xbox' },
  { title: 'DOOM Eternal', genre: 'FPS', platform: 'PC/PS4/Switch/Xbox' },
  { title: 'Among Us', genre: 'Social Deduction', platform: 'PC/Mobile/Switch' }
];

const stmt = db.prepare('INSERT OR IGNORE INTO games (title, genre, platform) VALUES (?, ?, ?)');

games.forEach(game => {
  stmt.run(game.title, game.genre, game.platform);
});

console.log('20 videojuegos insertados en catálogo');
