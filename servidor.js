const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 10000;

// Configuración
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'vistas'));

// Datos en memoria
let productos = [
  {
    id: 1,
    nombre: 'Laptop',
    precio: 15000
  },
  {
    id: 2,
    nombre: 'Mouse',
    precio: 350
  }
];

// Página principal
app.get('/', (req, res) => {
  res.render('inicio', { productos });
});

// Alias para compatibilidad con /nuevo
app.get('/nuevo', (req, res) => {
  res.render('agregar');
});

// Mostrar formulario para agregar
app.get('/agregar', (req, res) => {
  res.render('agregar');
});

// Guardar nuevo producto (acepta /agregar y /nuevo)
app.post('/agregar', (req, res) => {
  const nuevoProducto = {
    id: Date.now(),
    nombre: req.body.nombre,
    precio: req.body.precio
  };

  productos.push(nuevoProducto);
  res.redirect('/');
});

app.post('/nuevo', (req, res) => {
  const nuevoProducto = {
    id: Date.now(),
    nombre: req.body.nombre,
    precio: req.body.precio
  };

  productos.push(nuevoProducto);
  res.redirect('/');
});

// Ver detalle
app.get('/detalle/:id', (req, res) => {
  const producto = productos.find(p => p.id == req.params.id);

  if (!producto) {
    return res.redirect('/');
  }

  res.render('detalle', { producto });
});

// Formulario de edición
app.get('/editar/:id', (req, res) => {
  const producto = productos.find(p => p.id == req.params.id);

  if (!producto) {
    return res.redirect('/');
  }

  res.render('editar', { producto });
});

// Guardar edición
app.post('/editar/:id', (req, res) => {
  const producto = productos.find(p => p.id == req.params.id);

  if (!producto) {
    return res.redirect('/');
  }

  producto.nombre = req.body.nombre;
  producto.precio = req.body.precio;

  res.redirect('/');
});

// Eliminar producto
app.get('/eliminar/:id', (req, res) => {
  productos = productos.filter(p => p.id != req.params.id);
  res.redirect('/');
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
