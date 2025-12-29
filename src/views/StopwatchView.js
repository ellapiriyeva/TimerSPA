import { useState, useRef } from "react";

export default function StopwatchView() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  const startStop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      alert(`Saniyəölçən dayandı: ${seconds} saniyə`);
    } else {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setSeconds(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{seconds} s</h1>
      <button onClick={startStop}>{intervalRef.current ? "Dayandır" : "Başla"}</button>
      <button onClick={reset} style={{ marginLeft: "10px" }}>Sıfırla</button>
    </div>
  );
}
