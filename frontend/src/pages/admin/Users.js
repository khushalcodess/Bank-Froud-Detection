import React, { useState, useEffect } from 'react';
import UserFilter from "../../Components/user/UserFilter";
import UserTable from "../../Components/user/UserTable";
import { getUsers, updateUser } from "../../api/admin";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data.users);
      setFiltered(res.data.users);
    } catch (err) {
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Filter users
  const handleFilter = (filter) => {
    setActiveFilter(filter);
    setSearchQuery("");
    applyFilter(filter, "");
  };

  // ✅ Search users
  const handleSearch = (query) => {
    setSearchQuery(query);
    applyFilter(activeFilter, query);
  };

  // ✅ Apply both filter and search together
  const applyFilter = (filter, query) => {
    let result = users;

    // Apply status filter
    if (filter === "active") {
      result = result.filter(u => u.status === "active");
    } else if (filter === "blocked") {
      result = result.filter(u => u.status === "blocked");
    }

    // Apply search
    if (query) {
      result = result.filter(u =>
        u.name?.toLowerCase().includes(query.toLowerCase()) ||
        u.email?.toLowerCase().includes(query.toLowerCase())
      );
    }

    setFiltered(result);
  };

  // ✅ Update user in list after block/unblock
  const handleUserUpdate = (userId, newStatus) => {
    const updated = users.map(u =>
      u._id === userId ? { ...u, status: newStatus } : u
    );

    setUsers(updated);
    applyFilter(activeFilter, searchQuery);

    // Re-apply filter with updated data
    let result = updated;

    if (activeFilter === "active") {
      result = result.filter(u => u.status === "active");
    } else if (activeFilter === "blocked") {
      result = result.filter(u => u.status === "blocked");
    }

    if (searchQuery) {
      result = result.filter(u =>
        u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFiltered(result);
  };

  if (loading) {
    return (
      <div className="fg-dashboard-state">
        <div>
          <div className="fg-dashboard-loader"></div>

          <p className="fg-users-loading-text">
            Loading Users...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fg-dashboard-state">
        <div className="fg-dashboard-error">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="fg-users">

      {/* ================= HEADER ================= */}

      <div className="fg-users-header">
        <div>
          <h2 className="fg-users-title">
            Users
          </h2>

          <p className="fg-users-subtitle">
            Manage and monitor user accounts
          </p>
        </div>

        <span className="fg-users-count">
          {filtered.length} of {users.length} users
        </span>
      </div>

      {/* ================= STATS ROW ================= */}

      <div className="fg-users-stats">

        {/* Total Users */}
        <div className="fg-users-stat">
          <div className="fg-users-stat-icon fg-users-stat-icon-total">
            👥
          </div>

          <div>
            <p className="fg-users-stat-label">
              Total Users
            </p>

            <h4 className="fg-users-stat-value">
              {users.length}
            </h4>
          </div>
        </div>

        {/* Active */}
        <div className="fg-users-stat">
          <div className="fg-users-stat-icon fg-users-stat-icon-active">
            ✅
          </div>

          <div>
            <p className="fg-users-stat-label">
              Active
            </p>

            <h4 className="fg-users-stat-value fg-users-stat-value-active">
              {users.filter(u => u.status === "active").length}
            </h4>
          </div>
        </div>

        {/* Blocked */}
        <div className="fg-users-stat">
          <div className="fg-users-stat-icon fg-users-stat-icon-blocked">
            🚫
          </div>

          <div>
            <p className="fg-users-stat-label">
              Blocked
            </p>

            <h4 className="fg-users-stat-value fg-users-stat-value-blocked">
              {users.filter(u => u.status === "blocked").length}
            </h4>
          </div>
        </div>

      </div>

      {/* ================= FILTER + SEARCH ================= */}

      <UserFilter
        activeFilter={activeFilter}
        onFilter={handleFilter}
        searchQuery={searchQuery}
        onSearch={handleSearch}
      />

      {/* ================= TABLE ================= */}

      <div className="fg-users-table">
        <UserTable
          users={filtered}
          onUpdate={handleUserUpdate}
        />
      </div>

    </div>
  );
};

export default Users;