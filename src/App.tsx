import "./App.css";

function App() {
  const studentName: string = "Mark Aaron Alyster P. Pesimo";
  const course: string = "BS Information Technology";
  const isEnrolled: boolean = true;

  const subjects: string[] = ["APPTECH", "DBMWEB", "ARTAPP", "PROPHY2"];

  return (
    <>
      <h1>{studentName}</h1>
      <p>{course}</p>

      <p>
        {isEnrolled ? "Status: Enrolled" : "Status: Not Enrolled"}
      </p>

      <h2>Subjects</h2>
      <ul>
        {subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
        ))}
      </ul>
    </>
  );
}

export default App;
