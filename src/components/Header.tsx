import { Bell, Search } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="header-title">
        <h1>Dashboard</h1>
        <p>Monitor student progress and identify early intervention needs.</p>
      </div>

      <div className="header-actions">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search students..."
          />
        </div>

        <button className="icon-button">
          <Bell size={20} />
          <span className="notification-dot" />
        </button>

        <div className="user-profile">
          <div className="avatar">SG</div>

          <div className="user-info">
            <strong>Somak Goswami</strong>
            <span>Program Advisor</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;