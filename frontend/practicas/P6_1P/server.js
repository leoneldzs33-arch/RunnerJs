const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000; // Puedes usar otro puerto si está ocupado

// Servir archivos estáticos (como bajo.jpg)
app.use(express.static(__dirname));

// Ruta principal para tu Landing_Page.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Landing_Page.html'));
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
