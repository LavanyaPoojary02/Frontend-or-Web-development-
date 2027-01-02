import React from "react";
import WaterTracker from "./components/WaterTracker.jsx";
import "./App.css";
function App(){
    return(
    <div className="app">
        <h1>Daily Water Tracker</h1>
        <p>Track your daily water intake and stay hydrated throughout the day</p>
        <WaterTracker />
    </div>
    );
}
export default App;