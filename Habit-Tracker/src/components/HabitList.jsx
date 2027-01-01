
import React from "react";import HabitItem from "./HabitItem";
function HabitList({ habits, onToggleComplete, onDelete }) {
    return (
        <div className="habit-list">
            <h2>My Daily Habits</h2>

            {habits.length === 0 ? (
                <p>No habits added yet</p>
            ) : (
                habits.map((habit) => (
                    <HabitItem
                        key={habit.id}
                        habit={habit}
                        onToggleComplete={onToggleComplete}
                        onDelete={onDelete}
                    />
                ))
            )}
        </div>
    );
}

export default HabitList;