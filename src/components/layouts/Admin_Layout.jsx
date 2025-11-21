import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./Admin.css";

const AdminLayout = () => {
  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>
        <nav>
          <ul>
            <li><Link to="users">Users</Link></li>
            <li><Link to="contacts">Contacts</Link></li>
          </ul>
        </nav>
      </aside>

      <main className="admin-content">
        <Outlet /> {/* ✅ nested pages (users, contacts) yahan show honge */}
      </main>
    </div>
  );
};

export default AdminLayout;