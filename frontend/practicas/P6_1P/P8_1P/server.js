// ===============================================
// ARCHIVO: server.js
// ===============================================
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Ruta para obtener el clima (opcional - proxy para evitar CORS)
app.get('/api/weather', async (req, res) => {
    try {
        const { lat, lon, q, appid } = req.query;
        
        let apiUrl = 'https://api.openweathermap.org/data/2.5/weather?';
        
        if (lat && lon) {
            apiUrl += `lat=${lat}&lon=${lon}&`;
        } else if (q) {
            apiUrl += `q=${encodeURIComponent(q)}&`;
        } else {
            return res.status(400).json({ error: 'Se requiere lat/lon o nombre de ciudad' });
        }
        
        apiUrl += `appid=${appid}&units=metric&lang=es`;
        
        const fetch = (await import('node-fetch')).default;
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        if (!response.ok) {
            return res.status(response.status).json(data);
        }
        
        res.json(data);
    } catch (error) {
        console.error('Error en proxy del clima:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🌤️  Servidor iniciado en http://localhost:${PORT}`);
    console.log('📍 Presiona Ctrl+C para detener el servidor');
    console.log('🔑 No olvides configurar tu API Key en el archivo index.html');
});
