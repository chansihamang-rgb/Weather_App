import React from "react";
import "./LocationNote.css";

const LocationNote = ({ location }) => {
  const getTimeOfDay = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "🌅 Morning";
    if (hour < 18) return "☀️ Afternoon";
    return "🌙 Evening";
  };

  const getGreeting = () => {
    const greetings = [
      "Perfect weather for exploring!",
      "Great day for outdoor activities!",
      "Stay comfortable and enjoy your day!",
      "Weather's looking good today!",
      "Ideal conditions outside!",
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  };

  return (
    <div className="location-note">
      <div className="note-content">
        <div className="time-info">
          <span className="time-emoji">{getTimeOfDay()}</span>
          <span className="current-date">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
        <div className="greeting">{getGreeting()}</div>
      </div>
      <div className="location-tag">
        <span className="tag-icon">📍</span>
        <span className="tag-text">{location}</span>
      </div>
    </div>
  );
};

export default LocationNote;
