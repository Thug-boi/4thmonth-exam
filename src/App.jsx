import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default App;

// function StudentCard(props) {
//   return (
//     <div>
//       <h2>{props.name}</h2>
//       <p>Course: {props.course}</p>
//       <p>Level: {props.level}</p>
//     </div>
//   );
// }

// function App() {
//   return <StudentCard name="John" course="Computer Science" level="ND 1" />;
// }

// export default App;
