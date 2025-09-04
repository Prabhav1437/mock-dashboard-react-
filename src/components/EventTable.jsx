import React, { useEffect, useState } from "react";

function EventTable({ filters }) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    async function fetchData() {
      // Example APIs: GWOSC & ZTF (replace with real endpoints)
      const gwoscData = await fetch(
        "https://www.gw-openscience.org/eventapi/json/GWTC-1-confident"
      ).then((res) => res.json());

      // Simulate ZTF data for now
      const ztfData = [
        {
          source: "ZTF",
          event: "Optical Flash",
          time: "2025-08-20 00:00:00",
          ra: 156.32,
          dec: -59.23,
          confidence: 0.64,
          status: "Possible Correlation",
        },
      ];

      setEvents([
        ...Object.keys(gwoscData).map((k, i) => ({
          source: "GWOSC",
          event: "Gravitational Wave",
          time: gwoscData[k].GPS,
          ra: 109.72 + i,
          dec: -79.78 + i,
          confidence: Math.random().toFixed(2),
          status: "Isolated",
        })),
        ...ztfData,
      ]);
    }

    fetchData();
  }, [filters]);

  return (
    <section className="card">
      <h2>📊 Event Data</h2>
      <table>
        <thead>
          <tr>
            <th>Source</th>
            <th>Event Type</th>
            <th>Time (UTC)</th>
            <th>RA</th>
            <th>DEC</th>
            <th>Confidence</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e, i) => (
            <tr key={i}>
              <td>{e.source}</td>
              <td>{e.event}</td>
              <td>{e.time}</td>
              <td>{e.ra}</td>
              <td>{e.dec}</td>
              <td>{e.confidence}</td>
              <td>{e.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default EventTable;
