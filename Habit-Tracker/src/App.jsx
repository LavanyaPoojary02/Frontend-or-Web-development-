import React, { useState } from "react";
import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitList";
import "./App.css";
function App(){
    const [habits,setHabits]=useState([]);
    function handleAddHabit(newHabit){
        const habit = { id: Date.now(), name: newHabit, completed: false };
       setHabits([...habits, habit]);
    }
    function handleToggleComplete(id) {
    setHabits(
        habits.map((habit) =>
            habit.id === id
                ? { ...habit, completed: !habit.completed }
                : habit
        )
    );
}
function handleDeleteHabit(id) {
    setHabits(habits.filter((habit) => habit.id !== id));
}
    return(
        <div className="app">
            <header className="header">
                <h1>Personal Habit Tracker</h1>
                <p>Welcome to the Habit Tracker</p>
                <div className="summary">
                    <div>
                    <p>Total Habits</p>
                   <h2>{habits.length}</h2>
                    </div>
                    <div>
                    <p>Completed Habits</p>
                    <h2>{habits.filter((habit) => habit.completed).length}</h2>
                    </div>

                </div>
                <HabitForm onAddHabit={handleAddHabit} />
                <section className="habits-section">
                    <h1>My daily Habits</h1>
                    <HabitList habits={habits} onToggleComplete={handleToggleComplete} onDelete={handleDeleteHabit}/>
                </section>
            </header>
        </div>
    );
}
export default App;