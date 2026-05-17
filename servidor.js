const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'vistas'));

// Datos en memoria
let productos = [
  {
    id: 1,
    nombre: 'Laptop',
    descripcion: 'Computadora portátil',
    cantidad: 5
  },
  {
    id: 2,
    nombre: 'Mouse',
    descripcion: 'Mouse inalámbrico',
    cantidad: 12
  }
];

// Inicio
app.get('/', (req, res) => {
  res.render('inicio', { productos });
});

// Formulario agregar
app.get('/agregar', (req, res) => {
  res.render('agregar');
});

// Guardar nuevo producto
app.post('/agregar', (req, res) => {
  const nuevo = {
    id: Date.now(),
    nombre: req.body.nombre,
    descripcion: req.body.descripcion,
    cantidad: req.body.cantidad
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
  producto.descripcion = req.body.descripcion;
  producto.cantidad = req.body.cantidad;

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