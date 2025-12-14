import React, { useState, useEffect } from "react";
import "./SearchBar.css";

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  // Extended city database with story data
  const cityDatabase = [/*
    { name: "New York", story: "The city that never sleeps", emoji: "🗽" },
    { name: "London", story: "Historic city with royal heritage", emoji: "🇬🇧" },
    { name: "Tokyo", story: "Blend of tradition and technology", emoji: "🗼" },
    { name: "Paris", story: "City of Love and Lights", emoji: "🗼" },
    { name: "Sydney", story: "Home to the iconic Opera House", emoji: "🇦🇺" },
    { name: "Dubai", story: "Modern marvel in the desert", emoji: "🏙️" },
    {
      name: "Singapore",
      story: "Garden city with multicultural heritage",
      emoji: "🇸🇬",
    },
    { name: "Berlin", story: "Creative hub with rich history", emoji: "🇩🇪" },
    { name: "Mumbai", story: "Bollywood and bustling markets", emoji: "🇮🇳" },
    { name: "Toronto", story: "Multicultural mosaic in Canada", emoji: "🇨🇦" },
    { name: "Seoul", story: "K-pop and tech innovation", emoji: "🇰🇷" },
    { name: "Hong Kong", story: "East meets West metropolis", emoji: "🇭🇰" },
    { name: "Los Angeles", story: "Hollywood and sunny beaches", emoji: "🎬" },
    {
      name: "Chicago",
      story: "Windy city with stunning architecture",
      emoji: "🇺🇸",
    },
    { name: "Rome", story: "Eternal city with ancient ruins", emoji: "🇮🇹" },
    { name: "Istanbul", story: "Where continents meet", emoji: "🕌" },
    {
      name: "Rio de Janeiro",
      story: "Carnival and beautiful beaches",
      emoji: "🇧🇷",
    },
    { name: "Cairo", story: "Gateway to the pyramids", emoji: "🇪🇬" },
    { name: "Cape Town", story: "Where mountains meet the ocean", emoji: "🇿🇦" },*/
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity("");
      setShowDropdown(false);
    }
  };

  const handleCitySelect = (selectedCity) => {
    onSearch(selectedCity);
    setCity("");
    setShowDropdown(false);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setCity(value);

    if (value.trim()) {
      const filtered = cityDatabase
        .filter((item) => item.name.toLowerCase().includes(value.toLowerCase()))
        .slice(0, 8);
      setSuggestions(filtered);
      setShowDropdown(true);
    } else {
      setSuggestions([]);
      setShowDropdown(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };

  return (
    <div className="search-container" onKeyDown={handleKeyDown}>
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            value={city}
            onChange={handleInputChange}
            onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
            placeholder="Enter a City..."
            className="search-input"
            autoComplete="off"
          />
          <button type="submit" className="search-button">
            Get Weather
          </button>
        </div>
      </form>

      {showDropdown && suggestions.length > 0 && (
        <div className="suggestions-dropdown">
          {suggestions.map((city, index) => (
            <div
              key={index}
              className="suggestion-item"
              onClick={() => handleCitySelect(city.name)}
            >
              <div className="suggestion-main">
                <span className="city-emoji">{city.emoji}</span>
                <span className="city-name">{city.name}</span>
              </div>
              <div className="city-story">{city.story}</div>
            </div>
          ))}
        </div>
      )}

      <div className="popular-section">
        <div className="section-header">
          <span className="section-icon">🌟</span>
          <span>Popular Destinations</span>
        </div>
        <div className="popular-grid">
          {cityDatabase.slice(0, 8).map((city, index) => (
            <button
              key={index}
              className="city-button"
              onClick={() => handleCitySelect(city.name)}
              title={city.story}
            >
              <span className="button-emoji">{city.emoji}</span>
              <span className="button-name">{city.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
