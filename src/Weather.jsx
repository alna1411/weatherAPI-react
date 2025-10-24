import React, { useState } from "react";
import "./Weather.css"; // Import the CSS for background

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "2d6e6c940a563fbdb3149a74e9200c12"; // <-- Paste your API key

  const fetchWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    try {
      setError("");
      setWeather(null);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (data.cod !== 200) throw new Error(data.message);

      setWeather(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="weather-container text-dark text-center">
      <div className="container py-5">
        <h1 className="display-4 mb-3">Weather App</h1>
        <p className="lead mb-4">Check current weather of any city</p>

        <div className="row justify-content-center mb-4">
          <div className="col-md-6">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Enter city name"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <button className="btn btn-primary ms-2" onClick={fetchWeather}>
                Get Weather
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div className="row justify-content-center mb-4">
            <div className="col-md-6">
              <div className="alert alert-danger">{error}</div>
            </div>
          </div>
        )}

        {weather && (
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="card bg-light bg-opacity-75 shadow text-center">
                <div className="card-body">
                  <h2 className="card-title">
                    {weather.name}, {weather.sys.country}
                  </h2>
                  <h4 className="card-subtitle mb-2 text-muted">
                    {weather.weather[0].description.toUpperCase()}
                  </h4>

                  {/* Weather Icon */}
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                    alt="Weather Icon"
                  />

                  <p className="card-text">Temperature: {weather.main.temp} °C</p>
                  <p className="card-text">Humidity: {weather.main.humidity}%</p>
                  <p className="card-text">Wind Speed: {weather.wind.speed} m/s</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
