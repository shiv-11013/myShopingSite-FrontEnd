import React from "react";

const AdminStats = ({ users }) => {
  // Calculate stats here instead of in the parent
  const adminCount = users.filter((user) => user.role === "admin").length;
  const regularUserCount = users.filter((user) => user.role === "user").length;

  return (
    <div className="row g-4 mb-5">
      <div className="col-md-3">
        <div className="card border-0 shadow-sm bg-primary text-white">
          <div className="card-body">
            <h6 className="text-white-50">Total Users</h6>
            <h2 className="fw-bold">{users.length}</h2>
          </div>
        </div>
      </div>
      <div className="col-md-3">
        <div className="card border-0 shadow-sm bg-success text-white">
          <div className="card-body">
            <h6 className="text-white-50">Admins</h6>
            <h2 className="fw-bold">{adminCount}</h2>
          </div>
        </div>
      </div>
      <div className="col-md-3">
        <div className="card border-0 shadow-sm bg-warning text-white">
          <div className="card-body">
            <h6 className="text-white-50">Regular Users</h6>
            <h2 className="fw-bold">{regularUserCount}</h2>
          </div>
        </div>
      </div>
      <div className="col-md-3">
        <div className="card border-0 shadow-sm bg-info text-white">
          <div className="card-body">
            <h6 className="text-white-50">Active Today</h6>
            <h2 className="fw-bold">{users.length}</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminStats;