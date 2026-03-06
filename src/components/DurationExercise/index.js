import React, { useState, useEffect } from "react";

function DurationExercise(props) {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let t;

    if (running) {
      t = setInterval(() => {
        setTime(time => time + 1);
      }, 1000);
    }

    return () => clearInterval(t);
  }, [running]);

  function format() {
    let mins = Math.floor(time / 60);
    let secs = time % 60;

    if (mins < 10) mins = "0" + mins;
    if (secs < 10) secs = "0" + secs;

    return mins + ":" + secs;
  }

  return (
    <div>
      <h2>{props.name}</h2>

      <p>Time: {format()}</p>

      <button onClick={() => setRunning(true)}>
        start
      </button>

      <button onClick={() => {
        setRunning(false);
        setTime(0);
      }}>
        reset
      </button>
    </div>
  );
}

export default DurationExercise;