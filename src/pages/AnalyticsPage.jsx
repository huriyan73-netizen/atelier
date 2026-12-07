import { monthlyPerformance } from "../data/dashboardData";
import { useDashboard } from "../context/DashboardContext";
import RevenueChart from "../components/RevenueChart";

function AnalyticsPage() {
  const { formatMoney } = useDashboard();

  return (
    <section className="page-content">
      <div className="page-title-row">
        <div>
          <h1>Sales & Growth Analytics</h1>
          <p>6-month comparison of store revenue and order volume.</p>
        </div>
      </div>

      <RevenueChart data={monthlyPerformance} />

      <div className="panel" style={{ marginTop: "20px" }}>
        <div className="panel__head">
          <h2>Monthly Breakdown</h2>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Orders Completed</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {monthlyPerformance.map((row) => (
                <tr key={row.month}>
                  <td><strong>{row.month} 2026</strong></td>
                  <td>{row.orders}</td>
                  <td><strong>{formatMoney(row.revenueUsd)}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default AnalyticsPage;