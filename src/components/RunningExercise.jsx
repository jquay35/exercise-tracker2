import React, { useState, useEffect } from "react";

function RunningExercise(props) {

  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  useEffect(() => {

    let interval;

    if (running) {
      interval = setInterval(() => {
        setTime(time + 1);
      }, 1000);
    }

    return () => clearInterval(interval);

  }, [running, time]);

  function startTimer() {
    setRunning(true);
  }

  function stopTimer() {
    setRunning(false);
  }

  function recordLap() {
    let newLaps = [...laps];
    newLaps.push(time);
    setLaps(newLaps);
  }

  function resetTimer() {
    setRunning(false);
    setTime(0);
    setLaps([]);
  }

  return (
    <div>

      <h1>Running Exercise</h1>

      <h2>Time: {time}</h2>

      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      <button onClick={recordLap}>Record Lap</button>
      <button onClick={resetTimer}>Reset</button>

      <br></br>
      <br></br>

      <button onClick={props.goBack}>Back</button>

      <h3>Laps</h3>

      <ul>
        {laps.map((lap, index) => {
          return (
            <li key={index}>
              Lap {index + 1} - {lap} seconds
            </li>
          )
        })}
      </ul>

    </div>
  );
}

export default RunningExercise;