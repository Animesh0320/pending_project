import Student from "./classes/Student";
import Teacher from "./classes/Teacher";

export default function App() {
  const student1 = new Student("Aarav", 19, "Computer Science");
  const teacher1 = new Teacher("Mrs. Mehta", 42, "Mathematics");

  return (
    <div style={{ padding: "30px", border: "2px solid black", margin: "20px" }}>
      <h1>Person Class Hierarchy Demo</h1>

      <p>{student1.getInfo()}</p>
      <p>{teacher1.getInfo()}</p>
    </div>
  );
}
