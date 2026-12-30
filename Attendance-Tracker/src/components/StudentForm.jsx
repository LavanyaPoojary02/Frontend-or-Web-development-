import { useState } from "react";
function StudentForm({onAddStudent}){
    const [studentsName,setStudentsName]=useState("");
    const [studentsRno,setStudentsRno]=useState("");
    function handleAddStudent(){
       const newStudent={studentsName,studentsRno,attendance:"Absent"};
       onAddStudent(newStudent);
       setStudentsName("");
       setStudentsRno("");
    }
    return(
        <div>
    <h1>Add Student</h1>
    <input type="text" placeholder="Student Name" 
    value={studentsName}
    onChange={(e)=>setStudentsName(e.target.value)}
     />
    <input type="text" placeholder="Student RollNumber"
    value={studentsRno}
    onChange={(e)=>setStudentsRno(e.target.value)}
    />
    <button onClick={handleAddStudent}>Add Students</button>
    </div>
    );
}
export default StudentForm;