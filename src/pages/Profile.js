import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGlobe,
} from "react-icons/fa";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      // alert() hata diya, seedha login par bhej diya
      navigate("/login");
      return;
    }
    setUser(JSON.parse(savedUser));
  }, [navigate]);

  if (!user) {
    return (
      <div>
        <Header />
        <p className="text-center p-5">Loading profile...</p>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="container my-5">
        <div className="row">
          <div className="col-lg-4 mb-4">
            {/* Profile Card */}
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center p-4">
                <div
                  className="rounded-circle bg-primary d-inline-flex align-items-center justify-content-center text-white mb-3"
                  style={{
                    width: "100px",
                    height: "100px",
                    fontSize: "2.5rem",
                  }}
                >
                  {user.fullName.charAt(0).toUpperCase()}
                </div>
                <h4 className="fw-bold mb-1">{user.fullName}</h4>
                <p className="text-muted mb-3">{user.email}</p>
                <span
                  className={`badge ${
                    user.role === "admin" ? "bg-danger" : "bg-primary"
                  } px-3 py-2`}
                >
                  {user.role === "admin" ? "👑 Admin" : "👤 User"}
                </span>
              </div>
            </div>
            {/* ... baaki UI ... */}
          </div>

          <div className="col-lg-8">
            {/* Personal Information */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-header bg-white py-3">
                <h5 className="mb-0 fw-bold">Personal Information</h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <FaUser className="text-primary mt-1 me-3" />
                      <div>
                        <small className="text-muted d-block">Full Name</small>
                        <strong>{user.fullName}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <FaEnvelope className="text-primary mt-1 me-3" />
                      <div>
                        <small className="text-muted d-block">Email</small>
                        <strong>{user.email}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <FaPhone className="text-primary mt-1 me-3" />
                      <div>
                        <small className="text-muted d-block">Phone</small>
                        <strong>
                          {user.countryCode} {user.phone}
                        </strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <FaGlobe className="text-primary mt-1 me-3" />
                      <div>
                        <small className="text-muted d-block">Country</small>
                        <strong>{user.country}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Address Information */}
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white py-3">
                <h5 className="mb-0 fw-bold">Address Information</h5>
              </div>
              <div className="card-body">
                <div className="d-flex align-items-start mb-3">
                  <FaMapMarkerAlt className="text-primary mt-1 me-3" />
                  <div>
                    <strong className="d-block mb-2">{user.address}</strong>
                    <p className="text-muted mb-0">
                      {user.city}, {user.state} {user.zipCode}
                      <br />
                      {user.country}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Account Details */}
            <div className="card border-0 shadow-sm mt-4">
              <div className="card-header bg-white py-3">
                <h5 className="mb-0 fw-bold">Account Details</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6">
                    <small className="text-muted d-block">Member Since</small>
                    <strong>
                      {new Date(user.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </strong>
                  </div>
                  <div className="col-md-6">
                    <small className="text-muted d-block">Account Type</small>
                    <strong className="text-capitalize">{user.role}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
