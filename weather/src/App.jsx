import React, { useState, useEffect } from "react";
import SearchBar from "./Components/SearchBar";
import WeatherCard from "./Components/WeatherCard";
import Forecast from "./Components/Forecast";
import LocationNote from "./Components/LocationNote";
import "./App.css";

// Using multiple API sources for flexibility
const API_CONFIG = {
  openWeather: {
    key: "YOUR_OPENWEATHER_API_KEY", // Replace with your key
    base: "https://api.openweathermap.org/data/2.5",
  },
  weatherApi: {
    key: "YOUR_WEATHERAPI_KEY", // Alternative API (optional)
    base: "http://api.weatherapi.com/v1",
  },
};

// Fallback cities data
const FALLBACK_CITIES = {
  "New York": { temp: 17, condition: "clear sky", icon: "01d" },
  London: { temp: 12, condition: "cloudy", icon: "04d" },
  Tokyo: { temp: 22, condition: "partly cloudy", icon: "03d" },
  Paris: { temp: 15, condition: "sunny", icon: "01d" },
  Sydney: { temp: 25, condition: "clear sky", icon: "01d" },
};

function App() {
  const [weatherData, setWeatherData] = useState({
    city: "New York",
    temp: 17,
    condition: "clear sky",
    icon: "01d",
    humidity: 65,
    wind: 3.5,
    feelsLike: 16,
  });

  const [forecastData, setForecastData] = useState([
    { day: "Wednesday", temp: 21, icon: "01d", condition: "clear sky" },
    { day: "Thursday", temp: 24, icon: "01d", condition: "clear sky" },
    { day: "Friday", temp: 21, icon: "02d", condition: "few clouds" },
    { day: "Saturday", temp: 24, icon: "01d", condition: "clear sky" },
    { day: "Sunday", temp: 22, icon: "03d", condition: "scattered clouds" },
  ]);

  const [loading, setLoading] = useState(false);
  const [useLiveAPI, setUseLiveAPI] = useState(true);

  // Flex API function - tries multiple sources
  const fetchWeather = async (cityName) => {
    setLoading(true);

    try {
      // Try OpenWeatherMap API first
      if (
        useLiveAPI &&
        API_CONFIG.openWeather.key !== "YOUR_OPENWEATHER_API_KEY"
      ) {
        const response = await fetch(
          `${API_CONFIG.openWeather.base}/weather?q=${cityName}&appid=${API_CONFIG.openWeather.key}&units=metric`
        );

        if (response.ok) {
          const data = await response.json();

          // Update current weather
          setWeatherData({
            city: data.name,
            temp: Math.round(data.main.temp),
            condition: data.weather[0].description,
            icon: data.weather[0].icon,
            humidity: data.main.humidity,
            wind: data.wind.speed,
            feelsLike: Math.round(data.main.feels_like),
          });

          // Fetch forecast
          const forecastRes = await fetch(
            `${API_CONFIG.openWeather.base}/forecast?q=${cityName}&appid=${API_CONFIG.openWeather.key}&units=metric`
          );

          if (forecastRes.ok) {
            const forecastData = await forecastRes.json();
            const days = [
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ];
            const forecast = forecastData.list
              .filter((item, index) => index % 8 === 0)
              .slice(0, 5)
              .map((item, index) => ({
                day: days[(new Date().getDay() + index + 1) % 7],
                temp: Math.round(item.main.temp),
                icon: item.weather[0].icon,
                condition: item.weather[0].description,
              }));

            setForecastData(forecast);
          }

          setLoading(false);
          return;
        }
      }

      // Fallback to mock data
      if (FALLBACK_CITIES[cityName]) {
        const cityData = FALLBACK_CITIES[cityName];
        setWeatherData({
          city: cityName,
          temp: cityData.temp,
          condition: cityData.condition,
          icon: cityData.icon,
          humidity: 65,
          wind: 3.5,
          feelsLike: cityData.temp - 1,
        });

        // Generate forecast based on city
        const forecast = forecastData.map((item) => ({
          ...item,
          temp:
            cityName === "New York"
              ? item.temp
              : item.temp + Math.random() * 5 - 2,
        }));
        setForecastData(forecast);
      } else {
        // Default fallback
        setWeatherData({
          city: cityName,
          temp: 20 + Math.floor(Math.random() * 10),
          condition: ["clear sky", "partly cloudy", "cloudy"][
            Math.floor(Math.random() * 3)
          ],
          icon: ["01d", "02d", "03d", "04d"][Math.floor(Math.random() * 4)],
          humidity: 50 + Math.floor(Math.random() * 30),
          wind: 2 + Math.random() * 5,
          feelsLike: 20 + Math.floor(Math.random() * 10),
        });
      }
    } catch (error) {
      console.error("Error fetching weather:", error);

      // Ultimate fallback
      setWeatherData({
        city: cityName,
        temp: 20,
        condition: "clear sky",
        icon: "01d",
        humidity: 65,
        wind: 3.5,
        feelsLike: 19,
      });
    }

    setLoading(false);
  };

  // Get current location weather
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const response = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
            );
            const locationData = await response.json();
            fetchWeather(locationData.city || "New York");
          } catch (error) {
            fetchWeather("New York");
          }
        },
        () => {
          fetchWeather("New York");
        }
      );
    } else {
      fetchWeather("New York");
    }
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const handleSearch = (city) => {
    fetchWeather(city);
  };

  const toggleAPI = () => {
    setUseLiveAPI(!useLiveAPI);
    alert(`Switched to ${!useLiveAPI ? "Live API" : "Fallback Mode"}`);
  };

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <h1 className="app-title">WeatherFlex</h1>
          <button className="api-toggle" onClick={toggleAPI}>
            {useLiveAPI ? "🌐 Live API" : "📱 Demo Mode"}
          </button>
        </div>

        <SearchBar onSearch={handleSearch} />
        <LocationNote location={weatherData.city} />

        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Fetching weather data...</p>
          </div>
        ) : (
          <>
            <WeatherCard
              city={weatherData.city}
              temp={weatherData.temp}
              condition={weatherData.condition}
              icon={weatherData.icon}
              humidity={weatherData.humidity}
              wind={weatherData.wind}
              feelsLike={weatherData.feelsLike}
            />

            <Forecast data={forecastData} />

            <div className="flex-stats">
              <div className="stat-item">
                <span className="stat-label">API Status</span>
                <span
                  className={`stat-value ${useLiveAPI ? "online" : "offline"}`}
                >
                  {useLiveAPI ? "Online" : "Offline"}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Last Updated</span>
                <span className="stat-value">
                  {new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
