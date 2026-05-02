import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function StudentDashboard() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Nandhika",
      regno: "2023001",
      department: "Computer Science"
    },
    {
      id: 2,
      name: "Rahul",
      regno: "2023002",
      department: "Information Technology"
    }
  ]);

  const [name, setName] = useState("");
  const [regno, setRegno] = useState("");
  const [department, setDepartment] = useState("");

  const addStudent = () => {
    if (name && regno && department) {
      const newStudent = {
        id: students.length + 1,
        name,
        regno,
        department
      };

      setStudents([...students, newStudent]);
      setName("");
      setRegno("");
      setDepartment("");
    }
  };

  const deleteStudent = (id) => {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );
    setStudents(updatedStudents);
  };

  return (
    <div className="container py-5">

      <h1 className="main-title text-center mb-4">
        Student Dashboard
      </h1>

      {/* Add Student Card */}
      <div className="card dashboard-card mb-5">
        <div className="card-body">
          <h3 className="mb-4">Add New Student</h3>

          <div className="row g-3">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Student Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Register Number"
                value={regno}
                onChange={(e) => setRegno(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </div>
          </div>

          <button
            className="btn add-btn mt-4"
            onClick={addStudent}
          >
            Add Student
          </button>
        </div>
      </div>

      {/* Student Table */}
      <div className="card dashboard-card">
        <div className="card-body">
          <h3 className="mb-4">Student List</h3>

          <div className="table-responsive">
            <table className="table custom-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Register No</th>
                  <th>Department</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student, index) => (
                  <tr key={student.id}>
                    <td>{index + 1}</td>
                    <td>{student.name}</td>
                    <td>{student.regno}</td>
                    <td>{student.department}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteStudent(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>
      </div>

    </div>
  );
}

export default StudentDashboard;