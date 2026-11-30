const students = [
  {
    id: 1,
    name: "Ali Khan",
    age: 18,
    course: "Web Development",
    city: "Karachi",
  },
  {
    id: 2,
    name: "Sara Ahmed",
    age: 20,
    course: "Graphic Design",
    city: "Lahore",
  },
  {
    id: 3,
    name: "Ahmed Raza",
    age: 19,
    course: "React JS",
    city: "Islamabad",
  },
  {
    id: 4,
    name: "Ayesha Malik",
    age: 21,
    course: "Web Development",
    city: "Karachi",
  },
];

function App() {
  return (
    <div className="cards-wrapper">
      {students.map((item) => (
        <div className="cards" key={item.id}>
          <div className="namesChr">{item.name.slice(0, 2)}</div>
          <div className="info">
            <div className="fullName">{item.name}</div>
            <div className="course">{item.course}</div>
            <hr />
          </div>
          <div className="details">
            <p className="para">
              <span className="keys">Age:</span> {item.age}
            </p>
            <p className="para">
              <span className="keys">City:</span> {item.city}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
