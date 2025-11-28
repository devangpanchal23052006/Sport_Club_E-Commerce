import React, { useState } from "react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <div
        className={`bg-dark text-white p-3 vh-100 ${isOpen ? "d-block" : "d-none"}`}
        style={{ width: "250px", transition: "0.3s" }}
      >
        <h4 className="text-center mb-4">Sport Club</h4>
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <a href="/dashboard" className="nav-link text-white">
              📊 Dashboard
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="/orders" className="nav-link text-white">
              🛒 Orders
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="/users" className="nav-link text-white">
              👤 Users
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="/products" className="nav-link text-white">
              ☕ Products
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="/settings" className="nav-link text-white">
              ⚙️ Settings
            </a>
          </li>
        </ul>
      </div>

      {/* Content Area */}
      <div className="flex-grow-1">
        {/* Top Navbar */}
        <nav className="navbar navbar-dark bg-dark border-bottom">
          <button
            className="btn btn-outline-light"
            id="menu-toggle"
            onClick={toggleSidebar}
          >
            ☰
          </button>
          <span className="navbar-brand ms-3">Sport club Management</span>
        </nav>

        {/* Main Content Placeholder */}
        <div className="p-4">
          <h3>Welcome to Sport club Management Dashboard</h3>
          <p>Here you can manage orders, users, and products.</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
