import { useState } from "react";
import { StudentsLists } from "./StudentsLists";
import { toast } from "react-toastify";

export const Students = () => {
  const [studentName, setStudentname] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [students, setStudent] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

     const handleAdd = () => {
    if (!studentName) {
      toast.error("Please Insert Student");
      return;
    }
    const newStudents = { id: Date.now(), studentEmail, studentName };
    setStudent([...students, newStudents]);
    toast.success("Procced sucessfuly!");

    setStudentname(""), setStudentEmail("");
  };
 

  return (
    <div className="max-w-7xl  mx-auto">
      <div className="pt-7 border-b border-gray-300 pb-6">
        <h2 className="text-center text-5xl text-blue-950 font-semibold">
          Student Managment App
        </h2>
      </div>
      <div className="border-b pb-10 border-gray-300">
        <h2 className="text-2xl text-blue-950 font-semibold pb-8 pt-5">
          Add New Student
        </h2>
        <form onSubmit={handleSubmit} className="space-x-5 flex items-center">
          <input
            type="text"
            className="w-90 border p-2 outline-0 rounded-lg text-lg"
            placeholder="Enter Name"
            value={studentName}
            onChange={(e) => setStudentname(e.target.value)}
          />
          <input
            type="text"
            className="w-90 border p-2 outline-0 rounded-lg text-lg"
            placeholder="Enter Email"
            value={studentEmail}
            onChange={(e) => setStudentEmail(e.target.value)}
          />
          <button
            onClick={() => handleAdd()}
            className="bg-blue-950 w-50 p-2 rounded-lg text-lg cursor-pointer text-white"
          >
            Add Student
          </button>
        </form>
      </div>
      <h2 className="pt-6 text-2xl text-blue-950 font-semibold">
        Total Students: {students.length}
      </h2>
      <div className="pt-10">
        <h2 className="pt-5 text-2xl font-semibold text-blue-950">
        
        </h2>
        {
            students.length > 0 ? (<p className="pt-5 text-2xl font-semibold text-blue-950">Students List</p>) : <p className="pt-5 text-2xl font-semibold text-blue-950">No students available.</p>
        }
        {
        students.map((student) => (
          <div className="border p-3 mt-4 rounded-lg w-full">
            <StudentsLists key={student} setStudent={setStudent} students={students} student={student} />
          </div>
        ))}
      </div>
    </div>
  );
};
