const express = require('express');
const path = require('path');
const session = require('express-session');

const app = express();

// VISTAS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views')); 

// ESTÁTICOS (CSS)
app.use(express.static(path.join(__dirname, '..', 'public')));

// BODY PARSER
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// SESIONES
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'pixelvault-secret',
  resave: false,
  saveUninitialized: false
}));

app.use((req, res, next) => {
  res.locals.session = req.session;
  next();
});

// INICIALIZAR BD
require('./db/init');

// RUTAS
app.use('/', require('./routes/index'));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`PixelVault en http://localhost:${PORT}`);
});
