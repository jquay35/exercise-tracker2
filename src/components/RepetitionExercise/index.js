import React, { useState } from "react";

function RepetitionExercise(props) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{props.name}</h2>

      <p>Reps: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        add rep
      </button>

      <button onClick={() => setCount(0)}>
        reset
      </button>
    </div>
  );
}

export default RepetitionExercise;