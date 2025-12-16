import { toast } from "react-toastify"

export const StudentsLists = ({student, setStudent, students}) => {

  const handleDelete = () => {
    const updateStudent = students.filter(stud => (stud.id !== student.id))
    setStudent(updateStudent)
    toast.success('The student is deleted.')
  }
  return (
    <div className="flex justify-between p-3">
        <h2 className="font-semibold text-lg  text-blue-950">{student.studentName}</h2>
        <span className="text-lg text-blue-950">{student.studentEmail}</span>
        <button onClick={handleDelete} className="bg-red-500 p-3 text-white rounded-lg">Delete</button>
    </div>
  )
}
