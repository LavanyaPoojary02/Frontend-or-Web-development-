
import React from "react";function HabitItem({habit,onToggleComplete,onDelete}){
    return(
        <div className="habit-item">
            <h3>Habit Name{habit.name}</h3>
            <p>{habit.completed ? "Completed" : "Pending"}</p>
            <button className="complete-btn" onClick={() => onToggleComplete(habit.id)}> Completed</button>
            <button className="delete-btn" onClick={() => onDelete(habit.id)}>Delete</button>
        </div>
    );
}
export default HabitItem;