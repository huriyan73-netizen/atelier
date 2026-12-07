import { useState } from "react";
import { kpiStats, monthlyPerformance, recentOrders } from "../data/dashboardData";
import { useDashboard } from "../context/DashboardContext";
import RevenueChart from "../components/RevenueChart";

function OverviewPage() {
  const { formatMoney, searchQuery } = useDashboard();
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredOrders = recentOrders.filter((order) => {
    const matchesStatus =
      statusFilter === "All" || order.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      order.customer.toLowerCase().includes(q) ||
      order.id.toLowerCase().includes(q) ||
      order.city.toLowerCase().includes(q) ||
      order.item.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <section className="page-content">
      <div className="page-title-row">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Real-time snapshot of store performance, sales, and recent orders.</p>
        </div>
      </div>

      <div className="kpi-grid">
        {kpiStats.map((stat) => (
          <div key={stat.id} className="kpi-card">
            <span className="kpi-card__label">{stat.label}</span>
            <strong className="kpi-card__value">
              {stat.amountUsd !== null
                ? formatMoney(stat.amountUsd)
                : stat.valueText}
            </strong>
            <div className="kpi-card__foot">
              <span
                className={`trend-badge ${
                  stat.positive ? "trend-badge--up" : "trend-badge--down"
                }`}
              >
                {stat.change}
              </span>
              <span>{stat.note}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-main-grid">
        <RevenueChart data={monthlyPerformance} />

        <div className="panel">
          <div className="panel__head">
            <div>
              <h2>Recent Orders</h2>
              <p className="panel__sub">Filter by fulfillment status</p>
            </div>
            <select
              className="status-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Completed">Completed</option>
              <option value="Processing">Processing</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Item</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-cell">
                      No matching orders found.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <strong>{order.id}</strong>
                      </td>
                      <td>
                        <div>{order.customer}</div>
                        <small className="muted-sm">{order.city}</small>
                      </td>
                      <td>{order.item}</td>
                      <td>
                        <strong>{formatMoney(order.amountUsd)}</strong>
                      </td>
                      <td>
                        <span
                          className={`status-tag status-tag--${order.status.toLowerCase()}`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OverviewPage;