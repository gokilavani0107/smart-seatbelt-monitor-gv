import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import "chart.js/auto";
import "./App.css";

function App() {
  const [heartRate, setHeartRate] = useState(80);
  const [accident, setAccident] = useState(false);
  const [distress, setDistress] = useState(false);
  const [location, setLocation] = useState("Fetching...");
  const [history, setHistory] = useState([]);

  // Simulate Heart Rate + Accident
  useEffect(() => {
    const interval = setInterval(() => {
      const newRate = Math.floor(Math.random() * 40) + 60;
      setHeartRate(newRate);
      setHistory(prev => [...prev.slice(-9), newRate]);

      if (newRate > 80) {
        setAccident(true);
      } else {
        setAccident(false);
      }

    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Get User Location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      setLocation(
        `Lat: ${position.coords.latitude.toFixed(4)}, 
         Lng: ${position.coords.longitude.toFixed(4)}`
      );
    });
  }, []);

  const chartData = {
    labels: history.map((_, i) => i + 1),
    datasets: [
      {
        label: "Heart Rate",
        data: history,
        borderColor: "red",
        fill: false,
        tension: 0.3
      }
    ]
  };

  return (
    <div className="container">
      <h1>🚗 Smart Emergency Seatbelt Monitor</h1>

      <div className="card">
        <h2>❤️ Heart Rate: {heartRate} BPM</h2>
        <Line data={chartData} />
      </div>

      <div className="card">
        <h2>🚨 Accident Status</h2>
        <p className={accident ? "alert" : "safe"}>
          {accident ? "Accident Detected!" : "Safe"}
        </p>
      </div>

      <div className="card">
        <h2>🎤 Distress Detection</h2>
        <button onClick={() => setDistress(!distress)}>
          Toggle Distress
        </button>
        <p className={distress ? "alert" : "safe"}>
          {distress ? "Distress Signal Sent!" : "Normal"}
        </p>
      </div>

      <div className="card">
        <h2>📍 GPS Location</h2>
        <p>{location}</p>
      </div>
    </div>
  );
}

export default App;