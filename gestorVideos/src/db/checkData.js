const db = require('./database');

const count = db.prepare('SELECT COUNT(*) as total FROM games').get();
console.log(`Total juegos en catálogo: ${count.total}`);

const allGames = db.prepare('SELECT * FROM games LIMIT 5').all();
console.log('Primeros 5 juegos:');
allGames.forEach(g => console.log(`  ${g.id}: ${g.title} (${g.platform})`));
