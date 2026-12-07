import { useState } from "react";
import { useDashboard } from "../context/DashboardContext";

function RevenueChart({ data }) {
  const { formatMoney } = useDashboard();
  const [hoveredMonth, setHoveredMonth] = useState(null);

  const maxRevenue = Math.max(...data.map((d) => d.revenueUsd));

  return (
    <div className="panel chart-panel">
      <div className="panel__head">
        <div>
          <h2>Monthly Revenue Overview</h2>
          <p className="panel__sub">Hover over any month to inspect sales</p>
        </div>
        {hoveredMonth && (
          <div className="chart-tooltip">
            <strong>{hoveredMonth.month} 2026:</strong>{" "}
            {formatMoney(hoveredMonth.revenueUsd)} ({hoveredMonth.orders} orders)
          </div>
        )}
      </div>

      <div className="bars-wrap">
        {data.map((item) => {
          const heightPercent = Math.round((item.revenueUsd / maxRevenue) * 100);
          const isActive = hoveredMonth?.month === item.month;

          return (
            <div
              key={item.month}
              className="bar-col"
              onMouseEnter={() => setHoveredMonth(item)}
              onMouseLeave={() => setHoveredMonth(null)}
            >
              <span className="bar-value">{formatMoney(item.revenueUsd)}</span>
              <div className="bar-track">
                <div
                  className={`bar-fill ${isActive ? "bar-fill--active" : ""}`}
                  style={{ height: `${heightPercent}%` }}
                />
              </div>
              <span className="bar-label">{item.month}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RevenueChart;