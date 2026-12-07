import { useDashboard } from "../context/DashboardContext";

function Topbar() {
  const { currency, setCurrency, searchQuery, setSearchQuery } = useDashboard();

  return (
    <header className="topbar">
      <input
        type="text"
        className="topbar__search"
        placeholder="Search orders, customers, cities..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <div className="topbar__actions">
        <button
          className="currency-switch"
          onClick={() => setCurrency(currency === "PKR" ? "USD" : "PKR")}
        >
          Currency: <strong>{currency}</strong>
        </button>
        <div className="avatar-badge" title="Huriya Noor">
          HN
        </div>
      </div>
    </header>
  );
}

export default Topbar;