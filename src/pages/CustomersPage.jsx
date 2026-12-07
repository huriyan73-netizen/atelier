import { topCustomers } from "../data/dashboardData";
import { useDashboard } from "../context/DashboardContext";

function CustomersPage() {
  const { formatMoney, searchQuery } = useDashboard();

  const customers = topCustomers.filter((c) => {
    const q = searchQuery.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q)
    );
  });

  return (
    <section className="page-content">
      <div className="page-title-row">
        <div>
          <h1>Top Customers</h1>
          <p>High-value shoppers and lifetime spend breakdown.</p>
        </div>
      </div>

      <div className="customers-grid">
        {customers.map((c) => (
          <div key={c.id} className="panel customer-card">
            <div className="customer-card__top">
              <div className="customer-avatar">
                {c.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <h3>{c.name}</h3>
                <p className="muted-sm">{c.email}</p>
              </div>
            </div>
            <div className="customer-card__stats">
              <div>
                <span>City</span>
                <strong>{c.city}</strong>
              </div>
              <div>
                <span>Orders</span>
                <strong>{c.ordersCount}</strong>
              </div>
              <div>
                <span>Total Spent</span>
                <strong>{formatMoney(c.spentUsd)}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CustomersPage;