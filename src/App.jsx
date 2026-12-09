
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }

    return () => clearInterval(interval);
  }, [running]);

  const start = () => setRunning(true);

  const pause = () => setRunning(false);

  const stop = () => {
    setRunning(false);
    setTime(0);
  };

  const formatTime = () => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    return (
      String(minutes).padStart(2, "0") + ":" +
      String(seconds).padStart(2, "0") + ":" +
      String(milliseconds).padStart(2, "0")
    );
  };

  return (
    <div className="container">
      <div className="stopwatch">
        <h1>Digital Stopwatch</h1>

        <div className="display">{formatTime()}</div>

        <div className="buttons">
          <button className="start" onClick={start} disabled={running}>
            Start
          </button>

          <button className="pause" onClick={pause} disabled={!running}>
            Pause
          </button>

          <button className="stop" onClick={stop}>
            Stop
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
