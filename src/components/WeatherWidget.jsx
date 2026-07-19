import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  CloudSun, 
  CloudRain, 
  Snowflake, 
  CloudDrizzle, 
  CloudLightning, 
  Cloud, 
  Wind, 
  Droplets, 
  Thermometer, 
  AlertCircle 
} from 'lucide-react';
import { fetchWeatherByCoords } from '../services/api';

const WeatherWidget = ({ lat, lng }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadWeather = async () => {
      setLoading(true);
      const data = await fetchWeatherByCoords(lat, lng);
      if (active) {
        setWeather(data);
        setLoading(false);
      }
    };
    if (lat && lng) {
      loadWeather();
    }
    return () => {
      active = false;
    };
  }, [lat, lng]);

  const getWeatherIcon = (iconName) => {
    const props = { size: 36, style: { color: 'var(--primary-color)' } };
    switch (iconName) {
      case 'sun': return <Sun {...props} />;
      case 'cloud-sun': return <CloudSun {...props} />;
      case 'cloud-rain': return <CloudRain {...props} />;
      case 'cloud-snow': return <Snowflake {...props} />;
      case 'cloud-drizzle': return <CloudDrizzle {...props} />;
      case 'cloud-lightning': return <CloudLightning {...props} />;
      default: return <Cloud {...props} />;
    }
  };

  if (loading) {
    return (
      <div className="sidebar-widget flex-center" style={{ minHeight: '160px' }}>
        <div className="spinner" style={{ width: '32px', height: '32px' }} />
      </div>
    );
  }

  if (!weather || weather.error) {
    return (
      <div className="sidebar-widget">
        <h4 className="widget-title">
          <CloudSun size={18} />
          <span>Local Weather</span>
        </h4>
        <div className="flex-center" style={{ gap: '0.5rem', color: 'var(--danger-text)', padding: '1rem 0' }}>
          <AlertCircle size={18} />
          <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>
            {weather?.error || 'Weather could not be loaded.'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="sidebar-widget animate-fade-in">
      <h4 className="widget-title">
        <CloudSun size={18} />
        <span>Local Weather</span>
      </h4>
      <div className="weather-main-temp">
        {getWeatherIcon(weather.icon)}
        <div>
          <span className="weather-big-temp">{weather.temp}°C</span>
          <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'capitalize' }}>
            {weather.condition}
          </p>
        </div>
      </div>

      <div className="weather-widget-grid">
        <div className="weather-metric">
          <Thermometer size={18} style={{ color: 'var(--secondary-color)' }} />
          <div className="weather-metric-info">
            <span className="weather-metric-label">Feels Like</span>
            <span className="weather-metric-val">{weather.feelsLike}°C</span>
          </div>
        </div>

        <div className="weather-metric">
          <Droplets size={18} style={{ color: 'var(--secondary-color)' }} />
          <div className="weather-metric-info">
            <span className="weather-metric-label">Humidity</span>
            <span className="weather-metric-val">{weather.humidity}%</span>
          </div>
        </div>

        <div className="weather-metric" style={{ gridColumn: 'span 2' }}>
          <Wind size={18} style={{ color: 'var(--secondary-color)' }} />
          <div className="weather-metric-info">
            <span className="weather-metric-label">Wind Speed</span>
            <span className="weather-metric-val">{weather.windSpeed} km/h</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
