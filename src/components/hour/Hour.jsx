import { useState, useRef } from "react";

function Hour() {
  const [time, setTime] = useState(0); 
  const timeRef = useRef(null);

  const start = () => {
   
    const st = () => {
      setTime((item) => item + 1);
      timeRef.current = setTimeout(st, 1000);
    };
    st();
  };

  const stop = () => {
    clearTimeout(timeRef.current);
    timeRef.current = null;
  };

  const reset = () => {
   
    setTime(0);
  };
  const formatTime = (seconds) => {
    const hr = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return (
      String(hr).padStart(2, "0") +
      ":" +
      String(mins).padStart(2, "0") +
      ":" +
      String(secs).padStart(2, "0")
    );
  };

  return (
    <div >
      <h2>Sekundomer: {formatTime(time)}</h2>
      <div>
        <button onClick={start}>Start</button>
        <button onClick={stop}>Stop</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default Hour;
