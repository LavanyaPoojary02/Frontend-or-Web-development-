import React from "react";
function Forecast(props){
    return(
        <div className="forecast-container">
          {props.daily.time.map((date, index) => (
    <div className="forecast-card" key={date}>
        <h3>{date}</h3>
        <p>Max: {props.daily.temperature_2m_max[index]}°C</p>
        <p>Min: {props.daily.temperature_2m_min[index]}°C</p>
    </div>
))}  
        </div>
    );
}
export default Forecast;