import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./menu/Navbar";
import ClockView from "./views/ClockView";
import StopwatchView from "./views/StopwatchView";
import TimerView from "./views/TimerView";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<ClockView />} />
        <Route path="/stopwatch" element={<StopwatchView />} />
        <Route path="/timer" element={<TimerView />} />
      </Routes>
    </Router>
  );
}

export default App;
