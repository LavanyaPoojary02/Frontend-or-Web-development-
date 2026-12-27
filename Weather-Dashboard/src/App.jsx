import React, { useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import CurrentWeather from "./components/CurrentWeather.jsx";
import WeatherDetails from "./components/WeatherDetails.jsx";
import Forecast from "./components/Forecast.jsx";
import "./App.css";

function App(){
    const [searchedCity, setSearchedCity] = useState("");
    const [weatherData,setWeatherData]=useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function handleSearch(city){
        setSearchedCity(city);
        fetchWeather(city);
    }
    async function fetchWeather(city){
        setLoading(true);
        setError("");
        try{
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
        const geoData = await geoResponse.json();
        if (!geoData.results || geoData.results.length === 0) {
            alert("City is not found");
            return;
        }
            const latitude = geoData.results[0].latitude;
            const longitude = geoData.results[0].longitude;
            const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto`);
            const weatherDataResult = await weatherResponse.json();
            setWeatherData(weatherDataResult);
    }catch(error){
        setError("Unable to fetch weather data");
        console.error(error);
    }finally{
        setLoading(false);
    }
    }
   return (
    <div className="app">
        <h1>Weather Dashboard</h1>

        <SearchBar onSearch={handleSearch} />

        {loading && <p className="loading">Loading weather...</p>}
        {error && <p className="error">{error}</p>}

        {weatherData && (
            <>
                <CurrentWeather
                    city={searchedCity}
                    current={weatherData.current}
                />

                <WeatherDetails current={weatherData.current} />

                <Forecast daily={weatherData.daily} />
            </>
        )}
    </div>
);
}
export default App;