import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="brand-dot" />
        <div>
          <strong>ATELIER</strong>
          <span>Workspace</span>
        </div>
      </div>

      <nav className="sidebar__nav">
        <NavLink to="/" end>
          Overview
        </NavLink>
        <NavLink to="/orders">Orders</NavLink>
        <NavLink to="/customers">Customers</NavLink>
        <NavLink to="/analytics">Analytics</NavLink>
      </nav>

      <div className="sidebar__footer">
        <p className="sidebar__meta">Store Status</p>
        <span className="status-pill status-pill--ok">● Live & Synced</span>
      </div>
    </aside>
  );
}

export default Sidebar;