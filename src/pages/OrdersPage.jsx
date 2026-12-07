import { useState } from "react";
import { recentOrders } from "../data/dashboardData";
import { useDashboard } from "../context/DashboardContext";

function OrdersPage() {
  const { formatMoney, searchQuery } = useDashboard();
  const [filter, setFilter] = useState("All");

  const list = recentOrders.filter((o) => {
    const okStatus = filter === "All" || o.status === filter;
    const q = searchQuery.toLowerCase();
    const okSearch =
      o.customer.toLowerCase().includes(q) ||
      o.id.toLowerCase().includes(q) ||
      o.city.toLowerCase().includes(q);
    return okStatus && okSearch;
  });

  return (
    <section className="page-content">
      <div className="page-title-row">
        <div>
          <h1>Orders Management</h1>
          <p>Track all incoming orders, cities, and fulfillment states.</p>
        </div>
        <div className="filter-group">
          {["All", "Completed", "Processing", "Pending"].map((st) => (
            <button
              key={st}
              className={`chip-btn ${filter === st ? "chip-btn--active" : ""}`}
              onClick={() => setFilter(st)}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="panel">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Customer</th>
                <th>City</th>
                <th>Product</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {list.map((order) => (
                <tr key={order.id}>
                  <td><strong>{order.id}</strong></td>
                  <td>{order.date}</td>
                  <td>{order.customer}</td>
                  <td>{order.city}</td>
                  <td>{order.item}</td>
                  <td><strong>{formatMoney(order.amountUsd)}</strong></td>
                  <td>
                    <span className={`status-tag status-tag--${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default OrdersPage;