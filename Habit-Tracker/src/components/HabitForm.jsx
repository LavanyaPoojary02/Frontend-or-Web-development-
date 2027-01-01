import React, { useState } from "react";
function HabitForm({onAddHabit}){
    const [habitName,setHabitName]=useState("");
    function handleSubmit(){
        if(habitName!==""){
            onAddHabit(habitName);
            setHabitName("");
        }
    }
    return(
        <div className="habit-form">
            <h2>Add New Habit</h2>
            <input type="text" placeholder="Enter your habit" value={habitName} onChange={(event) => setHabitName(event.target.value)}/>
            <button onClick={handleSubmit}>Add Habit</button>
        </div>
    );
}export default HabitForm;