import React, { useEffect, useState } from "react";
import axios from "axios";
import MigrationMap from "./map";
import "leaflet/dist/leaflet.css";

type YearlyData = {
  year: number;
  "location-long": number[];
  "location-lat": number[];
};

type ApiResponse = {
  resting: YearlyData[];
  stopover: YearlyData[];
};

function MapPage() {
  const [data, setData] = useState<ApiResponse | null>(null);

  useEffect(() => {
    axios
      .get<ApiResponse>("http://localhost:8000/") // 👈 Your backend URL
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        padding: "20px",       // space around page edges
        boxSizing: "border-box",
        gap: "20px",           // space between the two maps
      }}
    >
      <div
        style={{
          flex: 1,
          height: "100%",
          margin: "0 auto",
          maxWidth: "90%",     // don’t take full width
        }}
      >
        <MigrationMap data={data.resting} title="Resting Locations" />
      </div>

      <div
        style={{
          flex: 1,
          height: "100%",
          margin: "0 auto",
          maxWidth: "90%",     // don’t take full width
        }}
      >
        <MigrationMap data={data.stopover} title="Stopover Locations" />
      </div>
    </div>
  );
}

export default MapPage;
