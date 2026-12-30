function StudentList({ students,onToggleAttendance ,onDeleteStudent }) {
    return (
        <div>
            <h2>Student List</h2>
            {students.map((student,index) => (
                <div key={index}>
                <p>{student.studentsName}</p>
                <p>{student.studentsRno}</p>
                <p>{student.attendance}</p>
                <button onClick={() => onToggleAttendance(index)}>Mark Attendance</button>
                <button onClick={() => onDeleteStudent(index)}>Delete Student</button>
                </div>
            ))}
        </div>
    );
}

export default StudentList;