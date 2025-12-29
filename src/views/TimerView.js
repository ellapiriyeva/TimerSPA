import { useState, useEffect } from "react";

export default function TimerView() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running && time > 0) {
      interval = setInterval(() => setTime(prev => prev - 1), 1000);
    } else if (time === 0 && running) {
      alert("Taymer bitdi!");
      setRunning(false);
    }
    return () => clearInterval(interval);
  }, [running, time]);

  const increment = (sec) => {
    if (!running) setTime(prev => prev + sec);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{Math.floor(time/60).toString().padStart(2,"0")}:
          {(time%60).toString().padStart(2,"0")}
      </h1>

      <div style={{ margin: "20px" }}>
        <button onClick={() => increment(60)}>+1 dəq</button>
        <button onClick={() => increment(10)}>+10 s</button>
      </div>

      <button onClick={() => setRunning(prev => !prev)}>
        {running ? "Pauza" : "Başla"}
      </button>
    </div>
  );
}
