import React, { useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import NewsItem from './NewsItem';

const popularCities = [
  { name: 'New York', country: 'US' },
  { name: 'London', country: 'UK' },
  { name: 'Dubai', country: 'AE' },
  { name: 'Mumbai', country: 'IN' },
  { name: 'Tokyo', country: 'JP' },
  { name: 'Paris', country: 'FR' },
  { name: 'Sydney', country: 'AU' },
  { name: 'Toronto', country: 'CA' },
  { name: 'Singapore', country: 'SG' },
  { name: 'Berlin', country: 'DE' },
  { name: 'Moscow', country: 'RU' },
  { name: 'Cairo', country: 'EG' },
  { name: 'Rio de Janeiro', country: 'BR' },
  { name: 'Beijing', country: 'CN' },
  { name: 'Istanbul', country: 'TR' },
  { name: 'Karachi', country: 'PK' },
  { name: 'Lagos', country: 'NG' },
  { name: 'Bangkok', country: 'TH' },
  { name: 'Seoul', country: 'KR' },
  { name: 'Mexico City', country: 'MX' },
  { name: 'Jakarta', country: 'ID' },
  { name: 'Nairobi', country: 'KE' },
  { name: 'Rome', country: 'IT' },
  { name: 'Madrid', country: 'ES' },
];

export default function CityNews() {
  const [city, setCity] = useState('');
  const [articles, setArticles] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [searchedCity, setSearchedCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  // Fetch weather using Open-Meteo (free, no API key)
  async function fetchWeather(cityName) {
    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`);
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        setWeather(null);
        return;
      }
      const { latitude, longitude, name, country } = geoData.results[0];
      
      const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`);
      const weatherData = await weatherRes.json();
      
      setWeather({
        name,
        country,
        temp: weatherData.current.temperature_2m,
        feelsLike: weatherData.current.apparent_temperature,
        humidity: weatherData.current.relative_humidity_2m,
        windSpeed: weatherData.current.wind_speed_10m,
        code: weatherData.current.weather_code,
      });
    } catch (err) {
      setWeather(null);
    }
  }

  async function getAPIData(searchCity, pageNum = 1) {
    setLoading(true);
    setError('');
    try {
      let response = await fetch(
        `https://newsapi.org/v2/everything?q=${encodeURIComponent(searchCity)}&language=en&pageSize=24&page=${pageNum}&sortBy=publishedAt&apiKey=05a9bf3cad5d4a2fac2c57c17ab556de`
      );
      response = await response.json();
      if (response.status === 'ok') {
        const filtered = response.articles.filter((x) => x.title !== '[Removed]');
        if (pageNum === 1) {
          setArticles(filtered);
        } else {
          setArticles((prev) => prev.concat(filtered));
        }
        setTotalResults(response.totalResults);
      } else {
        setError(response.message || 'Failed to fetch news');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    }
    setLoading(false);
  }

  async function fetchData() {
    let nextPage = page + 1;
    setPage(nextPage);
    await getAPIData(searchedCity, nextPage);
  }

  function handleSearch(e) {
    e.preventDefault();
    if (!city.trim()) return;
    setPage(1);
    setSearchedCity(city.trim());
    getAPIData(city.trim(), 1);
    fetchWeather(city.trim());
  }

  function handleCityClick(cityName) {
    setCity(cityName);
    setPage(1);
    setSearchedCity(cityName);
    getAPIData(cityName, 1);
    fetchWeather(cityName);
  }

  function getWeatherIcon(code) {
    // WMO Weather interpretation codes
    if (code === 0) return 'wb_sunny'; // Clear sky
    if (code >= 1 && code <= 3) return 'partly_cloudy_day'; // Partly cloudy
    if (code >= 45 && code <= 48) return 'foggy'; // Foggy
    if (code >= 51 && code <= 67) return 'water_drop'; // Drizzle/Rain
    if (code >= 71 && code <= 77) return 'ac_unit'; // Snow
    if (code >= 80 && code <= 82) return 'water_drop'; // Rain showers
    if (code >= 85 && code <= 86) return 'ac_unit'; // Snow showers
    if (code >= 95 && code <= 99) return 'thunderstorm'; // Thunderstorm
    return 'cloud'; // Default
  }

  return (
    <div className="container-fluid">
      {/* City Search Hero */}
      <div className="city-hero">
        <div className="city-hero-content">
          <h2 className="city-hero-title">
            <span className="material-symbols-outlined">location_on</span>
            City News Explorer
          </h2>
          <p className="city-hero-subtitle">Search any city worldwide for real-time news & weather</p>
          
          <form onSubmit={handleSearch} className="city-search-form">
            <div className="city-search-input-wrapper">
              <span className="material-symbols-outlined city-search-icon">search</span>
              <input
                type="text"
                className="city-search-input"
                placeholder="Enter city name (e.g. London, Tokyo, Dubai...)"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <button type="submit" className="city-search-btn" disabled={loading}>
              {loading ? 'Searching...' : 'Get News'}
            </button>
          </form>

          {/* Popular Cities */}
          <div className="popular-cities">
            <p className="popular-cities-label">Popular Cities:</p>
            <div className="popular-cities-list">
              {popularCities.map((c) => (
                <button
                  key={c.name}
                  className={`city-pill ${searchedCity === c.name ? 'active' : ''}`}
                  onClick={() => handleCityClick(c.name)}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Weather Widget */}
      {weather && searchedCity && (
        <div className="weather-widget">
          <div className="weather-card">
            <div className="weather-main">
              <span className="material-symbols-outlined weather-icon">{getWeatherIcon(weather.code)}</span>
              <div>
                <h3 className="weather-temp">{weather.temp}°C</h3>
                <p className="weather-city">{weather.name}, {weather.country}</p>
              </div>
            </div>
            <div className="weather-details">
              <div className="weather-detail">
                <span className="material-symbols-outlined">thermostat</span>
                <span>Feels Like {weather.feelsLike}°C</span>
              </div>
              <div className="weather-detail">
                <span className="material-symbols-outlined">water_drop</span>
                <span>Humidity {weather.humidity}%</span>
              </div>
              <div className="weather-detail">
                <span className="material-symbols-outlined">air</span>
                <span>Wind {weather.windSpeed} km/h</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="feed-error mx-3">
          <span className="material-symbols-outlined">error</span>
          <div>
            <h6>Couldn't fetch news</h6>
            <p>{error}</p>
          </div>
        </div>
      )}

      {/* News Results */}
      {searchedCity && (
        <div className="city-news-results container-fluid">
          <div className="section-divider">
            <span className="section-eyebrow">City Edition</span>
            <h5 className="section-title text-capitalize">Latest from {searchedCity}</h5>
          </div>
          
          {articles.length > 0 ? (
            <InfiniteScroll
              dataLength={articles.length}
              next={fetchData}
              hasMore={articles.length < totalResults}
              loader={
                <div className="my-5 text-center">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              }
            >
              <div className="row">
                {articles.map((item, index) => (
                  <NewsItem
                    key={index}
                    source={item.source.name || 'N/A'}
                    title={item.title}
                    description={item.description}
                    url={item.url}
                    pic={item.urlToImage || '/Faiz/gz.png'}
                    date={item.publishedAt}
                  />
                ))}
              </div>
            </InfiniteScroll>
          ) : (
            !loading && (
              <div className="text-center p-5">
                <span className="material-symbols-outlined" style={{ fontSize: '4rem', color: '#999' }}>search_off</span>
                <h4 className="mt-3 text-muted">No news found for "{searchedCity}"</h4>
                <p className="text-muted">Try searching for a different city name</p>
              </div>
            )
          )}
        </div>
      )}

      {/* Default state - no search yet */}
      {!searchedCity && (
        <div className="text-center p-5 city-default-state">
          <span className="material-symbols-outlined" style={{ fontSize: '5rem', color: '#999' }}>travel_explore</span>
          <h3 className="mt-3 text-muted">Explore News by City</h3>
          <p className="text-muted">Enter any city name above or click on a popular city to get real-time news from around the world</p>
        </div>
      )}
    </div>
  );
}
