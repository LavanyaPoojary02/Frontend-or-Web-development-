import React from "react";
function WeatherDetails(props){
    return(
        <div className="weather-details">
            <p>Humidity:{props.current.relative_humidity_2m}</p>
            <p>Feels-like temperature:{props.current.apparent_temperature}</p>
            <p>Wind speed:{props.current.wind_speed_10m}</p>
        </div>
    );
}
export default WeatherDetails;