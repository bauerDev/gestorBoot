const db = require('./src/db/database');

// Crear tabla users SI NO existe
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  )
`);

// Usuarios TEST
const users = [
  { username: 'rocio', password: '1234' },
  { username: 'test', password: '1234' }
];

const insert = db.prepare('INSERT OR IGNORE INTO users (username, password) VALUES (?, ?)');
users.forEach(user => {
  insert.run(user.username, user.password);
  console.log(`Usuario "${user.username}" creado`);
});

console.log('\nLogin test:\nrocio / 1234\ntest / 1234');
console.log('npm run dev → /login');
