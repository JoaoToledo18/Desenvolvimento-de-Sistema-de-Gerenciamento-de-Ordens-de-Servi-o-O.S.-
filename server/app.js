const express = require('express');
const path = require('path');
const session = require('express-session');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../renderer/views'));
app.use('/public', express.static(path.join(__dirname, '../renderer/public')));
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'segredo-super-seguro',
  resave: false,
  saveUninitialized: false,
}));

const routers = require('./routers/routers');

app.use('/', routers);

const PORT = 4040;
app.listen(PORT, () => {
  console.log(`Servidor inicializado em http://localhost:${PORT}`);
});
