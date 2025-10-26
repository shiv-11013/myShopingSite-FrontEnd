import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import AdminStats from "../components/AdminStats"; // Import naya component
import AdminUserTable from "../components/AdminUserTable"; // Import naya component

const AdminPanel = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Check for user and admin role on component mount
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    if (user.role !== "admin") {
      alert("Access denied. Admin only.");
      navigate("/");
      return;
    }

    setCurrentUser(user);
    fetchUsers();
  }, [navigate]);

  const fetchUsers = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/auth/users`
      );
      const data = await response.json();
      setUsers(data.data.users);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching users:", error);
      setIsLoading(false);
    }
  };

  // Don't render anything until the currentUser check is complete
  if (!currentUser) {
    return null;
  }

  return (
    <div>
      <Header />
      <div className="container my-5">
        <div className="row mb-4">
          <div className="col">
            <h2 className="fw-bold">Admin Dashboard</h2>
            <p className="text-muted">Welcome, {currentUser.fullName}</p>
          </div>
        </div>

        {/* Stats cards component */}
        <AdminStats users={users} />

        {/* Users table component */}
        <AdminUserTable users={users} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default AdminPanel;