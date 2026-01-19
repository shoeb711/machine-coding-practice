import { useEffect, useState } from "react";

function formatHoursMinutesSeconds(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const formattedHours = String(hours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}

// Example usage:

const StopWatch = () => {
  const [timer, setTimer] = useState(0);
  const [timerMode, setTimerMode] = useState("");

  console.log("timer =>", timer);

  useEffect(() => {
    let interval;

    if (timerMode === "reset") {
      setTimer(0);
      clearTimeout(interval);
      return
    }
    if (timerMode === "pause") {
      //   setTimer(0);
      return;
    }
    if (timerMode === "start") {
      interval = setTimeout(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }

    return () => clearTimeout(interval);
  }, [timerMode, timer]);

  return (
    <div className="bg-gray-300 rounded-md w-64 h-48 flex items-center justify-center">
      <div className="flex-col justify-items-center content-center gap-3 w-full h-full">
        <p>StopWatch</p>
        <p>{formatHoursMinutesSeconds(timer)}</p>
        <div className="flex gap-6">
          {timerMode === "start" ? (
            <button
              onClick={() => setTimerMode("pause")}
              className="border rounded-sm px-3 cursor-pointer"
            >
              Pause
            </button>
          ) : (
            <button
              onClick={() => setTimerMode("start")}
              className="border rounded-sm px-3 cursor-pointer"
            >
              Start
            </button>
          )}
          <button
            onClick={() => setTimerMode("reset")}
            className="border rounded-sm px-3 cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
export default StopWatch;
