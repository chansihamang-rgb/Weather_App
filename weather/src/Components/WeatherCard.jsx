import React from "react";
import "./WeatherCard.css";

const WeatherCard = ({
  city,
  temp,
  condition,
  icon,
  humidity,
  wind,
  feelsLike,
}) => {
  return (
    <div className="weather-card">
      <div className="weather-header">
        <div className="today-label">Today</div>
        <div className="city-name">{city}</div>
      </div>

      <div className="weather-content">
        <div className="temperature-section">
          <div className="temperature-display">
            <span className="temperature-value">{temp}</span>
            <span className="temperature-unit">°C</span>
          </div>
          <div className="weather-description">{condition}</div>
        </div>

        <div className="weather-icon">
          <img
            src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
            alt={condition}
          />
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-row">
          <span className="detail-label">Humidity:</span>
          <span className="detail-value">{humidity}%</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Wind Speed:</span>
          <span className="detail-value">{wind} m/s</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Feels Like:</span>
          <span className="detail-value">{feelsLike}°C</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
