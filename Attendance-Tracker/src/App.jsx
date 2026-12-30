import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";
function App(){
const [students,setStudents]=useState([]);
function handleAddStudent(newStudent){
    setStudents([...students, newStudent]);
}
function handleToggleAttendance(index){
    setStudents(students.map((student, i) => {
        return i === index
    ? { ...student, attendance: student.attendance === "Absent" ? "Present" : "Absent" }
    : student;
    }));
}
function handleDeleteStudent(index){
    setStudents(students.filter((student, i) => i !== index));
}
const presentCount = students.filter(student => student.attendance === "Present").length;
const absentCount = students.filter(student => student.attendance === "Absent").length;
    return(
        <div className="app-container" >
            <h1>Student Attendence Tracker</h1>
            <div className="stats-container">
    <div className="stat-card total">
        <h3>Total Students</h3>
        <p>{students.length}</p>
    </div>

    <div className="stat-card present">
        <h3>Present</h3>
        <p>{presentCount}</p>
    </div>

    <div className="stat-card absent">
        <h3>Absent</h3>
        <p>{absentCount}</p>
    </div>
</div>
            <StudentList students={students} onToggleAttendance={handleToggleAttendance} onDeleteStudent={handleDeleteStudent}/>
            <StudentForm onAddStudent={handleAddStudent}/>
        </div>
    );
}export default App;