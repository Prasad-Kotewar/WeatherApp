

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import "./SearchBox.css";

export default function SearchBox({ updateInfo }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "139441a0a7d427ae210ff74547188999";

  const getWeatherInfo = async () => {
    let response = await fetch(
      `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );
    //       let response= await fetch(`${API_URL}?q=${City}&appid=${API_KEy}&units=metric`)

    if (!response.ok) {
      throw new Error("City not found");
    }

    let jsonResponse = await response.json();

    return {
      city: city,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      feelslike: jsonResponse.main.feels_like,
      weather: jsonResponse.weather[0].description,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(false);
      const newInfo = await getWeatherInfo();
      updateInfo(newInfo);
      setCity("");
    } catch {
      setError(true);
    }
  };

  return (
    <div className="searchBox">
      <form onSubmit={handleSubmit} className="search-form">
        <TextField
          label="Enter city"
          variant="outlined"
          size="small"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
          className="search-input"
        />

        <Button
          variant="contained"
          type="submit"
          className="search-btn"
        >
          Search
        </Button>
      </form>

      {error && <p className="error-text">City not found</p>}
    </div>
  );
}