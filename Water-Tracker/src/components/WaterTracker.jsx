import React, { useState } from "react";
function WaterTracker(){
    const [water,setWater]=useState(0);
    const remainingWater = 2000 - water;
    const progress = (water / 2000) * 100;
    function WaterConsume(){
        setWater((prevWater) => prevWater + 250);
    }
    function resetWater(){
        setWater(0);
    }
    return(
        <div className="water-tracker">
          <h2> Daily Water Goal</h2> 
          <p>2000 ml</p>
          <h2>Water Consumed</h2>
          <p>{water} ml</p>
          <h2>Remaining</h2>
          <p>{remainingWater} ml</p>
          <progress max="100" value={progress} />
          <button onClick={WaterConsume}>Add Water(+250 ml)</button>
          <button onClick={resetWater}>Reset</button>
        </div>
    );
}export default WaterTracker;