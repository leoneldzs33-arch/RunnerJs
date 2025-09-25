// backend/server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: '*' }));
app.use(express.json());

// DATA
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'scores.json');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]', 'utf8');

// API
const scoresRouter = require('./scores.routes')(DATA_FILE);
app.use('/api/scores', scoresRouter);
app.get('/api/health', (_req, res) => res.json({ ok: true }));

// --- SERVIR FRONTEND ---
// Ruta absoluta a /frontend (carpeta hermana de /backend)
const FRONTEND_DIR = path.resolve(__dirname, '..', 'frontend');
app.use(express.static(FRONTEND_DIR));

// Asegura index en raíz
app.get('/', (_req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, 'index.html'));
});

// (Opcional) Enrutar /proyecto y /practicas si accedes sin archivo
app.get(['/proyecto', '/proyecto/*', '/practicas', '/practicas/*'], (req, res, next) => {
  // Si pidió un archivo real, que siga static; si no, cae en índice o 404
  const requested = path.join(FRONTEND_DIR, req.path);
  if (fs.existsSync(requested) && fs.statSync(requested).isFile()) return next();
  // redirige a index para navegación básica
  return res.sendFile(path.join(FRONTEND_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`RunnerJS escuchando en http://localhost:${PORT}`);
});
