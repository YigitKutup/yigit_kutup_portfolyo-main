document.addEventListener('DOMContentLoaded', () => {
  const weatherCodes = {
    '113': '☀️', // Sunny
    '116': '⛅', // Partly Cloudy
    '119': '☁️', // Cloudy
    '122': '☁️', // Overcast
    '143': '🌫️', // Mist
    // Rainy
    '176': '🌧️', '293': '🌧️', '296': '🌧️', '299': '🌧️', '302': '🌧️', 
    '305': '🌧️', '308': '🌧️', '311': '🌧️', '314': '🌧️', '317': '🌧️', 
    '353': '🌧️', '356': '🌧️', '359': '🌧️',
    // Thunderstorm
    '200': '⛈️', '386': '⛈️', '389': '⛈️', '392': '⛈️', '395': '⛈️',
    // Snowy
    '227': '🌨️', '230': '🌨️', '260': '🌨️', '263': '🌨️', '266': '🌨️', 
    '281': '🌨️', '284': '🌨️', '320': '🌨️', '323': '🌨️', '326': '🌨️', 
    '329': '🌨️', '332': '🌨️', '335': '🌨️', '338': '🌨️', '350': '🌨️', 
    '362': '🌨️', '365': '🌨️', '368': '🌨️', '371': '🌨️', '374': '🌨️', 
    '377': '🌨️'
  };

  function getEmoji(code) {
    return weatherCodes[code] || '🌤️';
  }

  async function fetchCityWeather(cityKey, cityName) {
    try {
      const response = await fetch(`https://wttr.in/${cityName}?format=j1`, {
        headers: {
          'Accept-Language': 'tr'
        }
      });
      
      if (!response.ok) throw new Error('API Hatası');
      
      const data = await response.json();
      const condition = data.current_condition[0];
      
      const temp = condition.temp_C;
      const humidity = condition.humidity;
      const windSpeed = condition.windspeedKmph;
      const code = condition.weatherCode;
      
      // Get Turkish description safely
      let desc = 'Bilinmiyor';
      if (condition.lang_tr && condition.lang_tr[0]) {
        desc = condition.lang_tr[0].value;
      } else if (condition.weatherDesc && condition.weatherDesc[0]) {
        desc = condition.weatherDesc[0].value;
      }

      // Update UI elements
      document.getElementById(`weather-${cityKey}-temp`).textContent = `${temp}°C`;
      document.getElementById(`weather-${cityKey}-desc`).textContent = desc;
      document.getElementById(`weather-${cityKey}-humidity`).textContent = `${humidity}%`;
      document.getElementById(`weather-${cityKey}-wind`).textContent = `${windSpeed} km/s`;
      document.getElementById(`weather-${cityKey}-icon`).textContent = getEmoji(code);
      
    } catch (error) {
      console.error(`${cityName} hava durumu alınamadı:`, error);
      document.getElementById(`weather-${cityKey}-desc`).textContent = 'Veri alınamadı';
      document.getElementById(`weather-${cityKey}-temp`).textContent = '--°C';
      document.getElementById(`weather-${cityKey}-icon`).textContent = '⚠️';
    }
  }

  async function updateAllWeather() {
    // Kırşehir
    await fetchCityWeather('kirsehir', 'Kirsehir');
    // İstanbul
    await fetchCityWeather('istanbul', 'Istanbul');
    
    // Update timestamp
    const now = new Date();
    const timeString = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('weather-update-time').textContent = `Son güncelleme: ${timeString}`;
  }

  // Initial fetch
  updateAllWeather();

  // Refresh every 30 minutes (1800000 ms)
  setInterval(updateAllWeather, 1800000);
});
