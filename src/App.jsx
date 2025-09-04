import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsCard from "./components/StatsCard";
import EventTable from "./components/EventTable";
import InsightsChart from "./components/InsightsChart";
import Alerts from "./components/Alerts";

function Dashboard({ filters, setFilters }) {
  return (
    <main className="main">
      <Header />
      <section className="stats">
        <StatsCard title="Events Fetched" value="12" />
        <StatsCard title="Correlated Events" value="8" />
        <StatsCard title="Strong Correlations" value="3" />
      </section>
      <EventTable filters={filters} />
      <InsightsChart />
      <Alerts />
    </main>
  );
}

export default function App() {
  const [filters, setFilters] = useState({
    sources: ["GWOSC", "ZTF"],
    timeWindow: 60,
    spatialThreshold: 1,
  });

  return (
    <div className="app">
      <Sidebar filters={filters} setFilters={setFilters} />
      <Routes>
        <Route
          path="/"
          element={<Dashboard filters={filters} setFilters={setFilters} />}
        />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/insights" element={<InsightsChart />} />
      </Routes>
    </div>
  );
}
