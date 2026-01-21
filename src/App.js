import Counter from "./Counter";
import "./App.css";

function App() {
  return (
    <div className="page">
      <div className="shell">
        <div className="card">
          <h1 className="h1">React Debugging Checkpoint</h1>
          <p className="p">
            Debug a small React app using React Developer Tools.
          </p>

          <Counter />
        </div>
      </div>
    </div>
  );
}

export default App;
