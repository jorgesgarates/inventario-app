const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'vistas'));

// Datos en memoria
let productos = [
  { id: 1, nombre: 'Laptop', precio: 15000 },
  { id: 2, nombre: 'Mouse', precio: 350 },
  { id: 3, nombre: 'Teclado', precio: 800 }
];

// Mostrar todos
app.get('/', (req, res) => {
  res.render('inicio', { productos });
});

// Mostrar formulario agregar
app.get('/agregar', (req, res) => {
  res.render('agregar');
});

// Guardar nuevo producto
app.post('/agregar', (req, res) => {
  const nuevo = {
    id: productos.length ? productos[productos.length - 1].id + 1 : 1,
    nombre: req.body.nombre,
    precio: parseFloat(req.body.precio)
  };
  productos.push(nuevo);
  res.redirect('/');
});

// Ver detalle
app.get('/detalle/:id', (req, res) => {
  const producto = productos.find(p => p.id == req.params.id);
  res.render('detalle', { producto });
});

// Formulario editar
app.get('/editar/:id', (req, res) => {
  const producto = productos.find(p => p.id == req.params.id);
  res.render('editar', { producto });
});

// Guardar edición
app.post('/editar/:id', (req, res) => {
  const producto = productos.find(p => p.id == req.params.id);
  producto.nombre = req.body.nombre;
  producto.precio = parseFloat(req.body.precio);
  res.redirect('/');
});

// Eliminar
app.get('/eliminar/:id', (req, res) => {
  productos = productos.filter(p => p.id != req.params.id);
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});