const express = require('express');
const { Pool } = require('pg');
const methodOverride = require('method-override');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL
    ? { rejectUnauthorized: false }
    : false
});

// Middleware
app.set('view engine', 'ejs');
app.set('views', __dirname + '/vistas');

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// Crear tabla automáticamente
pool.query(`
  CREATE TABLE IF NOT EXISTS productos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio NUMERIC(10,2) NOT NULL
  );
`)
.then(() => console.log('Tabla productos lista'))
.catch(err => console.error(err));

// Ruta principal - Mostrar todos
app.get('/', async (req, res) => {
  const resultado = await pool.query('SELECT * FROM productos ORDER BY id');
  res.render('inicio', { productos: resultado.rows });
});

// Formulario para agregar
app.get('/nuevo', (req, res) => {
  res.render('agregar');
});

// Guardar nuevo producto
app.post('/nuevo', async (req, res) => {
  const { nombre, precio } = req.body;
  await pool.query(
    'INSERT INTO productos (nombre, precio) VALUES ($1, $2)',
    [nombre, precio]
  );
  res.redirect('/');
});

// Ver un producto
app.get('/ver/:id', async (req, res) => {
  const resultado = await pool.query(
    'SELECT * FROM productos WHERE id = $1',
    [req.params.id]
  );
  res.render('detalle', { producto: resultado.rows[0] });
});

// Formulario de edición
app.get('/editar/:id', async (req, res) => {
  const resultado = await pool.query(
    'SELECT * FROM productos WHERE id = $1',
    [req.params.id]
  );
  res.render('editar', { producto: resultado.rows[0] });
});

// Actualizar producto
app.put('/editar/:id', async (req, res) => {
  const { nombre, precio } = req.body;
  await pool.query(
    'UPDATE productos SET nombre = $1, precio = $2 WHERE id = $3',
    [nombre, precio, req.params.id]
  );
  res.redirect('/');
});

// Eliminar producto
app.delete('/eliminar/:id', async (req, res) => {
  await pool.query(
    'DELETE FROM productos WHERE id = $1',
    [req.params.id]
  );
  res.redirect('/');
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});