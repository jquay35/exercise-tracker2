import React, { useState } from "react";
import "./App.css";

import RunningExercise from "./components/RunningExercise";

function App() {

  const [exercise, setExercise] = useState("menu");

  if (exercise === "running") {
    return <RunningExercise goBack={() => setExercise("menu")} />;
  }

  return (
    <div>

      <h1>Exercise Tracker</h1>

      <p>Select an exercise:</p>

      <button onClick={() => setExercise("running")}>
        Running
      </button>

    </div>
  );
}

export default App;