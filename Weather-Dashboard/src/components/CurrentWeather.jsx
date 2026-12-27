import React from "react";

function CurrentWeather({ city, current }) {
    if (!current) return null;

    return (
        <div className="weather-card current-weather">
            <h2>{city}</h2>
            <p className="temperature">
                {current.temperature_2m}°C
            </p>
            <p>Current Temperature</p>
        </div>
    );
}

export default CurrentWeather;