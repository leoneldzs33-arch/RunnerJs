// ===============================================
// ARCHIVO: public/app.js
// ===============================================
// IMPORTANTE: Reemplaza con tu API Key de OpenWeatherMap
const API_KEY = 'a254bda9651a07845d53d912297c3b89';  // Obtén tu clave gratuita en https://openweathermap.org/api

// URLs de la API - usando el servidor local como proxy (opcional)
const USE_PROXY = false; // Cambia a true si tienes problemas de CORS
const API_BASE_URL = USE_PROXY ? '/api/weather' : 'https://api.openweathermap.org/data/2.5/weather';

// Referencias a elementos del DOM
const loadingEl = document.getElementById('loading');
const weatherCardEl = document.getElementById('weather-card');
const errorContainerEl = document.getElementById('error-container');
const searchFormEl = document.getElementById('search-form');
const cityInputEl = document.getElementById('city-input');

// Iconos del clima
const weatherIcons = {
    'clear sky': 'fas fa-sun',
    'few clouds': 'fas fa-cloud-sun', 
    'scattered clouds': 'fas fa-cloud',
    'broken clouds': 'fas fa-cloud',
    'overcast clouds': 'fas fa-cloud',
    'shower rain': 'fas fa-cloud-rain',
    'rain': 'fas fa-cloud-rain',
    'light rain': 'fas fa-cloud-drizzle',
    'heavy intensity rain': 'fas fa-cloud-showers-heavy',
    'thunderstorm': 'fas fa-bolt',
    'snow': 'fas fa-snowflake',
    'light snow': 'fas fa-snowflake',
    'heavy snow': 'fas fa-snowflake',
    'mist': 'fas fa-smog',
    'fog': 'fas fa-smog',
    'haze': 'fas fa-smog',
    'default': 'fas fa-cloud'
};

// Mapeo de códigos de clima principales
const weatherMainMapping = {
    'Thunderstorm': 'fas fa-bolt',
    'Drizzle': 'fas fa-cloud-drizzle', 
    'Rain': 'fas fa-cloud-rain',
    'Snow': 'fas fa-snowflake',
    'Clear': 'fas fa-sun',
    'Clouds': 'fas fa-cloud',
    'Mist': 'fas fa-smog',
    'Smoke': 'fas fa-smog',
    'Haze': 'fas fa-smog',
    'Fog': 'fas fa-smog'
};

// Inicializar la aplicación
function initApp() {
    console.log('🌤️ Iniciando aplicación del clima...');
    hideAllSections();
    showLoading('Obteniendo tu ubicación...');
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                console.log('📍 Ubicación obtenida:', position.coords);
                const { latitude, longitude } = position.coords;
                getWeatherByCoords(latitude, longitude);
            },
            error => {
                console.error('❌ Error de geolocalización:', error);
                handleGeolocationError(error);
            },
            {
                timeout: 15000,
                enableHighAccuracy: true,
                maximumAge: 300000 // 5 minutos
            }
        );
    } else {
        console.warn('⚠️ Geolocalización no soportada');
        showError('Tu navegador no soporta geolocalización. Busca tu ciudad manualmente.');
    }
}

// Obtener clima por coordenadas
async function getWeatherByCoords(lat, lon) {
    try {
        showLoading('Obteniendo datos del clima...');
        console.log(`🌍 Consultando clima para coordenadas: ${lat}, ${lon}`);
        
        let url;
        if (USE_PROXY) {
            url = `${API_BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
        } else {
            url = `${API_BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`;
        }
        
        const response = await fetch(url);
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(`Error ${response.status}: ${errorData.message || response.statusText}`);
        }
        
        const data = await response.json();
        console.log('✅ Datos del clima recibidos:', data);
        displayWeather(data);
        
    } catch (error) {
        console.error('❌ Error fetching weather:', error);
        
        if (error.message.includes('401')) {
            showError('❌ API Key inválida. Verifica tu clave de OpenWeatherMap.');
        } else if (error.message.includes('429')) {
            showError('⚠️ Límite de consultas excedido. Intenta más tarde.');
        } else if (!navigator.onLine) {
            showError('📶 Sin conexión a internet. Verifica tu conexión.');
        } else {
            showError('❌ Error al obtener los datos del clima. Intenta de nuevo.');
        }
    }
}

// Obtener clima por nombre de ciudad
async function getWeatherByCity(cityName) {
    try {
        showLoading('Buscando ciudad...');
        console.log(`🔍 Buscando clima para: ${cityName}`);
        
        let url;
        if (USE_PROXY) {
            url = `${API_BASE_URL}?q=${encodeURIComponent(cityName)}&appid=${API_KEY}`;
        } else {
            url = `${API_BASE_URL}?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric&lang=es`;
        }
        
        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('🔍 Ciudad no encontrada. Verifica el nombre e intenta de nuevo.');
            }
            const errorData = await response.json().catch(() => ({}));
            throw new Error(`Error ${response.status}: ${errorData.message || response.statusText}`);
        }
        
        const data = await response.json();
        console.log('✅ Datos de ciudad encontrados:', data);
        displayWeather(data);
        
    } catch (error) {
        console.error('❌ Error searching city:', error);
        showError(error.message);
    }
}

// Mostrar datos del clima
function displayWeather(data) {
    try {
        console.log('🎨 Mostrando datos del clima:', data);
        
        const {
            name,
            sys: { country },
            main: { temp, feels_like, humidity, pressure },
            weather: [{ description, main: weatherMain }],
            wind: { speed }
        } = data;

        // Actualizar elementos del DOM
        document.getElementById('location-name').textContent = `${name}, ${country}`;
        document.getElementById('temperature').textContent = `${Math.round(temp)}°C`;
        document.getElementById('description').textContent = description;
        document.getElementById('feels-like').textContent = `${Math.round(feels_like)}°C`;
        document.getElementById('humidity').textContent = `${humidity}%`;
        document.getElementById('wind').textContent = `${Math.round(speed * 3.6)} km/h`;
        document.getElementById('pressure').textContent = `${pressure} hPa`;

        // Actualizar icono del clima
        let iconClass = weatherMainMapping[weatherMain] || 
                       weatherIcons[description.toLowerCase()] || 
                       weatherIcons.default;
        
        document.getElementById('weather-icon').innerHTML = `<i class="${iconClass}"></i>`;

        // Cambiar fondo según el clima
        changeBackground(weatherMain.toLowerCase(), description.toLowerCase());

        // Mostrar tarjeta del clima
        hideAllSections();
        weatherCardEl.classList.remove('hidden');
        
        console.log('✅ Clima mostrado correctamente');
        
    } catch (error) {
        console.error('❌ Error displaying weather:', error);
        showError('Error al procesar los datos del clima.');
    }
}

// Cambiar fondo dinámico
function changeBackground(weatherMain, description) {
    const body = document.body;
    
    console.log(`🎨 Cambiando fondo para: ${weatherMain} / ${description}`);
    
    // Limpiar clases y animaciones existentes
    body.className = '';
    removeWeatherAnimations();

    // Determinar el tipo de clima
    if (weatherMain.includes('clear') || description.includes('clear') || description.includes('sun')) {
        body.classList.add('sunny');
        console.log('☀️ Aplicando tema soleado');
    } else if (weatherMain.includes('rain') || weatherMain.includes('drizzle') || 
               description.includes('rain') || description.includes('drizzle')) {
        body.classList.add('rainy');
        createRainAnimation();
        console.log('🌧️ Aplicando tema lluvioso con animación');
    } else if (weatherMain.includes('snow') || description.includes('snow')) {
        body.classList.add('snowy');
        createSnowAnimation();
        console.log('❄️ Aplicando tema nevado con animación');
    } else {
        body.classList.add('cloudy');
        console.log('☁️ Aplicando tema nublado');
    }
}

// Crear animación de lluvia
function createRainAnimation() {
    const rainContainer = document.createElement('div');
    rainContainer.className = 'rain-container';
    document.body.appendChild(rainContainer);

    for (let i = 0; i < 60; i++) {
        const rainDrop = document.createElement('div');
        rainDrop.className = 'rain-drop';
        rainDrop.style.left = Math.random() * 100 + '%';
        rainDrop.style.animationDelay = Math.random() * 2 + 's';
        rainDrop.style.animationDuration = (Math.random() * 0.5 + 0.5) + 's';
        rainDrop.style.height = (Math.random() * 20 + 10) + 'px';
        rainContainer.appendChild(rainDrop);
    }
}

// Crear animación de nieve
function createSnowAnimation() {
    const snowContainer = document.createElement('div');
    snowContainer.className = 'snow-container';
    document.body.appendChild(snowContainer);

    const snowflakes = ['❄', '❅', '❆', '⛄', '🌨'];
    
    for (let i = 0; i < 40; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        snowflake.style.animationDuration = (Math.random() * 3 + 3) + 's';
        snowflake.style.fontSize = (Math.random() * 10 + 10) + 'px';
        snowflake.style.opacity = Math.random() * 0.6 + 0.4;
        snowContainer.appendChild(snowflake);
    }
}

// Remover animaciones del clima
function removeWeatherAnimations() {
    const rainContainer = document.querySelector('.rain-container');
    const snowContainer = document.querySelector('.snow-container');
    
    if (rainContainer) {
        rainContainer.remove();
        console.log('🗑️ Animación de lluvia removida');
    }
    if (snowContainer) {
        snowContainer.remove();
        console.log('🗑️ Animación de nieve removida');
    }
}

// Manejar errores de geolocalización
function handleGeolocationError(error) {
    let message = '';
    
    switch (error.code) {
        case error.PERMISSION_DENIED:
            message = '📍 Permiso de ubicación denegado. Puedes buscar tu ciudad manualmente.';
            break;
        case error.POSITION_UNAVAILABLE:
            message = '📍 Ubicación no disponible. Intenta buscar tu ciudad manualmente.';
            break;
        case error.TIMEOUT:
            message = '⏰ Tiempo de espera agotado. Intenta buscar tu ciudad manualmente.';
            break;
        default:
            message = '❌ Error desconocido al obtener ubicación. Busca tu ciudad manualmente.';
            break;
    }
    
    showError(message);
}

// Mostrar pantalla de carga
function showLoading(message) {
    hideAllSections();
    loadingEl.querySelector('p').textContent = message;
    loadingEl.classList.remove('hidden');
}

// Mostrar error
function showError(message) {
    hideAllSections();
    document.getElementById('error-message').textContent = message;
    errorContainerEl.classList.remove('hidden');
    searchFormEl.style.display = 'block';
}

// Ocultar todas las secciones
function hideAllSections() {
    loadingEl.classList.add('hidden');
    weatherCardEl.classList.add('hidden');
    errorContainerEl.classList.add('hidden');
}

// Event listeners
searchFormEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const cityName = cityInputEl.value.trim();
    
    if (cityName) {
        getWeatherByCity
    }})