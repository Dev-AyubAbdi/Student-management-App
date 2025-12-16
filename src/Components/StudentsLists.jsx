
export const StudentsLists = ({student}) => {
  return (
    <div className="flex justify-between p-3">
        <h2 className="font-semibold text-lg  text-blue-950">{student.studentName}</h2>
        <span className="text-lg text-blue-950">{student.studentEmail}</span>
        <button className="bg-red-500 p-3 text-white rounded-lg">Delete</button>
    </div>
  )
}
