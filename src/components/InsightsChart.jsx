import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const data = [
  { category: "Gamma-Ray Burst", count: 5 },
  { category: "Gravitational Wave", count: 3 },
  { category: "Optical Flash", count: 4 },
  { category: "Isolated", count: 4 },
  { category: "Possible Correlation", count: 5 },
  { category: "Strong Correlation", count: 3 },
];

function InsightsChart() {
  return (
    <section className="card">
      <h2>📈 Event Insights</h2>
      <BarChart width={600} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#444" />
        <XAxis dataKey="category" stroke="#fff" />
        <YAxis stroke="#fff" />
        <Tooltip />
        <Bar dataKey="count" fill="#00eaff" />
      </BarChart>
    </section>
  );
}

export default InsightsChart;
