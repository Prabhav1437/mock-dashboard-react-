import React from "react";

function Sidebar({ filters, setFilters }) {
  return (
    <aside className="sidebar">
      <h3>Filters</h3>

      <label> Select Event Sources </label>
      <select
        multiple
        value={filters.sources}
        onChange={(e) =>
          setFilters({
            ...filters,
            sources: Array.from(e.target.selectedOptions, (opt) => opt.value),
          })
        }
      >
        <option value="GWOSC">GWOSC (Gravitational Waves)</option>
        <option value="ZTF">ZTF (Optical Transients)</option>
      </select>

      <label>Time Correlation Window (± minutes)</label>
      <input
        type="range"
        min="10"
        max="120"
        value={filters.timeWindow}
        onChange={(e) =>
          setFilters({ ...filters, timeWindow: e.target.value })
        }
      />
      <span>{filters.timeWindow} min</span>

      <label>Spatial Correlation Threshold (°)</label>
      <input
        type="range"
        min="0.1"
        max="5"
        step="0.1"
        value={filters.spatialThreshold}
        onChange={(e) =>
          setFilters({ ...filters, spatialThreshold: e.target.value })
        }
      />
      <span>{filters.spatialThreshold}°</span>
    </aside>
  );
}

export default Sidebar;
