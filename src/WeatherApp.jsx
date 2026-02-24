

import { useState } from "react";
import SearchBox from "./SearchBox";
// import InfoBox from "./InfoBox";
import InfoBox from "./infoBox";
import "./weatherApp.css";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Pune",
    feelslike: 27.24,
    humidity: 33,
    temp: 28,
    tempMax: 28,
    tempMin: 28,
    weather: "clear sky",
  });

  const [darkMode, setDarkMode] = useState(false);

  const UpdateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div
      className={`app
         ${
        darkMode ? "dark" : "light"
      } 
      ${
        weatherInfo.humidity > 70
          ? "rainy"
          : weatherInfo.temp > 20
          ? "sunny"
          : "cold"
      }`}
    >
      <div className="weather-container">
        <div className="header">
          <h1>Weather App</h1>
          <button
            className="mode-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode }
          </button>
        </div>

        <SearchBox updateInfo={UpdateInfo} />
        <InfoBox info={weatherInfo} />
      </div>
    </div>
  );
}