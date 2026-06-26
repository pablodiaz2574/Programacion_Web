const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_DIR = path.join(__dirname, 'data');
const CONTACTS_FILE = path.join(DATA_DIR, 'contactos.json');
const ORDERS_FILE = path.join(DATA_DIR, 'pedidos.json');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function ensureStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  [CONTACTS_FILE, ORDERS_FILE].forEach((filePath) => {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, '[]', 'utf8');
    }
  });
}

function readJson(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return content.trim() ? JSON.parse(content) : [];
  } catch (error) {
    return [];
  }
}

function appendJson(filePath, item) {
  const records = readJson(filePath);
  records.push(item);
  fs.writeFileSync(filePath, JSON.stringify(records, null, 2), 'utf8');
}

ensureStorage();

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Ruta POST que recibe el formulario de contacto y lo guarda en data/contactos.json.
app.post('/api/contacto', (req, res) => {
  try {
    const { nombre, telefono, correo, motivo, mensaje } = req.body;

    if (!nombre || !telefono || !correo || !motivo || !mensaje) {
      return res.status(400).json({
        ok: false,
        message: 'Todos los campos obligatorios deben estar completos.'
      });
    }

    const contacto = {
      id: Date.now(),
      nombre: String(nombre).trim(),
      telefono: String(telefono).trim(),
      correo: String(correo).trim(),
      motivo: String(motivo).trim(),
      mensaje: String(mensaje).trim(),
      fechaHora: new Date().toISOString()
    };

    appendJson(CONTACTS_FILE, contacto);
    return res.status(201).json({ ok: true, message: 'Contacto guardado correctamente.' });
  } catch (error) {
    return res.status(500).json({ ok: false, message: 'No se pudo guardar el contacto.' });
  }
});

// Ruta POST que recibe el pedido del carrito y lo guarda en data/pedidos.json.
app.post('/api/pedido', (req, res) => {
  try {
    const { cliente, direccion, metodoPago, items, total } = req.body;

    if (!cliente || !direccion || !metodoPago || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        ok: false,
        message: 'El pedido necesita cliente, direccion, metodo de pago y al menos un plato.'
      });
    }

    const pedido = {
      id: Date.now(),
      cliente: String(cliente).trim(),
      direccion: String(direccion).trim(),
      metodoPago: String(metodoPago).trim(),
      items,
      total: Number(total) || 0,
      estado: 'recibido',
      fechaHora: new Date().toISOString()
    };

    appendJson(ORDERS_FILE, pedido);
    return res.status(201).json({ ok: true, message: 'Pedido guardado correctamente.' });
  } catch (error) {
    return res.status(500).json({ ok: false, message: 'No se pudo guardar el pedido.' });
  }
});

app.use((req, res) => {
  res.status(404).json({ ok: false, message: 'Ruta no encontrada.' });
});

app.listen(PORT, () => {
  console.log(`Servidor de Perla Negra activo en http://localhost:${PORT}`);
});
