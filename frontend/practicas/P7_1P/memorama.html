// ============================================
// JUEGO DE MEMORIA CON NODE.JS Y EXPRESS
// ============================================

// IMPORTAR DEPENDENCIAS NECESARIAS
const express = require('express');
const path = require('path');
const fs = require('fs');

// CREAR INSTANCIA DE EXPRESS
const app = express();
const PORT = process.env.PORT || 3000;

// CONFIGURAR EXPRESS PARA SERVIR ARCHIVOS ESTÁTICOS
app.use(express.static('public'));
app.use(express.json());

// DATOS DEL JUEGO - EMOJIS PARA LAS CARTAS
const gameData = {
    emojis: ['🐶', '🐱', '🐼', '🦊', '🐸', '🦄'],
    // Almacenar puntuaciones (en producción usarías una base de datos)
    scores: []
};

// ============================================
// RUTAS DEL SERVIDOR
// ============================================

/**
 * RUTA PRINCIPAL - SERVIR LA PÁGINA DEL JUEGO
 */
app.get('/', (req, res) => {
    const htmlContent = generateGameHTML();
    res.send(htmlContent);
});

/**
 * API PARA OBTENER CONFIGURACIÓN DEL JUEGO
 */
app.get('/api/game-config', (req, res) => {
    // Crear pares de cartas (2 de cada emoji)
    let cardValues = [];
    gameData.emojis.forEach(emoji => {
        cardValues.push(emoji, emoji);
    });
    
    // Mezclar cartas usando algoritmo Fisher-Yates
    cardValues = shuffleArray(cardValues);
    
    res.json({
        cards: cardValues,
        totalPairs: gameData.emojis.length
    });
});

/**
 * API PARA GUARDAR PUNTUACIÓN
 */
app.post('/api/save-score', (req, res) => {
    const { attempts, time, efficiency } = req.body;
    
    // Validar datos recibidos
    if (!attempts || !time || !efficiency) {
        return res.status(400).json({ error: 'Datos incompletos' });
    }
    
    // Crear objeto de puntuación
    const score = {
        id: Date.now(),
        attempts: parseInt(attempts),
        time: parseInt(time),
        efficiency: parseFloat(efficiency),
        date: new Date().toISOString()
    };
    
    // Agregar a la lista de puntuaciones
    gameData.scores.push(score);
    
    // Mantener solo las mejores 10 puntuaciones
    gameData.scores.sort((a, b) => b.efficiency - a.efficiency);
    gameData.scores = gameData.scores.slice(0, 10);
    
    res.json({ message: 'Puntuación guardada', score });
});

/**
 * API PARA OBTENER MEJORES PUNTUACIONES
 */
app.get('/api/leaderboard', (req, res) => {
    res.json({
        scores: gameData.scores.slice(0, 5) // Top 5
    });
});

// ============================================
// FUNCIONES AUXILIARES
// ============================================

/**
 * FUNCIÓN PARA MEZCLAR ARRAY ALEATORIAMENTE
 * Implementa el algoritmo Fisher-Yates
 */
function shuffleArray(array) {
    let shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

/**
 * FUNCIÓN PARA GENERAR EL HTML COMPLETO DEL JUEGO
 */
function generateGameHTML() {
    return `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Juego de Memoria - Node.js</title>
    <style>
        /* ============================================ */
        /* ESTILOS CSS DEL JUEGO DE MEMORIA */
        /* ============================================ */
        
        /* RESET Y CONFIGURACIÓN BÁSICA */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 20px;
            color: white;
        }

        /* ENCABEZADO DEL JUEGO */
        .game-header {
            text-align: center;
            margin-bottom: 30px;
        }

        .game-title {
            font-size: 2.5rem;
            font-weight: bold;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .server-info {
            font-size: 0.9rem;
            opacity: 0.8;
            background: rgba(255,255,255,0.1);
            padding: 8px 16px;
            border-radius: 20px;
            backdrop-filter: blur(5px);
        }

        /* PANEL DE ESTADÍSTICAS */
        .stats-panel {
            display: flex;
            justify-content: center;
            gap: 30px;
            margin-bottom: 30px;
            flex-wrap: wrap;
        }

        .stat-item {
            background: rgba(255,255,255,0.2);
            padding: 15px 25px;
            border-radius: 15px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.3);
            text-align: center;
            min-width: 120px;
        }

        .stat-label {
            font-size: 0.9rem;
            opacity: 0.8;
            margin-bottom: 5px;
        }

        .stat-value {
            font-size: 1.8rem;
            font-weight: bold;
        }

        /* TABLERO DE JUEGO */
        .game-board {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 15px;
            max-width: 480px;
            width: 100%;
            margin-bottom: 30px;
        }

        /* CARTAS */
        .card {
            position: relative;
            width: 100%;
            height: 100px;
            perspective: 1000px;
            cursor: pointer;
        }

        .card-inner {
            position: relative;
            width: 100%;
            height: 100%;
            text-align: center;
            transition: transform 0.6s;
            transform-style: preserve-3d;
        }

        .card.flipped .card-inner {
            transform: rotateY(180deg);
        }

        .card-front, .card-back {
            position: absolute;
            width: 100%;
            height: 100%;
            backface-visibility: hidden;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 15px;
            box-shadow: 0 8px 16px rgba(0,0,0,0.2);
            border: 3px solid rgba(255,255,255,0.3);
        }

        .card-front {
            background: linear-gradient(45deg, #ff6b6b, #ee5a6f);
            font-size: 2.5rem;
            transform: rotateY(180deg);
        }

        .card-back {
            background: linear-gradient(45deg, #4ecdc4, #44a08d);
            font-size: 2rem;
            color: white;
        }

        .card.matched .card-front {
            background: linear-gradient(45deg, #51cf66, #69db7c);
            animation: matchPulse 0.6s ease-in-out;
        }

        @keyframes matchPulse {
            0% { transform: rotateY(180deg) scale(1); }
            50% { transform: rotateY(180deg) scale(1.1); }
            100% { transform: rotateY(180deg) scale(1); }
        }

        /* BOTONES */
        .controls {
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
            justify-content: center;
            margin-bottom: 20px;
        }

        .btn {
            padding: 12px 30px;
            font-size: 1.1rem;
            font-weight: bold;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }

        .btn-restart {
            background: linear-gradient(45deg, #ff6b6b, #ee5a6f);
            color: white;
        }

        .btn-scores {
            background: linear-gradient(45deg, #4ecdc4, #44a08d);
            color: white;
        }

        .btn:active {
            transform: translateY(2px);
            box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        /* MODAL */
        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 1000;
            justify-content: center;
            align-items: center;
        }

        .modal-content {
            background: white;
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            color: #333;
            max-width: 400px;
            margin: 20px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
            max-height: 80vh;
            overflow-y: auto;
        }

        .modal-title {
            font-size: 2.5rem;
            color: #51cf66;
            margin-bottom: 20px;
        }

        .modal-stats {
            font-size: 1.2rem;
            margin-bottom: 30px;
            color: #666;
        }

        /* TABLA DE PUNTUACIONES */
        .leaderboard-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }

        .leaderboard-table th,
        .leaderboard-table td {
            padding: 10px;
            border-bottom: 1px solid #eee;
            text-align: left;
        }

        .leaderboard-table th {
            background-color: #f5f5f5;
            font-weight: bold;
        }

        /* RESPONSIVO */
        @media (max-width: 480px) {
            .game-board {
                grid-template-columns: repeat(3, 1fr);
                gap: 10px;
            }
            
            .card {
                height: 80px;
            }
            
            .card-front, .card-back {
                font-size: 2rem;
            }
            
            .game-title {
                font-size: 2rem;
            }
            
            .stats-panel {
                gap: 15px;
            }
        }

        /* ANIMACIÓN DE CARGA */
        .loading {
            display: inline-block;
            width: 20px;
            height: 20px;
            border: 3px solid #ffffff;
            border-radius: 50%;
            border-top-color: transparent;
            animation: spin 1s ease-in-out infinite;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        /* ANIMACIÓN DE APARICIÓN DE CARTAS */
        .card {
            animation: cardAppear 0.6s ease-out;
            animation-fill-mode: both;
        }

        @keyframes cardAppear {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    </style>
</head>
<body>
    <!-- ENCABEZADO -->
    <div class="game-header">
        <h1 class="game-title">🧠 Juego de Memoria</h1>
        <div class="server-info">🚀 Powered by Node.js + Express</div>
    </div>

    <!-- ESTADÍSTICAS -->
    <div class="stats-panel">
        <div class="stat-item">
            <div class="stat-label">Intentos</div>
            <div class="stat-value" id="attempts">0</div>
        </div>
        <div class="stat-item">
            <div class="stat-label">Tiempo</div>
            <div class="stat-value" id="timer">00:00</div>
        </div>
        <div class="stat-item">
            <div class="stat-label">Pares</div>
            <div class="stat-value" id="pairs">0/6</div>
        </div>
    </div>

    <!-- TABLERO -->
    <div class="game-board" id="gameBoard">
        <div class="loading"></div>
    </div>

    <!-- CONTROLES -->
    <div class="controls">
        <button class="btn btn-restart" onclick="restartGame()">🔄 Nuevo Juego</button>
        <button class="btn btn-scores" onclick="showLeaderboard()">🏆 Puntuaciones</button>
    </div>

    <!-- MODAL DE VICTORIA -->
    <div class="modal" id="victoryModal">
        <div class="modal-content">
            <h2 class="modal-title">🎉 ¡Felicitaciones!</h2>
            <div class="modal-stats" id="modalStats"></div>
            <button class="btn btn-restart" onclick="restartGame()">🎮 Jugar de Nuevo</button>
        </div>
    </div>

    <!-- MODAL DE PUNTUACIONES -->
    <div class="modal" id="leaderboardModal">
        <div class="modal-content">
            <h2 class="modal-title">🏆 Mejores Puntuaciones</h2>
            <div id="leaderboardContent">
                <div class="loading"></div>
            </div>
            <button class="btn btn-restart" onclick="closeModal('leaderboardModal')">❌ Cerrar</button>
        </div>
    </div>

    <script>
        // ============================================
        // JAVASCRIPT DEL JUEGO DE MEMORIA
        // ============================================
        
        // VARIABLES GLOBALES
        let gameBoard = document.getElementById('gameBoard');
        let attemptsElement = document.getElementById('attempts');
        let timerElement = document.getElementById('timer');
        let pairsElement = document.getElementById('pairs');
        let victoryModal = document.getElementById('victoryModal');
        let leaderboardModal = document.getElementById('leaderboardModal');
        let modalStats = document.getElementById('modalStats');

        // ESTADO DEL JUEGO
        let cards = [];
        let flippedCards = [];
        let matchedPairs = 0;
        let attempts = 0;
        let totalPairs = 6;
        let gameStarted = false;
        let gameTimer = null;
        let startTime = null;

        /**
         * INICIALIZAR JUEGO CARGANDO CONFIGURACIÓN DESDE EL SERVIDOR
         */
        async function initGame() {
            try {
                // Resetear estado
                resetGameState();
                
                // Mostrar indicador de carga
                gameBoard.innerHTML = '<div class="loading"></div>';
                
                // Obtener configuración del servidor
                const response = await fetch('/api/game-config');
                const gameConfig = await response.json();
                
                // Actualizar variables globales
                totalPairs = gameConfig.totalPairs;
                
                // Crear cartas en el DOM
                createCards(gameConfig.cards);
                
                // Actualizar interfaz
                updateStats();
                
            } catch (error) {
                console.error('Error al inicializar el juego:', error);
                gameBoard.innerHTML = '<p>Error al cargar el juego. Inténtalo de nuevo.</p>';
            }
        }

        /**
         * RESETEAR ESTADO DEL JUEGO
         */
        function resetGameState() {
            cards = [];
            flippedCards = [];
            matchedPairs = 0;
            attempts = 0;
            gameStarted = false;
            startTime = null;

            if (gameTimer) {
                clearInterval(gameTimer);
                gameTimer = null;
            }
        }

        /**
         * CREAR CARTAS EN EL DOM
         */
        function createCards(cardValues) {
            gameBoard.innerHTML = '';
            
            cardValues.forEach((value, index) => {
                const card = document.createElement('div');
                card.className = 'card';
                card.dataset.value = value;
                card.dataset.index = index;
                
                // Animación escalonada
                card.style.animationDelay = \`\${index * 0.1}s\`;

                card.innerHTML = \`
                    <div class="card-inner">
                        <div class="card-front">\${value}</div>
                        <div class="card-back">?</div>
                    </div>
                \`;

                card.addEventListener('click', () => handleCardClick(card));
                gameBoard.appendChild(card);
            });
        }

        /**
         * MANEJAR CLICK EN CARTA
         */
        function handleCardClick(card) {
            // Verificar si la carta ya está volteada o emparejada
            if (card.classList.contains('flipped') || card.classList.contains('matched')) {
                return;
            }

            // Iniciar juego en el primer clic
            if (!gameStarted) {
                startGame();
            }

            // Voltear carta
            card.classList.add('flipped');
            flippedCards.push(card);

            // Verificar coincidencias cuando hay 2 cartas volteadas
            if (flippedCards.length === 2) {
                attempts++;
                updateStats();
                
                setTimeout(() => {
                    checkForMatch();
                }, 600);
            }
        }

        /**
         * VERIFICAR COINCIDENCIAS
         */
        function checkForMatch() {
            const [card1, card2] = flippedCards;
            const value1 = card1.dataset.value;
            const value2 = card2.dataset.value;

            if (value1 === value2) {
                // ¡COINCIDENCIA!
                card1.classList.add('matched');
                card2.classList.add('matched');
                matchedPairs++;
                updateStats();

                // Verificar si el juego está completo
                if (matchedPairs === totalPairs) {
                    setTimeout(() => {
                        endGame();
                    }, 500);
                }
            } else {
                // NO HAY COINCIDENCIA
                setTimeout(() => {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                }, 1000);
            }

            flippedCards = [];
        }

        /**
         * INICIAR TEMPORIZADOR
         */
        function startGame() {
            gameStarted = true;
            startTime = Date.now();
            
            gameTimer = setInterval(() => {
                updateTimer();
            }, 1000);
        }

        /**
         * ACTUALIZAR TEMPORIZADOR
         */
        function updateTimer() {
            if (!startTime) return;
            
            const elapsed = Math.floor((Date.now() - startTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            
            timerElement.textContent = 
                \`\${minutes.toString().padStart(2, '0')}:\${seconds.toString().padStart(2, '0')}\`;
        }

        /**
         * ACTUALIZAR ESTADÍSTICAS
         */
        function updateStats() {
            attemptsElement.textContent = attempts;
            pairsElement.textContent = \`\${matchedPairs}/\${totalPairs}\`;
        }

        /**
         * TERMINAR JUEGO Y MOSTRAR MODAL
         */
        async function endGame() {
            // Parar temporizador
            if (gameTimer) {
                clearInterval(gameTimer);
                gameTimer = null;
            }

            // Calcular estadísticas finales
            const finalTime = Math.floor((Date.now() - startTime) / 1000);
            const minutes = Math.floor(finalTime / 60);
            const seconds = finalTime % 60;
            const timeString = \`\${minutes.toString().padStart(2, '0')}:\${seconds.toString().padStart(2, '0')}\`;
            const efficiency = Math.round((totalPairs / attempts) * 100);

            // Mostrar estadísticas en modal
            modalStats.innerHTML = \`
                <p><strong>Tiempo:</strong> \${timeString}</p>
                <p><strong>Intentos:</strong> \${attempts}</p>
                <p><strong>Eficiencia:</strong> \${efficiency}%</p>
            \`;

            // Guardar puntuación en el servidor
            try {
                await fetch('/api/save-score', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        attempts: attempts,
                        time: finalTime,
                        efficiency: efficiency
                    })
                });
            } catch (error) {
                console.error('Error al guardar puntuación:', error);
            }

            // Mostrar modal
            victoryModal.style.display = 'flex';
        }

        /**
         * REINICIAR JUEGO
         */
        function restartGame() {
            closeModal('victoryModal');
            closeModal('leaderboardModal');
            initGame();
        }

        /**
         * MOSTRAR TABLA DE PUNTUACIONES
         */
        async function showLeaderboard() {
            try {
                leaderboardModal.style.display = 'flex';
                document.getElementById('leaderboardContent').innerHTML = '<div class="loading"></div>';
                
                const response = await fetch('/api/leaderboard');
                const data = await response.json();
                
                let content = '';
                if (data.scores && data.scores.length > 0) {
                    content = \`
                        <table class="leaderboard-table">
                            <thead>
                                <tr>
                                    <th>Pos.</th>
                                    <th>Eficiencia</th>
                                    <th>Tiempo</th>
                                    <th>Intentos</th>
                                </tr>
                            </thead>
                            <tbody>
                    \`;
                    
                    data.scores.forEach((score, index) => {
                        const minutes = Math.floor(score.time / 60);
                        const seconds = score.time % 60;
                        const timeString = \`\${minutes}:\${seconds.toString().padStart(2, '0')}\`;
                        
                        content += \`
                            <tr>
                                <td>\${index + 1}</td>
                                <td>\${score.efficiency}%</td>
                                <td>\${timeString}</td>
                                <td>\${score.attempts}</td>
                            </tr>
                        \`;
                    });
                    
                    content += '</tbody></table>';
                } else {
                    content = '<p>¡Aún no hay puntuaciones! Sé el primero en jugar.</p>';
                }
                
                document.getElementById('leaderboardContent').innerHTML = content;
                
            } catch (error) {
                console.error('Error al cargar puntuaciones:', error);
                document.getElementById('leaderboardContent').innerHTML = '<p>Error al cargar las puntuaciones.</p>';
            }
        }

        /**
         * CERRAR MODAL
         */
        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }

        // INICIALIZAR JUEGO AL CARGAR LA PÁGINA
        window.addEventListener('load', () => {
            initGame();
        });
    </script>
</body>
</html>
    `;
}

// ============================================
// INICIAR SERVIDOR
// ============================================

/**
 * INICIAR EL SERVIDOR EXPRESS
 */
app.listen(PORT, () => {
    console.log('🎮 ========================================');
    console.log('🧠 JUEGO DE MEMORIA - SERVIDOR INICIADO');
    console.log('🎮 ========================================');
    console.log(`📡 Servidor corriendo en: http://localhost:${PORT}`);
    console.log(`🌟 Características habilitadas:`);
    console.log(`   ✅ Juego de memoria interactivo`);
    console.log(`   ✅ Sistema de puntuaciones`);
    console.log(`   ✅ API RESTful`);
    console.log(`   ✅ Diseño responsivo`);
    console.log(`🎯 Abrir en navegador: http://localhost:${PORT}`);
    console.log('🎮 ========================================');
});

// MANEJO DE ERRORES DEL SERVIDOR
app.on('error', (err) => {
    console.error('❌ Error en el servidor:', err);
});

// MANEJO DE CIERRE GRACEFUL
process.on('SIGINT', () => {
    console.log('\\n🛑 Cerrando servidor...');
    process.exit(0);
});